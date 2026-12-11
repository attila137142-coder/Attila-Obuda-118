const { get, put } = require("@vercel/blob");
const crypto = require("node:crypto");

const SOURCE_URL = "https://go.bkk.hu/api/static/v1/public-gtfs/budapest_gtfs.zip";
const MAX_BYTES = 120 * 1024 * 1024;

function safeEqual(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
async function readMeta() {
  try {
    const result = await get("attila-gtfs/BKK/source.json", { access: "private" });
    if (!result || result.statusCode !== 200) return {};
    return JSON.parse(await new Response(result.stream).text());
  } catch (_) { return {}; }
}
async function writeMeta(meta) {
  await put("attila-gtfs/BKK/source.json", JSON.stringify(meta), {
    access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json"
  });
}
function validateZip(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0x50 || buffer[1] !== 0x4b) throw new Error("A forrás válasza nem ZIP.");
  const tail = buffer.subarray(Math.max(0, buffer.length - 4 * 1024 * 1024)).toString("latin1").toLowerCase();
  const has = name => tail.includes(name);
  const required = ["agency.txt", "stops.txt", "routes.txt", "trips.txt", "stop_times.txt"];
  for (const name of required) if (!has(name)) throw new Error("A ZIP-ből hiányzik a kötelező " + name + ".");
  if (!has("calendar.txt") && !has("calendar_dates.txt")) throw new Error("A ZIP-ből hiányzik a naptárfájl.");
}
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "GET szükséges." });
  }
  const secret = process.env.CRON_SECRET;
  if (!secret || !safeEqual(req.headers.authorization, "Bearer " + secret)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const head = await fetch(SOURCE_URL, { method: "HEAD", redirect: "follow" });
    if (!head.ok) return res.status(502).json({ ok: false, error: "A BKK GTFS HEAD ellenőrzése sikertelen.", upstreamStatus: head.status });
    const etag = head.headers.get("etag") || "";
    const lastModified = head.headers.get("last-modified") || "";
    const contentLength = Number(head.headers.get("content-length")) || 0;
    const old = await readMeta();
    const checkedAt = new Date().toISOString();
    if (!etag && !lastModified) {
      await writeMeta(Object.assign({}, old, { checkedAt, status: "validator-unavailable" }));
      return res.status(200).json({ ok: true, changed: false, checked: false, message: "A forrás nem adott ETag vagy Last-Modified fejlécet; a nagy ZIP-et nem töltöttük le feleslegesen." });
    }
    if (old.etag === etag && old.lastModified === lastModified && old.activePath) {
      await writeMeta(Object.assign({}, old, { checkedAt, status: "unchanged" }));
      return res.status(200).json({ ok: true, changed: false, checked: true, message: "A BKK GTFS nem változott." });
    }
    if (contentLength > MAX_BYTES) return res.status(413).json({ ok: false, error: "A BKK GTFS nagyobb a beállított 120 MB-os biztonsági korlátnál." });
    const response = await fetch(SOURCE_URL, { redirect: "follow" });
    if (!response.ok) return res.status(502).json({ ok: false, error: "A BKK GTFS letöltése sikertelen.", upstreamStatus: response.status });
    const buffer = Buffer.from(await response.arrayBuffer());
    if (!buffer.length || buffer.length > MAX_BYTES) return res.status(413).json({ ok: false, error: "A letöltött ZIP mérete nem megfelelő." });
    validateZip(buffer);
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
    if (old.sha256 === sha256 && old.activePath) {
      const meta = Object.assign({}, old, { checkedAt, etag, lastModified, status: "unchanged-hash" });
      await writeMeta(meta);
      return res.status(200).json({ ok: true, changed: false, checked: true, message: "A ZIP tartalma nem változott." });
    }
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const pathname = "attila-gtfs/BKK/" + stamp + ".zip";
    const uploaded = await put(pathname, buffer, {
      access: "private", addRandomSuffix: false, allowOverwrite: false, contentType: "application/zip"
    });
    const meta = {
      activePath: uploaded.pathname || pathname, sizeBytes: buffer.length, sha256,
      etag, lastModified, checkedAt, updatedAt: checkedAt, status: "updated",
      source: SOURCE_URL
    };
    await writeMeta(meta);
    const manifestBlob = await get("attila-gtfs/manifest.json", { access: "private" }).catch(() => null);
    let manifest = { providers: {} };
    if (manifestBlob && manifestBlob.statusCode === 200) {
      try { manifest = JSON.parse(await new Response(manifestBlob.stream).text()); } catch (_) {}
    }
    if (!manifest.providers) manifest.providers = {};
    manifest.providers.BKK = {
      pathname: meta.activePath, sizeBytes: meta.sizeBytes, uploadedAt: checkedAt, source: "BKK automatic"
    };
    manifest.checkedAt = checkedAt;
    manifest.updatedAt = checkedAt;
    await put("attila-gtfs/manifest.json", JSON.stringify(manifest), {
      access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json"
    });
    return res.status(200).json({ ok: true, changed: true, sizeBytes: buffer.length, sha256, pathname: meta.activePath });
  } catch (error) {
    return res.status(500).json({ ok: false, error: "BKK GTFS frissítési hiba: " + String(error && error.message || error).slice(0, 240) });
  }
};