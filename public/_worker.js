/**
 * Cloudflare Pages advanced-mode worker: sends Indonesian visitors from the English URLs to /id
 * before the page loads (design.md 14.6). `_routes.json` limits it to the four English page URLs;
 * every other request (assets, /id/*, `_redirects` paths) never reaches this file.
 */

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|discord|slack|embedly|preview/i;
const VARY = 'Accept-Language, Cookie';

/** Value of the `suika_locale` cookie (src/i18n/locale.ts), or null. */
function cookieLocale(header) {
  const match = /(?:^|;\s*)suika_locale=(en|id)(?:;|$)/.exec(header || '');
  return match ? match[1] : null;
}

/** True when the visitor's highest-weighted Accept-Language is Indonesian (`id`, or the old code `in`). */
function prefersIndonesian(header) {
  let best = null;
  let bestQ = -1;
  for (const part of (header || '').split(',')) {
    const [tag, ...params] = part.trim().split(';');
    if (!tag || tag === '*') continue;
    const qParam = params.find((p) => p.trim().startsWith('q='));
    const q = qParam ? Number(qParam.trim().slice(2)) : 1;
    // The first tag wins ties, as browsers list preferences in order.
    if (Number.isFinite(q) && q > bestQ) {
      best = tag.toLowerCase().split('-')[0];
      bestQ = q;
    }
  }
  return bestQ > 0 && (best === 'id' || best === 'in');
}

function shouldRedirect(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  if (url.searchParams.get('lang') === 'en') return false;
  if (BOT.test(request.headers.get('User-Agent') || '')) return false;
  const chosen = cookieLocale(request.headers.get('Cookie'));
  if (chosen) return chosen === 'id';
  return prefersIndonesian(request.headers.get('Accept-Language'));
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (shouldRedirect(request, url)) {
      // Pages may route `/privacy-policy/` here too; drop the trailing slash so it is a single hop.
      const target = new URL(`/id${url.pathname.replace(/\/+$/, '')}`, url);
      target.search = url.search;
      return new Response(null, {
        status: 302,
        headers: { Location: target.toString(), 'Cache-Control': 'private, no-store', Vary: VARY },
      });
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.append('Vary', VARY);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};

export default worker;
