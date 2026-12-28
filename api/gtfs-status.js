const OWNER = "attila137142-coder";
const REPO = "Attila-Obuda-118";
const RELEASE_PREFIX = "GTFS-ARCHIVUM-";
const PROVIDERS = ["BKK", "VOLAN", "MAV"];

async function getReleases() {
  const url = "https://api.github.com/repos/" + OWNER + "/" + REPO + "/releases?per_page=100";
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

// A szolgáltatók legfrissebb csomagja külön kiadásban is megjelenhet.
// Így egy külön MÁV/Gyermekvasút kiadás nem tünteti el a BKK és VOLÁN csomagot.
function findLatestProviderAsset(releases, provider) {
  const assetName = provider + "_GTFS.zip";
  for (const release of releases) {
    const asset = Array.isArray(release.assets)
      ? release.assets.find(x => x.name === assetName && x.state === "uploaded")
      : null;
    if (asset && asset.browser_download_url) return { release, asset };
  }
  return null;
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
      const match = findLatestProviderAsset(releases, provider);
      if (!match) {
        providers[provider] = { active: false, sizeBytes: 0, uploadedAt: null, releaseTag: null };
        continue;
      }

      const { release, asset } = match;
      const sizeBytes = Number(asset.size) || 0;
      storageBytes += sizeBytes;
      fileCount++;
      providers[provider] = {
        active: true,
        pathname: release.tag_name + "/" + asset.id,
        sizeBytes,
        uploadedAt: asset.updated_at || release.published_at || release.created_at || null,
        source: "GitHub Releases – dátumozott, szolgáltatónként külön verziózott GTFS-archívum",
        releaseTag: release.tag_name,
        releaseUrl: release.html_url,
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
      note: "A BKK, VOLÁN és MÁV csomagok szolgáltatónként a legutóbbi saját, feltöltött GitHub Releases-kiadásból érhetők el. Egy külön MÁV-frissítés nem írja felül és nem tünteti el a BKK/VOLÁN archívumot."
    });
  } catch (error) {
    return res.status(503).json({
      ok: false,
      error: "A GitHub GTFS-archívum állapota most nem olvasható.",
      detail: String(error && error.message || error)
    });
  }
};
