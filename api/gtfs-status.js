const { list, get, put } = require("@vercel/blob");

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
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    let cursor;
    let storageBytes = 0;
    let fileCount = 0;
    const files = [];
    do {
      const page = await list({ prefix: "attila-gtfs/", limit: 1000, cursor });
      for (const blob of page.blobs || []) {
        storageBytes += Number(blob.size) || 0;
        fileCount++;
        files.push({ pathname: blob.pathname, sizeBytes: Number(blob.size) || 0, uploadedAt: blob.uploadedAt || null });
      }
      cursor = page.cursor || undefined;
    } while (cursor);

    const manifest = await readManifest();
    if (!manifest.providers) manifest.providers = {};
    const providers = {};
    let manifestChanged = false;

    for (const p of ["BKK", "VOLAN", "MAV"]) {
      const candidates = files
        .filter(x => x.pathname.startsWith("attila-gtfs/" + p + "/") && /\\.zip$/i.test(x.pathname))
        .sort((a, b) => new Date(b.uploadedAt || 0).getTime() - new Date(a.uploadedAt || 0).getTime());

      // Mindig a szolgáltató mappájának legfrissebb tényleges Blob ZIP-je legyen aktív.
      // A régi manifest-bejegyzés nem írhatja felül az újabb feltöltést.
      const found = candidates[0] || null;
      if (!found) {
        providers[p] = { active: false, sizeBytes: 0, uploadedAt: null };
        continue;
      }

      const previous = manifest.providers[p] || {};
      const uploadedAt = found.uploadedAt || previous.uploadedAt || null;
      if (previous.pathname !== found.pathname || previous.sizeBytes !== found.sizeBytes || previous.uploadedAt !== uploadedAt) {
        manifest.providers[p] = {
          ...previous,
          pathname: found.pathname,
          sizeBytes: found.sizeBytes,
          uploadedAt,
          source: previous.pathname === found.pathname && previous.source
            ? previous.source
            : "Vercel Blob – legfrissebb szolgáltatói ZIP",
          validation: "Feltöltve; a ZIP belső menetrendi érvényességét külön ellenőrizni kell."
        };
        manifestChanged = true;
      }

      providers[p] = {
        active: true,
        pathname: found.pathname,
        sizeBytes: found.sizeBytes,
        uploadedAt,
        source: manifest.providers[p].source || "Vercel Blob – legfrissebb szolgáltatói ZIP"
      };
    }

    if (manifestChanged) {
      manifest.updatedAt = new Date().toISOString();
      await put("attila-gtfs/manifest.json", JSON.stringify(manifest), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json"
      });
    }

    return res.status(200).json({
      ok: true,
      measuredAt: new Date().toISOString(),
      checkedAt: manifest.checkedAt || null,
      manifestUpdated: manifestChanged,
      storageBytes,
      fileCount,
      providers,
      quotaReferenceBytes: 1073741824,
      quotaNote: "1 GB Hobby tervezési referencia; a csomag tényleges kvótáját a Vercel Usage felületen kell ellenőrizni.",
      transferNote: "A teljes Vercel Blob havi adatátviteli felhasználását a Blob list API nem adja vissza."
    });
  } catch (error) {
    return res.status(503).json({ ok: false, error: "A Vercel Blob tárhely állapota nem olvasható." });
  }
};