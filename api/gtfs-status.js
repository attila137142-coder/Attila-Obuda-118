const OWNER = "attila137142-coder";
const REPO = "Attila-Obuda-118";
const RELEASE_PREFIX = "GTFS-ARCHIVUM-";
const PROVIDERS = ["BKK", "VOLAN", "MAV"];

async function getReleases() {
  const url = "https://api.github.com/repos/" + OWNER + "/" + REPO + "/releases?per_page=30";
  const response = await fetch(url, {
    headers: {
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "Attila-Kozlekedes-GTFS"
    },
    cache: "no-store"
  });
  if (!response.ok) throw new Error("GitHub Releases HTTP " + response.status);
  const releases = await response.json();
  return releases
    .filter(x => !x.draft && !x.prerelease && String(x.tag_name || "").startsWith(RELEASE_PREFIX))
    .sort((a, b) => new Date(b.published_at || b.created_at || 0) - new Date(a.published_at || a.created_at || 0));
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const releases = await getReleases();
    const latest = releases[0] || null;
    const providers = {};
    let storageBytes = 0;
    let fileCount = 0;

    for (const provider of PROVIDERS) {
      const assetName = provider + "_GTFS.zip";
      const asset = latest && Array.isArray(latest.assets)
        ? latest.assets.find(x => x.name === assetName && x.state === "uploaded")
        : null;

      if (!asset) {
        providers[provider] = { active: false, sizeBytes: 0, uploadedAt: null };
        continue;
      }

      const sizeBytes = Number(asset.size) || 0;
      storageBytes += sizeBytes;
      fileCount++;
      providers[provider] = {
        active: true,
        pathname: latest.tag_name + "/" + asset.id,
        sizeBytes,
        uploadedAt: asset.updated_at || latest.published_at || latest.created_at || null,
        source: "GitHub Releases – dátumozott, nyilvános GTFS-archívum",
        releaseTag: latest.tag_name,
        downloadUrl: asset.browser_download_url
      };
    }

    return res.status(200).json({
      ok: true,
      measuredAt: new Date().toISOString(),
      storage: "GitHub Releases",
      releaseTag: latest ? latest.tag_name : null,
      releaseTitle: latest ? latest.name : null,
      releaseUrl: latest ? latest.html_url : null,
      providers,
      storageBytes,
      fileCount,
      note: latest
        ? "A ZIP-eket a GitHub Releases tárolja; a letöltés közvetlenül a GitHub CDN-ről történik, nem a Vercel tárhelyéről."
        : "Még nincs közzétett GTFS-archívum. A GitHub Actions munkafolyamat tölti le és ellenőrzi a BKK és VOLÁN csomagot."
    });
  } catch (error) {
    return res.status(503).json({
      ok: false,
      error: "A GitHub GTFS-archívum állapota most nem olvasható.",
      detail: String(error && error.message || error)
    });
  }
};
