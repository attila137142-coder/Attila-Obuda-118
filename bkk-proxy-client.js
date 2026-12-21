/* ATTILA KÖZLEKEDÉS – BKK szerveroldali kulcsproxy.
   A BKK-kulcs nem kerül a HTML-be és nem kerül a telefon böngészőjébe. */
(() => {
  "use strict";

  const BKK_HOST = "go.bkk.hu";
  const ALLOWED_PATHS = new Set([
    "/api/query/v1/ws/gtfs-rt/full/VehiclePositions.pb",
    "/api/query/v1/ws/gtfs-rt/full/TripUpdates.pb",
    "/api/query/v1/ws/gtfs-rt/full/Alerts.pb",
    "/api/query/v1/ws/otp/api/where/vehicles-for-location.json",
    "/api/query/v1/ws/otp/api/where/vehicles-for-route.json"
  ]);

  function legacyKey() {
    try {
      return String(localStorage.getItem("attila_bkk_api_key") || "").trim();
    } catch (_) {
      return "";
    }
  }

  // A régi böngészős kulcsot csak tartalék megoldásként tartjuk meg.
  // Kulcs hiányában a szerverproxy jelenlétjelzője engedi tovább a régi ellenőrzéseket.
  window.getKey = function getKeyForServerProxy() {
    return legacyKey() || "SERVER_PROXY";
  };

  const previousFetch = window.fetch.bind(window);

  window.fetch = async function attilaBkkProxyFetch(input, init) {
    let rawUrl = "";
    try {
      rawUrl = typeof input === "string" ? input : String(input && input.url || input || "");
    } catch (_) {}

    let parsed;
    try {
      parsed = new URL(rawUrl, window.location.href);
    } catch (_) {
      return previousFetch(input, init);
    }

    if (parsed.hostname !== BKK_HOST || !ALLOWED_PATHS.has(parsed.pathname)) {
      return previousFetch(input, init);
    }

    const proxyUrl = new URL("/api/bkk-proxy", window.location.origin);
    proxyUrl.searchParams.set("path", parsed.pathname);
    for (const [key, value] of parsed.searchParams.entries()) {
      if (key !== "key") proxyUrl.searchParams.append(key, value);
    }

    const proxyInit = Object.assign({}, init || {}, { cache: "no-store" });
    const response = await previousFetch(proxyUrl.toString(), proxyInit);

    // Átmeneti kompatibilitás: ha a Vercel titkos változója még nincs beállítva,
    // a korábban ezen az eszközön elmentett kulccsal a régi útvonal tovább működhet.
    const savedKey = legacyKey();
    if ((response.status === 404 || response.status === 503) && savedKey) {
      const fallbackUrl = new URL(parsed.toString());
      fallbackUrl.searchParams.set("key", savedKey);
      return previousFetch(fallbackUrl.toString(), Object.assign({}, init || {}, { cache: "no-store" }));
    }

    return response;
  };

  const style = document.createElement("style");
  style.id = "attila-bkk-server-proxy-ui";
  style.textContent = "#apiKey,#saveKey{display:none!important}";
  document.head.appendChild(style);

  window.logBkkKeyDiagnostics = function logBkkServerProxyStatus() {
    try {
      if (typeof window.logLine === "function") {
        window.logLine("BKK hitelesítés: szerveroldali proxy útvonal aktív; API-kulcs nem kerül a telefonra.");
      }
    } catch (_) {}
  };

  window.__ATTILA_BKK_PROXY_MODE__ = "server";
  document.addEventListener("DOMContentLoaded", () => {
    try {
      if (typeof window.logLine === "function") {
        window.logLine("BKK proxy kliensmodul betöltve. A szerveroldali BKK_API_KEY beállítása szükséges az iPhone-kulcs nélküli élő adatokhoz.");
      }
    } catch (_) {}
  }, { once: true });
})();
