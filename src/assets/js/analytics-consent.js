/**
 * Loads Google Tag Manager and Meta Pixel only after cookie consent (Accept) or prior acceptCookies cookie.
 * Set VITE_GTM_ID and VITE_META_PIXEL_ID in Netlify / .env (see .env.example).
 */
const GTM_ID = (import.meta.env.VITE_GTM_ID || '').trim();
const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID || '').trim();

function getCookie(name) {
  const v = `; ${document.cookie}`;
  const parts = v.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift() || '';
  return '';
}

function injectGtm(id) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function injectMetaPixel(id) {
  if (window.fbq) return;
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

function tourlyLoadMarketingTags() {
  if (window.__tourlyMarketingLoaded) return;
  if (!GTM_ID && !META_PIXEL_ID) return;
  window.__tourlyMarketingLoaded = true;
  if (GTM_ID) injectGtm(GTM_ID);
  if (META_PIXEL_ID) injectMetaPixel(META_PIXEL_ID);
}

window.tourlyLoadMarketingTags = tourlyLoadMarketingTags;

window.addEventListener('DOMContentLoaded', function () {
  if (getCookie('acceptCookies') === 'true') {
    tourlyLoadMarketingTags();
  }
});
