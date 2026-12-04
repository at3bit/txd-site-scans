// Shared-password gate for the whole site, enforced on Vercel before any file is served.
// Set SITE_PASSWORD in Vercel > Project > Settings > Environment Variables, then redeploy.
// Visitors can type any name; only the password is checked. Until it is set, the site stays closed.
import { next } from '@vercel/functions';

const REALM = 'Techton-XD Site Scans';

function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default function middleware(request) {
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    return new Response('This site is not open yet.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  }
  const auth = request.headers.get('authorization') || '';
  if (auth.startsWith('Basic ')) {
    try {
      const decoded = new TextDecoder().decode(Uint8Array.from(atob(auth.slice(6)), c => c.charCodeAt(0)));
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (sameText(given, password)) return next();
    } catch (e) { /* malformed header: fall through to the prompt */ }
  }
  return new Response('Password required.', {
    status: 401,
    headers: { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`, 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}
