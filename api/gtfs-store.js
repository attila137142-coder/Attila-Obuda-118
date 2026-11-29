const { handleUpload } = require("@vercel/blob/client");
const crypto = require("node:crypto");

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

  try {
    const response = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let payload;
        try { payload = JSON.parse(clientPayload || "{}"); } catch { payload = {}; }
        if (!safeEqual(payload.adminKey, secret)) throw new Error("Hibás felhő-hozzáférési kulcs.");
        const provider = String(payload.provider || "");
        if (!["BKK", "VOLAN", "MAV"].includes(provider)) throw new Error("Érvénytelen szolgáltató.");
        if (pathname !== "attila-gtfs/" + provider + ".zip") throw new Error("Nem engedélyezett fájlútvonal.");
        return {
          access: "private",
          addRandomSuffix: false,
          allowOverwrite: true,
          maximumSizeInBytes: 120 * 1024 * 1024,
          allowedContentTypes: ["application/zip", "application/x-zip-compressed"],
          validUntil: Date.now() + 15 * 60 * 1000
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        // A Blob URL és a szolgáltatói metaadat nem tartalmaz GTFS-titkot.
        console.log("GTFS upload completed", blob.pathname);
      }
    });
    return res.status(200).json(response);
  } catch (error) {
    return res.status(400).json({ error: error?.message || "GTFS feltöltési engedély hiba." });
  }
};
