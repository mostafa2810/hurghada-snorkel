/**
 * Canonical + hreflang block and navbar language switcher for any HTML page.
 */
import { SITE_ORIGIN, LOCALES } from '../site.config.mjs';
import { buildNavbarLangDropdown, escapeHtmlAttr } from './site-languages.mjs';
import { getTourPageUi } from './tour-page-ui.mjs';

export const SEO_START = '<!-- site-i18n-seo -->';
export const SEO_END = '<!-- /site-i18n-seo -->';

export function replaceOrInsertSeoBlock(html, innerLines) {
  const block = `${innerLines.join('\n')}\n`;
  const re = /\n?<!-- site-i18n-seo -->[\s\S]*?<!-- \/site-i18n-seo -->\n?/;
  if (re.test(html)) return html.replace(re, `\n${block}`);
  return html.replace(/<\/head>/i, `\n${block}</head>`);
}

function homeUrl(lc) {
  return lc === 'en' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}/${lc}/`;
}

export function injectHomeSeo(html, locale) {
  const lines = [
    SEO_START,
    `   <link rel="canonical" href="${escapeHtmlAttr(homeUrl(locale))}">`,
    ...LOCALES.map(
      (lc) =>
        `   <link rel="alternate" hreflang="${lc}" href="${escapeHtmlAttr(homeUrl(lc))}">`
    ),
    `   <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(homeUrl('en'))}">`,
    SEO_END,
  ];
  return replaceOrInsertSeoBlock(html, lines);
}

/** @param {string} pageFilename e.g. contact.html, 404.html */
export function injectStaticPageSeo(html, locale, pageFilename) {
  const pageUrl = (lc) =>
    lc === 'en' ? `${SITE_ORIGIN}/${pageFilename}` : `${SITE_ORIGIN}/${lc}/${pageFilename}`;
  const lines = [
    SEO_START,
    `   <link rel="canonical" href="${escapeHtmlAttr(pageUrl(locale))}">`,
    ...LOCALES.map(
      (lc) =>
        `   <link rel="alternate" hreflang="${lc}" href="${escapeHtmlAttr(pageUrl(lc))}">`
    ),
    `   <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(pageUrl('en'))}">`,
    SEO_END,
  ];
  return replaceOrInsertSeoBlock(html, lines);
}

/** @param {string} [pageFilename] e.g. index.html, contact.html — targets same page in each locale */
export function injectLangSwitcher(html, locale, pageFilename = 'index.html') {
  let h = html.replace(/\s*<div class="dropdown nav-lang-dropdown[\s\S]*?<\/ul>\s*<\/div>/g, '');
  h = h.replace(/\s*<!-- LANG_SWITCHER -->\s*\n?/g, '\n');
  const ui = getTourPageUi(locale);
  const aria = locale === 'en' ? 'Language' : `${ui.switcherLabel} / Language`;
  const mobile = buildNavbarLangDropdown(locale, aria, pageFilename, { placement: 'mobile' }).trimEnd();
  const desktop = buildNavbarLangDropdown(locale, aria, pageFilename, { placement: 'desktop' }).trimEnd();

  if (h.includes('<!-- NAV_LANG_MOBILE -->')) {
    h = h.replace('<!-- NAV_LANG_MOBILE -->', mobile);
  } else {
    h = h.replace(
      /(\s*)(<button class="navbar-toggler"[^>]*data-bs-target="#touriaNav")/,
      `$1${mobile}\n$1$2`
    );
  }

  if (h.includes('<!-- NAV_LANG_DESKTOP -->')) {
    h = h.replace('<!-- NAV_LANG_DESKTOP -->', desktop);
  } else {
    const m = h.match(/(\s*)(<!-- Book a trip -->)/);
    if (!m) {
      console.warn('[html-head-i18n] Missing NAV_LANG_DESKTOP or <!-- Book a trip --> marker');
      return h;
    }
    const indent = m[1];
    h = h.replace(/(\s*)(<!-- Book a trip -->)/, `${indent}${desktop}\n${indent}$2`);
  }

  return h;
}

export function setHtmlLang(html, locale) {
  const ui = getTourPageUi(locale);
  const dirAttr = ui.dir === 'rtl' ? ' dir="rtl"' : '';
  return html.replace(/<html[^>]*>/, () => {
    if (locale === 'en') return `<html lang="en"${dirAttr}>`;
    return `<html lang="${locale}"${dirAttr}>`;
  });
}
