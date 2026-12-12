// Attila Központ – HungaroMet measured national weather summary via Metora
// Source page publishes live HungaroMet station measurements and national extrema.
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'METHOD_NOT_ALLOWED' });
  }
  try {
    const upstream = await fetch('https://metora.hu/mert-adatok/', {
      headers: { 'Accept': 'text/html', 'User-Agent': 'Mozilla/5.0 AttilaKozpontWeather/1.0' },
      cache: 'no-store'
    });
    if (!upstream.ok) {
      return res.status(502).json({ ok: false, error: 'UPSTREAM_HTTP', status: upstream.status });
    }
    const html = await upstream.text();
    const start = html.search(/Az ország időjárása most/i);
    const endMatch = start >= 0 ? html.slice(start).search(/Hőtérkép és mért adatok térképen/i) : -1;
    if (start < 0 || endMatch < 0) {
      return res.status(502).json({ ok: false, error: 'SUMMARY_NOT_FOUND', message: 'A Metora oldal szerkezete megváltozott; nem adunk vissza kitalált adatot.' });
    }
    const section = html.slice(start, start + endMatch);
    const text = section
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<\/(?:div|p|li|h[1-6]|article|section|span)>/gi, ' ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;|&#160;/gi, ' ')
      .replace(/&deg;|&#176;/gi, '°')
      .replace(/&ndash;|&mdash;/gi, '–')
      .replace(/&amp;/gi, '&')
      .replace(/&aacute;/gi, 'á').replace(/&eacute;/gi, 'é')
      .replace(/&oacute;/gi, 'ó').replace(/&ouml;/gi, 'ö')
      .replace(/&uuml;/gi, 'ü').replace(/&iacute;/gi, 'í')
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
      .replace(/\s+/g, ' ')
      .trim();
    if (!/Legmelegebb most/i.test(text) || !/Leghidegebb most/i.test(text) || !/Országos átlag/i.test(text)) {
      return res.status(502).json({ ok: false, error: 'INCOMPLETE_SUMMARY', message: 'A forrásból hiányos országos összesítő érkezett.' });
    }
    return res.status(200).json({
      ok: true,
      source: 'Metora / HungaroMet automata mérőállomások',
      sourceUrl: 'https://metora.hu/mert-adatok/',
      fetchedAt: new Date().toISOString(),
      refreshSeconds: 600,
      text
    });
  } catch (error) {
    return res.status(502).json({
      ok: false,
      error: 'UPSTREAM_UNREACHABLE',
      message: String(error && error.message || error).slice(0, 240)
    });
  }
};
