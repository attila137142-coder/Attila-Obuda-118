const { get, put } = require("@vercel/blob");
const { handleUpload } = require("@vercel/blob/client");
const crypto = require("node:crypto");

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
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const secret = process.env.GTFS_STORE_ADMIN_KEY;
  if (!secret) return res.status(503).json({ error: "GTFS felhőtár nincs konfigurálva." });

  let selectedProvider = "";
  try {
    const response = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let payload;
        try { payload = JSON.parse(clientPayload || "{}"); } catch (_) { payload = {}; }
        if (!safeEqual(payload.adminKey, secret)) throw new Error("Hibás felhő-hozzáférési kulcs.");
        const provider = String(payload.provider || "");
        if (!["BKK", "VOLAN", "MAV"].includes(provider)) throw new Error("Érvénytelen szolgáltató.");
        if (!pathname.startsWith("attila-gtfs/" + provider + "/") || !/^[A-Za-z0-9._-]+\.zip$/i.test(pathname.slice(("attila-gtfs/" + provider + "/").length))) {
          throw new Error("Nem engedélyezett fájlútvonal.");
        }
        selectedProvider = provider;
        return {
          access: "private",
          addRandomSuffix: false,
          allowOverwrite: false,
          maximumSizeInBytes: 120 * 1024 * 1024,
          allowedContentTypes: ["application/zip", "application/x-zip-compressed", "application/octet-stream"],
          validUntil: Date.now() + 15 * 60 * 1000
        };
      },
      onUploadCompleted: async ({ blob }) => {
        const manifest = await readManifest();
        if (!manifest.providers) manifest.providers = {};
        manifest.providers[selectedProvider] = {
          pathname: blob.pathname,
          sizeBytes: Number(blob.size) || 0,
          uploadedAt: new Date().toISOString(),
          source: "manual"
        };
        manifest.updatedAt = new Date().toISOString();
        await put("attila-gtfs/manifest.json", JSON.stringify(manifest), {
          access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json"
        });
      }
    });
    return res.status(200).json(response);
  } catch (error) {
    return res.status(400).json({ error: error?.message || "GTFS feltöltési engedély hiba." });
  }
};