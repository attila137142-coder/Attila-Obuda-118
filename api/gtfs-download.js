const { Readable } = require("node:stream");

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
  res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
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

    if (req.method === "HEAD") {
      res.setHeader("X-GTFS-Release", release.tag_name);
      res.setHeader("X-GTFS-Asset-Bytes", String(asset.size || 0));
      return res.status(200).end();
    }

    // A GitHub Release CDN nem biztosít böngészős CORS-hozzáférést.
    // Ezért a letöltést szerveroldalon nyitjuk meg, és a ZIP-et darabokban
    // továbbítjuk a telefon böngészőjének. A stream nem tölti be a teljes
    // 60–105 MB-os fájlt a Function memóriájába, és nem ütközik a 4.5 MB-os
    // nem streamelt válaszkorlátba.
    const upstream = await fetch(asset.browser_download_url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "Attila-Kozlekedes-GTFS" }
    });

    if (!upstream.ok || !upstream.body) {
      throw new Error("GitHub asset HTTP " + upstream.status);
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="' + assetName + '"');
    res.setHeader("X-GTFS-Release", release.tag_name);
    res.setHeader("X-GTFS-Asset-Bytes", String(asset.size || 0));
    const contentLength = upstream.headers.get("content-length") || String(asset.size || "");
    if (contentLength) res.setHeader("Content-Length", contentLength);
    res.setHeader("X-Accel-Buffering", "no");

    const stream = Readable.fromWeb(upstream.body);
    stream.on("error", error => {
      if (!res.headersSent) res.status(502);
      res.destroy(error);
    });
    stream.pipe(res);
  } catch (error) {
    if (res.headersSent) {
      res.destroy(error);
      return;
    }
    return res.status(503).json({
      error: "A GitHub GTFS-csomag továbbítása most nem sikerült.",
      detail: String(error && error.message || error)
    });
  }
};
