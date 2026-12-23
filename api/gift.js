// Serves the page for /g/<id> with that gift's names in the link preview.
const fs = require('fs'), path = require('path');
const API = 'https://pxdmjvmohahqybkzpsir.supabase.co/functions/v1/noel';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let page;
module.exports = async (req, res) => {
  page = page || fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
  const id = String((req.query && req.query.id) || ''), host = /^[\w.-]+$/.test(req.headers.host || '') ? req.headers.host : 'noel-gift-umber.vercel.app';
  let html = page, m = null;
  if (/^[A-Za-z0-9]{12}$/.test(id)) {
    try { const r = await fetch(`${API}?meta=${id}`, { signal: AbortSignal.timeout(6000) }); if (r.ok) m = await r.json(); } catch (e) { console.error(e); }
  }
  if (m) {
    const es = m.g === 'es', url = `https://${host}/g/${id}`;
    const title = es ? `${m.to}, ${m.fr} dejó algo bajo el árbol` : `${m.to}, ${m.fr} left you something`;
    const desc = es ? 'Está bajo el árbol. Ábrelo con sonido.' : 'It’s under the tree. Open it with the sound on.';
    const tags = `<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Noel">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:locale" content="${es ? 'es_ES' : 'en_GB'}">
<meta property="og:image" content="https://${host}/p/${id}.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="https://${host}/p/${id}.jpg">`;
    html = html.replace(/<!--meta-->[^]*<!--\/meta-->/, () => tags).replace('<html lang="en">', `<html lang="${es ? 'es' : 'en'}">`);
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', m ? 'public, max-age=0, s-maxage=300' : 'no-store');
  res.status(200).send(html);
};
