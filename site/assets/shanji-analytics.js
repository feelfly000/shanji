/* Vercel Web Analytics — public Shanji pages only.
 * Vercel's static HTML example uses the same-origin compatibility route.
 * No custom events or visitor identifiers are stored by Shanji.
 */
(() => {
  const allowed = new Set(['shanjimap.com', 'www.shanjimap.com']);
  if (location.protocol !== 'https:' || !allowed.has(location.hostname)) return;
  if (window.__shanjiAnalyticsLoaded) return;
  window.__shanjiAnalyticsLoaded = true;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', (event) => {
    if (event.type !== 'pageview') return null;
    try {
      const url = new URL(event.url, location.origin);
      if (!allowed.has(url.hostname) || url.protocol !== 'https:' ||
          /\/review(?:\.html)?\/?$/i.test(url.pathname)) return null;
      url.search = '';
      url.hash = '';
      return { ...event, url: url.toString() };
    } catch { return null; }
  });
  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.appendChild(script);
})();
