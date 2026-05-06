export default async function handler(req, res) {
  try {
    const scriptUrl = process.env.APPS_SCRIPT_URL;
    const token = process.env.APPS_SCRIPT_TOKEN || '';

    if (!scriptUrl) {
      res.status(500).json({
        ok: false,
        error: 'Falta configurar la variable de entorno APPS_SCRIPT_URL en Vercel.'
      });
      return;
    }

    const url = new URL(scriptUrl);
    if (token) url.searchParams.set('token', token);
    if (req.query.refresh === '1') url.searchParams.set('refresh', '1');

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: 'Apps Script no devolvió JSON válido.',
        preview: text.slice(0, 500)
      });
      return;
    }

    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message || String(err) });
  }
}
