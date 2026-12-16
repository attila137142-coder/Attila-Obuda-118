const { handleUpload } = require("@vercel/blob/client");
const { get, put } = require("@vercel/blob");
const crypto = require("node:crypto");

const MAX_BYTES = 120 * 1024 * 1024;
function safeEqual(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
async function readManifest() {
  try {
    const result = await get("attila-gtfs/manifest.json", { access: "private" });
    if (!result || result.statusCode !== 200) return { providers: {} };
    return JSON.parse(await new Response(result.stream).text());
  } catch (_) { return { providers: {} }; }
}
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "POST szükséges." });
  }
  const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  try {
    const response = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let payload = {};
        try { payload = JSON.parse(String(clientPayload || "{}")); } catch (_) {}
        const expected = process.env.GTFS_UPLOAD_SECRET;
        if (!expected || !safeEqual(payload.secret, expected)) throw new Error("Hibás feltöltési kulcs.");
        const provider = String(payload.provider || "").toUpperCase();
        if (provider !== "VOLAN") throw new Error("Ezen a feltöltőn most csak a VOLÁN GTFS engedélyezett.");
        if (!/^attila-gtfs\/VOLAN\/[A-Za-z0-9._-]+\.zip$/i.test(pathname)) throw new Error("Érvénytelen VOLÁN GTFS fájlnév.");
        return {
          access: "private",
          addRandomSuffix: false,
          allowOverwrite: false,
          maximumSizeInBytes: MAX_BYTES,
          allowedContentTypes: ["application/zip", "application/x-zip-compressed", "application/octet-stream"],
          tokenPayload: JSON.stringify({ provider, feedVersion: String(payload.feedVersion || ""), source: "attilla-web-upload" })
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        const payload = JSON.parse(tokenPayload || "{}");
        if (payload.provider !== "VOLAN" || !blob.pathname.startsWith("attila-gtfs/VOLAN/")) throw new Error("A feltöltött fájl szolgáltatója nem egyezik.");
        const manifest = await readManifest();
        if (!manifest.providers) manifest.providers = {};
        const uploadedAt = new Date().toISOString();
        manifest.providers.VOLAN = {
          pathname: blob.pathname,
          sizeBytes: Number(blob.size) || 0,
          uploadedAt,
          source: "VOLÁN GTFS kézi feltöltés",
          feedVersion: payload.feedVersion || null
        };
        manifest.updatedAt = uploadedAt;
        await put("attila-gtfs/manifest.json", JSON.stringify(manifest), {
          access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json"
        });
      }
    });
    return res.status(200).json(response);
  } catch (error) {
    return res.status(400).json({ error: String(error && error.message || error).slice(0, 300) });
  }
};
