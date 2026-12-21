const ALLOWED_PATHS = new Set([
  "/api/query/v1/ws/gtfs-rt/full/VehiclePositions.pb",
  "/api/query/v1/ws/gtfs-rt/full/TripUpdates.pb",
  "/api/query/v1/ws/gtfs-rt/full/Alerts.pb",
  "/api/query/v1/ws/otp/api/where/vehicles-for-location.json",
  "/api/query/v1/ws/otp/api/where/vehicles-for-route.json"
]);
const ALLOWED_QUERY = new Set([
  "version", "appVersion", "routeId",
  "lat", "lon", "latSpan", "lonSpan", "includeReferences"
]);

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const apiKey = process.env.BKK_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error: "A szerveroldali BKK API-kulcs még nincs beállítva (BKK_API_KEY)."
    });
  }

  const path = String(req.query && req.query.path || "");
  if (!ALLOWED_PATHS.has(path)) {
    return res.status(400).json({ ok: false, error: "Nem engedélyezett BKK végpont." });
  }

  const upstreamUrl = new URL("https://go.bkk.hu" + path);
  for (const key of ALLOWED_QUERY) {
    const raw = req.query && req.query[key];
    if (typeof raw !== "string" || raw.length > 120) continue;
    if (key === "routeId" && !/^[A-Za-z0-9._:-]{1,80}$/.test(raw)) continue;
    if (["lat", "lon", "latSpan", "lonSpan"].includes(key) && !Number.isFinite(Number(raw))) continue;
    if (key === "version" && !/^\d{1,3}$/.test(raw)) continue;
    if (key === "includeReferences" && !/^(true|false)$/.test(raw)) continue;
    if (key === "appVersion" && !/^[A-Za-z0-9._-]{1,80}$/.test(raw)) continue;
    upstreamUrl.searchParams.set(key, raw);
  }
  upstreamUrl.searchParams.set("key", apiKey);

  try {
    const upstream = await fetch(upstreamUrl.toString(), {
      method: "GET",
      cache: "no-store",
      redirect: "manual",
      headers: {
        "Accept": path.endsWith(".pb")
          ? "application/octet-stream, application/x-protobuf, */*"
          : "application/json, text/plain, */*"
      }
    });

    if (upstream.status >= 300 && upstream.status < 400) {
      return res.status(502).json({ ok: false, error: "A BKK adatforrás átirányítást adott; a proxy ezt biztonsági okból nem követi." });
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const body = Buffer.from(await upstream.arrayBuffer());
    res.setHeader("Content-Type", contentType);
    res.setHeader("Content-Length", String(body.length));
    return res.status(upstream.status).send(body);
  } catch (_) {
    return res.status(502).json({ ok: false, error: "A BKK adatforrás most nem érhető el." });
  }
};
