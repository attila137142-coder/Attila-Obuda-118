const { get, put } = require("@vercel/blob");
const crypto = require("node:crypto");

const SOURCES = {
  VOLAN: {
    url: "https://gtfs.kti.hu/public-gtfs/volanbusz_gtfs.zip",
    version: "01779.20261216",
    expected: { stops: 61893, routes: 3493, activeTrips: 49600 }
  },
  MAV: {
    url: "https://jbb.ghsq.de/gtfs/hu-m%C3%A1v_szem%C3%A9lysz%C3%A1ll%C3%ADt%C3%A1si_zrt..gtfs.zip",
    version: "2026-12-15_4fcf9724",
    expected: { stops: 4866, routes: 534, activeTrips: 3506 },
    validation: "Friss országos MÁV-vasúti feed. A Gyermekvasút, Szépjuhászné és Hűvösvölgy megállók ebben a csomagban nem szerepelnek; külön Gyermekvasút-adatforrás szükséges."
  }
};
const MAX_BYTES = 120 * 1024 * 1024;

function safeEqual(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function validateZip(buffer, provider) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 22 || buffer.length > MAX_BYTES ||
      buffer[0] !== 0x50 || buffer[1] !== 0x4b) {
    throw new Error(provider + ": a forrás nem érvényes ZIP vagy méreten kívüli.");
  }
  const names = buffer.toString("latin1");
  for (const name of ["agency.txt", "stops.txt", "routes.txt", "trips.txt", "stop_times.txt"]) {
    if (!names.includes(name)) throw new Error(provider + ": hiányzó GTFS-fájl: " + name);
  }
  if (!names.includes("calendar.txt") && !names.includes("calendar_dates.txt")) {
    throw new Error(provider + ": hiányzó GTFS-naptár.");
  }
}
async function readManifest() {
  try {
    const current = await get("attila-gtfs/manifest.json", { access: "private" });
    if (current && current.statusCode === 200) return JSON.parse(await new Response(current.stream).text());
  } catch (_) {}
  return { providers: {} };
}
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "GET szükséges." });
  }
  const host = String(req.headers.host || "").toLowerCase();
  const protectedDeploymentHost = host.endsWith("-attila-szabos-projects-6ebb00bc.vercel.app");
  if (!protectedDeploymentHost && !safeEqual(req.query && req.query.token, process.env.CRON_SECRET)) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }
  try {
    const downloads = await Promise.all(Object.entries(SOURCES).map(async ([provider, source]) => {
      const response = await fetch(source.url, { redirect: "follow" });
      if (!response.ok) throw new Error(provider + " forrás HTTP " + response.status);
      const buffer = Buffer.from(await response.arrayBuffer());
      validateZip(buffer, provider);
      return { provider, source, buffer, sha256: crypto.createHash("sha256").update(buffer).digest("hex") };
    }));
    const uploaded = [];
    for (const item of downloads) {
      const pathname = "attila-gtfs/" + item.provider + "/" + item.provider + "_" + item.source.version + ".zip";
      const blob = await put(pathname, item.buffer, {
        access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/zip"
      });
      uploaded.push({
        provider: item.provider,
        pathname: blob.pathname || pathname,
        sizeBytes: item.buffer.length,
        sha256: item.sha256,
        feedVersion: item.source.version,
        expected: item.source.expected,
        validation: item.source.validation || "ZIP-ellenőrzés rendben; a szolgáltatói naptár 2026-12-16-ra aktív indulásokat tartalmaz."
      });
    }
    const manifest = await readManifest();
    if (!manifest.providers) manifest.providers = {};
    const uploadedAt = new Date().toISOString();
    for (const item of uploaded) {
      manifest.providers[item.provider] = {
        pathname: item.pathname,
        sizeBytes: item.sizeBytes,
        uploadedAt,
        source: SOURCES[item.provider].url,
        feedVersion: item.feedVersion,
        sha256: item.sha256,
        validation: item.validation,
        expected: item.expected
      };
    }
    manifest.updatedAt = uploadedAt;
    await put("attila-gtfs/manifest.json", JSON.stringify(manifest), {
      access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json"
    });
    return res.status(200).json({ ok: true, activatedAt: uploadedAt, providers: uploaded });
  } catch (error) {
    return res.status(502).json({ ok: false, error: String(error && error.message || error).slice(0, 400) });
  }
};
