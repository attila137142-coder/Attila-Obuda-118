const OWNER = "attila137142-coder";
const REPO = "Attila-Obuda-118";
const RELEASE_PREFIX = "GTFS-ARCHIVUM-";
const PROVIDERS = ["BKK", "VOLAN", "MAV"];

async function getLatestRelease() {
  const response = await fetch(
    "https://api.github.com/repos/" + OWNER + "/" + REPO + "/releases?per_page=30",
    {
      headers: {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "Attila-Kozlekedes-GTFS"
      },
      cache: "no-store"
    }
  );
  if (!response.ok) throw new Error("GitHub Releases HTTP " + response.status);
  const releases = await response.json();
  return releases
    .filter(x => !x.draft && !x.prerelease && String(x.tag_name || "").startsWith(RELEASE_PREFIX))
    .sort((a, b) => new Date(b.published_at || b.created_at || 0) - new Date(a.published_at || a.created_at || 0))[0] || null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const provider = String(req.query && req.query.provider || "").toUpperCase();
  if (!PROVIDERS.includes(provider)) {
    return res.status(400).json({ error: "Érvénytelen szolgáltató." });
  }

  try {
    const release = await getLatestRelease();
    if (!release) {
      return res.status(404).json({ error: "Még nincs közzétett dátumozott GTFS-archívum." });
    }

    const assetName = provider + "_GTFS.zip";
    const asset = Array.isArray(release.assets)
      ? release.assets.find(x => x.name === assetName && x.state === "uploaded")
      : null;

    if (!asset || !asset.browser_download_url) {
      return res.status(404).json({ error: provider + " GTFS még nincs ebben az archívumban." });
    }

    // A nagy ZIP-et nem a Vercel Function továbbítja: 302-vel közvetlenül
    // a GitHub Releases CDN-re irányítjuk a klienst, így nem fogy a Vercel
    // Function válaszkerete és adatforgalma a 60–110 MB-os csomagokra.
    res.statusCode = 302;
    res.setHeader("Location", asset.browser_download_url);
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="' + assetName + '"');
    res.setHeader("X-GTFS-Release", release.tag_name);
    return res.end();
  } catch (error) {
    return res.status(503).json({
      error: "A GitHub GTFS-letöltési hivatkozás most nem olvasható.",
      detail: String(error && error.message || error)
    });
  }
};
