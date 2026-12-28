const { Readable } = require("node:stream");

const OWNER = "attila137142-coder";
const REPO = "Attila-Obuda-118";
const BRANCH = "main";

module.exports = async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=3600");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end("Method not allowed");
  }

  const path = String(req.query && req.query.path || "").replace(/^\/+/, "");
  if (!path.startsWith("KOZOS_TARHELY/") || !/\.pdf$/i.test(path) || path.split("/").some(part => !part || part === "." || part === "..")) {
    return res.status(400).end("Érvénytelen PDF-útvonal.");
  }

  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const url = "https://raw.githubusercontent.com/" + OWNER + "/" + REPO + "/" + BRANCH + "/" + encodedPath;
  try {
    const upstream = await fetch(url, {
      method: req.method,
      redirect: "follow",
      headers: { "User-Agent": "Attila-Kozlekedes-PDF-Reader" }
    });
    if (!upstream.ok || (req.method === "GET" && !upstream.body)) {
      return res.status(upstream.status || 502).end("A PDF most nem érhető el a GitHub-tárból.");
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="' + path.split("/").pop().replace(/["\\\\]/g, "_") + '"');
    res.setHeader("Accept-Ranges", "none");
    const length = upstream.headers.get("content-length");
    if (length) res.setHeader("Content-Length", length);
    if (req.method === "HEAD") return res.end();

    const stream = Readable.fromWeb(upstream.body);
    stream.on("error", error => {
      if (!res.headersSent) res.status(502);
      res.destroy(error);
    });
    stream.pipe(res);
  } catch (error) {
    if (res.headersSent) return res.destroy(error);
    return res.status(503).json({
      error: "A PDF közvetítése most nem sikerült.",
      detail: String(error && error.message || error)
    });
  }
};
