// Saltmarsh AI website. Static files in ./public are served as-is; only /api/* runs this code.
// POST /api/contact hands the contact form to the Saltmarsh CRM over a service binding (env.CRM),
// which creates a New lead and emails Matt. The CRM itself stays behind its login.

const ALLOWED_ORIGINS = ['https://saltmarshai.com', 'https://www.saltmarshai.com'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') return contact(request, env, url);
    if (url.pathname.startsWith('/api/')) return json({ error: 'Not found' }, 404);
    return env.ASSETS.fetch(request);
  },
};

async function contact(request, env, url) {
  if (request.method !== 'POST') return json({ error: 'Use the form on the home page.' }, 405);
  // Only accept posts from this site's own pages.
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin && !ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Not allowed.' }, 403);

  const type = request.headers.get('content-type') || '';
  const isForm = !type.includes('application/json');
  let d;
  try { d = isForm ? Object.fromEntries(await request.formData()) : await request.json(); }
  catch { return json({ error: 'Please try again.' }, 400); }
  // Without JavaScript, send people back to the page they came from (home or /book).
  const back = d.page === '/book' ? '/book' : '/';
  const done = (ok, error, status = 200) => isForm
    ? Response.redirect(`${url.origin}${back}?sent=${ok ? 1 : 0}#contact`, 303)
    : json(ok ? { ok: true } : { error }, status);

  // Bots fill in the hidden "website" field and submit instantly; quietly accept and drop those.
  if (String(d.website || '').trim() || (Number(d.elapsed) > 0 && Number(d.elapsed) < 2500)) return done(true);

  if (!env.CRM) return done(false, 'The form is down right now. Please email matt@saltmarshai.com.', 503);
  const field = (k, max) => String(d[k] ?? '').trim().slice(0, max);
  // The /book form asks a few more questions. The CRM takes one message, so they go on top of it.
  const INTEREST = { workshop: 'Team AI workshop', assessment: 'AI Opportunity Assessment', build: 'Building something', fractional: 'Fractional AI Lead', lecture: 'Teaching or a guest lecture' };
  const extra = [
    field('role', 120) && `Role: ${field('role', 120)}`,
    INTEREST[d.interest] && `Interested in: ${INTEREST[d.interest]}`,
    field('heard', 40) && `Heard about us: ${field('heard', 40)}`,
  ].filter(Boolean);
  const message = (extra.length ? extra.join('\n') + '\n\n' : '') + field('message', 4000);
  const r = await env.CRM.submit({
    name: field('name', 160), email: field('email', 200), company: field('company', 160),
    segment: d.segment === 'college' ? 'Higher ed' : 'Business', message: message.slice(0, 4000),
  }).catch((e) => ({ ok: false, status: 502, error: 'The form is down right now. Please email matt@saltmarshai.com.' }));
  return r.ok ? done(true) : done(false, r.error || 'Please try again.', r.status || 400);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
