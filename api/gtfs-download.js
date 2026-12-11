const { get, list } = require("@vercel/blob");
const { Readable } = require("node:stream");

async function getActivePath(provider) {
  try {
    const manifestBlob = await get("attila-gtfs/manifest.json", { access: "private" });
    if (manifestBlob && manifestBlob.statusCode === 200) {
      const manifest = JSON.parse(await new Response(manifestBlob.stream).text());
      const path = manifest.providers && manifest.providers[provider] && manifest.providers[provider].pathname;
      if (path) return path;
    }
  } catch (_) {}
  const page = await list({ prefix: "attila-gtfs/" + provider + "/", limit: 1000 });
  const candidates = (page.blobs || []).filter(x => /\.zip$/i.test(x.pathname));
  candidates.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  return candidates[0] && candidates[0].pathname;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const provider = String(req.query && req.query.provider || "").toUpperCase();
  if (!["BKK", "VOLAN", "MAV"].includes(provider)) return res.status(400).json({ error: "Érvénytelen szolgáltató." });
  try {
    const pathname = await getActivePath(provider);
    if (!pathname) return res.status(404).json({ error: provider + " GTFS még nincs a közös tárban." });
    const result = await get(pathname, { access: "private" });
    if (!result || result.statusCode !== 200 || !result.stream) return res.status(404).json({ error: "A GTFS-csomag nem található." });
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="' + provider + '.zip"');
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (result.blob && Number.isFinite(result.blob.size)) res.setHeader("Content-Length", String(result.blob.size));
    if (typeof result.stream.pipe === "function") result.stream.pipe(res);
    else Readable.fromWeb(result.stream).pipe(res);
  } catch (error) {
    return res.status(500).json({ error: "A privát GTFS letöltése sikertelen." });
  }
};