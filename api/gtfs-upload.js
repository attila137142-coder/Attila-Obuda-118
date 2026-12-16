const { handleUpload } = require("@vercel/blob/client");
const { get, put } = require("@vercel/blob");
const crypto = require("node:crypto");

const MAX_BYTES = 120 * 1024 * 1024;
const PROVIDERS = new Set(["BKK", "VOLAN", "MAV"]);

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
  try {
    const response = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let payload = {};
        try { payload = JSON.parse(String(clientPayload || "{}")); } catch (_) {}
        const expected = process.env.GTFS_UPLOAD_SECRET;
        if (!expected || !safeEqual(payload.secret, expected)) throw new Error("Hibás feltöltési kulcs.");
        const provider = String(payload.provider || "").toUpperCase();
        if (!PROVIDERS.has(provider)) throw new Error("Érvénytelen GTFS-szolgáltató.");
        if (!new RegExp("^attila-gtfs/" + provider + "/[A-Za-z0-9._-]+\\.zip$", "i").test(pathname)) {
          throw new Error("Érvénytelen " + provider + " GTFS fájlnév.");
        }
        return {
          access: "private",
          addRandomSuffix: false,
          allowOverwrite: false,
          maximumSizeInBytes: MAX_BYTES,
          allowedContentTypes: ["application/zip", "application/x-zip-compressed", "application/octet-stream"],
          tokenPayload: JSON.stringify({
            provider,
            feedVersion: String(payload.feedVersion || "").slice(0, 100),
            source: "attila-web-upload"
          })
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        const payload = JSON.parse(tokenPayload || "{}");
        const provider = String(payload.provider || "").toUpperCase();
        if (!PROVIDERS.has(provider) || !blob.pathname.startsWith("attila-gtfs/" + provider + "/")) {
          throw new Error("A feltöltött fájl szolgáltatója nem egyezik.");
        }
        const manifest = await readManifest();
        if (!manifest.providers) manifest.providers = {};
        const uploadedAt = new Date().toISOString();
        manifest.providers[provider] = {
          pathname: blob.pathname,
          sizeBytes: Number(blob.size) || 0,
          uploadedAt,
          source: provider + " GTFS kézi feltöltés",
          feedVersion: payload.feedVersion || null,
          validation: "ZIP-feltöltve; a menetrendi érvényességet az alkalmazásban még ellenőrizni kell."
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
