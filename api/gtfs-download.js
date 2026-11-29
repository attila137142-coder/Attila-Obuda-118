const { get, list } = require("@vercel/blob");
const crypto = require("node:crypto");
const { Readable } = require("node:stream");

function safeEqual(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const secret = process.env.GTFS_STORE_ADMIN_KEY;
  if (!secret) return res.status(503).json({ error: "GTFS felhőtár nincs konfigurálva." });
  const body = req.body || {};
  if (!safeEqual(body.adminKey, secret)) return res.status(401).json({ error: "Hibás felhő-hozzáférési kulcs." });
  if (body.mode === "status") {
    try {
      const inventory = await list({ prefix: "attila-gtfs/", limit: 1000 });
      const names = ["BKK", "VOLAN", "MAV"], files = {};
      for (const name of names) {
        const item = (inventory.blobs || []).find(blob => blob.pathname === "attila-gtfs/" + name + ".zip");
        files[name] = item ? { exists:true, size:item.size ?? null, uploadedAt:item.uploadedAt ? new Date(item.uploadedAt).toISOString() : null } : { exists:false, size:null, uploadedAt:null };
      }
      return res.status(200).json({ ok:true, checkedAt:new Date().toISOString(), files });
    } catch (error) {
      return res.status(500).json({ error:"A közös GTFS-tár állapotát nem sikerült lekérdezni." });
    }
  }
  const provider = String(body.provider || "");
  if (!["BKK", "VOLAN", "MAV"].includes(provider)) return res.status(400).json({ error: "Érvénytelen szolgáltató." });

  try {
    const result = await get("attila-gtfs/" + provider + ".zip", { access: "private" });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return res.status(404).json({ error: provider + " GTFS még nincs a közös tárban." });
    }
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="' + provider + '.zip"');
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    const stream = result.stream;
    if (typeof stream.pipe === "function") stream.pipe(res);
    else Readable.fromWeb(stream).pipe(res);
  } catch (error) {
    const message = String(error?.message || "");
    if (/not found|does not exist|404/i.test(message)) return res.status(404).json({ error: provider + " GTFS még nincs a közös tárban." });
    return res.status(500).json({ error: "A privát GTFS letöltése sikertelen." });
  }
};
