/**
 * Builds trip HTML per locale: English at src root, others under src/{locale}/.
 * SEO: absolute canonical, hreflang alternates, localized title/description/body.
 * Run: node src/scripts/generate-tour-pages.mjs (npm prebuild).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOURS, TOUR_ORDER } from '../assets/js/tours-data.js';
import { SITE_ORIGIN, LOCALES, NON_EN_LOCALES } from '../site.config.mjs';
import { getTourPageUi } from '../i18n/tour-page-ui.mjs';
import {
  deepMerge,
  cloneTourBase,
  rewriteTourAssetPaths,
} from './tour-i18n-helpers.mjs';
import { TRANSLATIONS } from '../i18n/locales/tour-translations.mjs';
import { escHtmlText as escText, escHtmlAttrValue as escAttr } from '../i18n/html-esc.mjs';
import { applyNavLabels } from '../i18n/nav-labels.mjs';
import { applySharedLayoutI18n } from '../i18n/shared-layout-i18n.mjs';
import { injectLangSwitcher } from '../i18n/html-head-i18n.mjs';
import {
  replaceOrInsertSeoPack,
  buildTourSeoPack,
  absoluteAssetUrl,
} from '../i18n/seo-builders.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const templatePath = path.join(__dirname, 'tour-details.template.html');
const srcDir = path.join(root, 'src');

function metaDescription(tour, ui) {
  let t = tour.contentPair[0].replace(/\s+/g, ' ').trim();
  if (t.length > 152) t = t.slice(0, 152) + '…';
  return `${t} ${ui.metaBookSuffix}`;
}

function tripPathOnSite(locale, slug) {
  if (locale === 'en') return `/trip-${slug}.html`;
  return `/${locale}/trip-${slug}.html`;
}

function absoluteTripUrl(locale, slug) {
  return `${SITE_ORIGIN}${tripPathOnSite(locale, slug)}`;
}

function hreflangBlock(slug) {
  const lines = LOCALES.map(
    (lc) =>
      `   <link rel="alternate" hreflang="${lc}" href="${escAttr(absoluteTripUrl(lc, slug))}">`
  );
  lines.push(
    `   <link rel="alternate" hreflang="x-default" href="${escAttr(absoluteTripUrl('en', slug))}">`
  );
  return lines.join('\n');
}

function buildDefaultExperienceSlot(ui) {
  const e = escText;
  const lis = ui.experienceBullets
    .map((b) => `                           <li><i class="ti ti-rosette-discount-check"></i> ${e(b)}</li>`)
    .join('\n');
  return `                        <h2>${e(ui.experienceTitle)}</h2>
                        <ul class="list-unstyled">
${lis}
                        </ul>
`;
}

function buildRichExtraSlot(rich, ui) {
  const e = escText;
  const factsHtml = rich.facts
    .map(
      ([k, v]) =>
        `                           <li class="mb-2"><span class="tour-max-k">${e(k)}:</span> ${e(v)}</li>`
    )
    .join('\n');

  const programHtml = rich.program
    .map((step) => {
      const paras = (step.paragraphs || (step.text ? [step.text] : []))
        .map(
          (p) =>
            `                              <p class="tour-max-p mb-0">${e(p)}</p>`
        )
        .join('\n');
      return `                        <div class="tour-max-program-step">
                           <h3 class="h6 tour-max-step-title mb-2">${e(step.title)}</h3>
                           <div class="tour-max-step-body d-flex flex-column gap-2">
${paras}
                           </div>
                        </div>`;
    })
    .join('\n');

  const includedHtml = rich.included
    .map((item) => `                           <li class="mb-2">${e(item)}</li>`)
    .join('\n');

  const whyHtml = rich.whyChoose
    .map(
      (item) =>
        `                           <li class="d-flex gap-2 mb-2 align-items-start"><i class="ti ti-rosette-discount-check text-primary flex-shrink-0 mt-1"></i><span>${e(item)}</span></li>`
    )
    .join('\n');

  let pricingBlock = '';
  if (rich.pricingNote) {
    pricingBlock = `
                        <div class="tour-max-pricing-note mt-4 p-3 rounded-3 bg-secondary bg-opacity-50">
                           <p class="small mb-0">${e(rich.pricingNote)}</p>
                        </div>`;
  }

  const programHeading = rich.programHeading ? e(rich.programHeading) : e(ui.programFallback);

  return `                        <div class="tour-max-rich">
                        <p class="lead tour-max-lead mb-4">${e(rich.tagline)}</p>
                        <h2 class="h4 mb-3">${e(ui.tripDetails)}</h2>
                        <ul class="tour-max-facts list-unstyled mb-0">
${factsHtml}
                        </ul>
                        <h2 class="h4 mt-4 pt-2 mb-3">${programHeading}</h2>
                        <div class="tour-max-program d-flex flex-column gap-3">
${programHtml}
                        </div>
                        <h2 class="h4 mt-4 pt-2 mb-3">${e(ui.included)}</h2>
                        <ol class="tour-max-ol mb-0 ps-3">
${includedHtml}
                        </ol>
                        <h2 class="h4 mt-4 pt-2 mb-3">${e(ui.whyChoose)}</h2>
                        <ul class="tour-max-why list-unstyled mb-0">
${whyHtml}
                        </ul>
                        <h2 class="h4 mt-4 pt-2 mb-3">${e(ui.whatToBring)}</h2>
                        <p class="mb-0">${e(rich.whatToBring)}</p>${pricingBlock}
                        </div>`;
}

function getLocalizedTour(slug, locale) {
  if (locale === 'en') {
    const t = cloneTourBase(TOURS[slug]);
    return rewriteTourAssetPaths(t, './');
  }
  const patch = TRANSLATIONS[locale]?.[slug];
  if (!patch) {
    throw new Error(`Missing TRANSLATIONS for locale="${locale}" slug="${slug}"`);
  }
  const merged = cloneTourBase(TOURS[slug]);
  deepMerge(merged, patch);
  return rewriteTourAssetPaths(merged, '../');
}

function applyAssetAndLinkBase(out, locale) {
  const assetBase = locale === 'en' ? './' : '../';
  /** Localized trip pages share the same folder as localized static pages (no ../ for .html nav). */
  const linkPrefix = '';

  out = out.replaceAll('href="./assets/', `href="${assetBase}assets/`);
  out = out.replaceAll('src="./assets/', `src="${assetBase}assets/`);
  out = out.replaceAll(`url('./assets/`, `url('${assetBase}assets/`);

  for (const name of ['index', 'contact', 'faqs', 'privacy-policy']) {
    out = out.replaceAll(`href="${name}.html"`, `href="${linkPrefix}${name}.html"`);
  }
  out = out.replaceAll(
    'href="index.html#popular-trips"',
    `href="${linkPrefix}index.html#popular-trips"`
  );
  out = out.replaceAll(
    'href="index.html#testimonials"',
    `href="${linkPrefix}index.html#testimonials"`
  );
  return out;
}

function buildPage(template, slug, locale) {
  const tour = getLocalizedTour(slug, locale);
  const ui = getTourPageUi(locale);
  const canonicalUrl = absoluteTripUrl(locale, slug);

  const slides = tour.gallery
    .map((src) => {
      const webp = src.replace(/\.(png|jpe?g)$/i, '.webp');
      return `                     <div class="swiper-slide">
                        <picture><source srcset="${escAttr(webp)}" type="image/webp"><img src="${escAttr(src)}" alt="${escAttr(tour.title)}"></picture>
                     </div>`;
    })
    .join('\n');

  let out = template;

  const dirAttr = ui.dir === 'rtl' ? ' dir="rtl"' : '';
  out = out.replace(/<html lang="en">/, `<html lang="${escAttr(ui.lang)}"${dirAttr}>`);

  const headSeo = `   <link rel="canonical" href="${escAttr(canonicalUrl)}">\n${hreflangBlock(slug)}\n`;
  out = out.replace(
    `   <meta name="description" content="Tourly - Tour &amp; Travel Booking HTML Template">

   <!-- Title & Favicon -->
   <title>Tour Details 1 | Tourly - Tour &amp; Travel Booking HTML Template</title>`,
    `   <meta name="description" content="${escAttr(metaDescription(tour, ui))}">

   <!-- Title & Favicon -->
${headSeo}   <title>${escText(tour.title)} | ${escText(ui.titleSuffix)}</title>`
  );

  out = out.replace(
    `<body class="helaly-premium">`,
    `<body class="helaly-premium" data-static-tour="${slug}" data-locale="${locale}">`
  );

  {
    const g0 = tour.gallery[0];
    const webp = g0.replace(/\.(png|jpe?g)$/i, '.webp');
    const mime = /\.jpe?g$/i.test(g0) ? 'image/jpeg' : 'image/png';
    const bgCss = `background-image: image-set(url('${webp}') type('image/webp'), url('${g0}') type('${mime}'))`;
    out = out.replace(
      /<div class="breadcrumb-section bg-img jarallax" style="[^"]*">/,
      `<div class="breadcrumb-section bg-img jarallax" style="${escAttr(bgCss)}">`
    );
  }

  out = applyAssetAndLinkBase(out, locale);
  out = applyNavLabels(out, ui);

  out = out.replaceAll('Tour Details 1', escText(tour.title));

  out = out.replace(
    /(<div class="swiper-wrapper">\s*)([\s\S]*?)(\s*<\/div>\s*<!-- Tour Details Button -->)/,
    `$1\n${slides}\n                  $3`
  );

  out = out.replace(
    /<h2 class="mb-3">The Montcalm At Brewery Japan City<\/h2>/,
    `<h2 class="mb-3">${escText(tour.title)}</h2>`
  );

  out = out.replace('<span>(16 Review)</span>', `<span>${escText(tour.reviewLabel)}</span>`);

  out = out.replace(
    /<span><i class="ti ti-map-pin text-primary"><\/i> Bhutan, India<\/span>/,
    `<span><i class="ti ti-map-pin text-primary"></i> ${escText(tour.locationLine)}</span>`
  );

  out = out.replace(
    /<h3 class="h4">Location<\/h3>\s*<p class="mb-0">Bhutan, India<\/p>/,
    `<h3 class="h4">${escText(ui.location)}</h3>\n                           <p class="mb-0">${escText(tour.locationLine)}</p>`
  );

  out = out.replace(
    /<h3 class="h4">Activities Type<\/h3>\s*<p class="mb-0">Adventure<\/p>/,
    `<h3 class="h4">${escText(ui.activitiesType)}</h3>\n                           <p class="mb-0">${escText(tour.activityType)}</p>`
  );

  out = out.replace(
    /<h3 class="h4">Activate Day<\/h3>\s*<p class="mb-0">Feb 6 - Feb 16<\/p>/,
    `<h3 class="h4">${escText(ui.activateDay)}</h3>\n                           <p class="mb-0">${escText(tour.schedule)}</p>`
  );

  out = out.replace(
    /<h3 class="h4">Traveler<\/h3>\s*<p class="mb-0">02<\/p>/,
    `<h3 class="h4">${escText(ui.traveler)}</h3>\n                           <p class="mb-0">${escText(tour.groupSize)}</p>`
  );

  out = out.replace(
    /<a href="#(?:tour-booking)?" class="btn btn-primary">\$150\/ Per Person <i class="icon-arrow-right"><\/i><\/a>/,
    `<a href="#tour-booking" class="btn btn-primary">${escText(tour.priceCta)} <i class="icon-arrow-right"></i></a>`
  );

  out = out.replace(
    /<h2>Overview<\/h2>\s*<p>Consectetur[\s\S]*?<\/p>\s*<p>Consectetur[\s\S]*?<\/p>/,
    `<h2>${escText(ui.overview)}</h2>\n                        <p>${escText(tour.contentPair[0])}</p>\n                        <p>${escText(tour.contentPair[1])}</p>`
  );

  out = out.replace(
    `data-whatsapp-title="Trip page — inquiry"`,
    `data-whatsapp-title="${escAttr(ui.navBookTrip)} — ${escAttr(tour.title)}"`
  );

  out = out.replaceAll('__SIDEBAR_TITLE__', escText(tour.title));
  out = out.replaceAll('__WHATSAPP_TITLE__', escAttr(tour.title));
  out = out.replaceAll('__ADULT_EUR__', tour.adultEur != null ? String(tour.adultEur) : '');
  out = out.replaceAll('__CHILD_EUR__', tour.childEur != null ? String(tour.childEur) : '');

  const experienceSlot =
    tour.richExtra && typeof tour.richExtra === 'object'
      ? buildRichExtraSlot(tour.richExtra, ui)
      : buildDefaultExperienceSlot(ui);
  out = out.replace('__EXPERIENCE_SLOT__', experienceSlot);

  out = applySharedLayoutI18n(out, ui);

  const origin = SITE_ORIGIN.replace(/\/$/, '');
  const pageTitlePlain = `${tour.title} | ${ui.titleSuffix}`;
  const descPlain = metaDescription(tour, ui);
  const galleryAbs = tour.gallery.map((src) => absoluteAssetUrl(origin, src));
  out = replaceOrInsertSeoPack(
    out,
    buildTourSeoPack({
      origin,
      canonicalUrl,
      locale: ui.lang,
      pageTitleHtml: pageTitlePlain,
      descriptionHtml: descPlain,
      tourTitlePlain: tour.title,
      galleryUrlsForJson: galleryAbs,
      adultEur: tour.adultEur,
      slug,
    })
  );

  out = injectLangSwitcher(out, locale, `trip-${slug}.html`);

  return out;
}

function redirectHtml(locale) {
  const ui = getTourPageUi(locale);
  const assetBase = locale === 'en' ? './' : '../';
  const linkPref = '';

  const mapEntries = TOUR_ORDER.map((s) => `         '${s}': 'trip-${s}.html'`).join(',\n');

  const defaultTrip = 'trip-dolphin-diving-snorkeling.html';
  const fallback = `./${defaultTrip}`;

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title>Tour redirect | hurghada snorkeling</title>
   <link rel="shortcut icon" href="${assetBase}assets/img/core-img/logo.png" type="image/png">
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&amp;family=Manrope:wght@200..800&amp;display=swap" rel="stylesheet">
   <noscript>
      <meta http-equiv="refresh" content="0;url=${fallback}">
   </noscript>
   <script>
      (function () {
         var q = new URLSearchParams(window.location.search || '');
         var t = (q.get('tour') || q.get('trip') || '').toLowerCase();
         var map = {
${mapEntries}
         };
         var target = map[t] || '${defaultTrip}';
         window.location.replace(target);
      })();
   </script>
</head>
<body class="helaly-premium">
   <p style="font-family:system-ui,sans-serif;padding:2rem;">${ui.redirecting}
      <a href="${defaultTrip}">${ui.redirectContinue}</a> ·
      <a href="${linkPref}index.html#popular-trips">${ui.redirectAllTrips}</a></p>
</body>
</html>
`;
}

const template = fs.readFileSync(templatePath, 'utf8');

for (const slug of TOUR_ORDER) {
  const fileRoot = path.join(srcDir, `trip-${slug}.html`);
  fs.writeFileSync(fileRoot, buildPage(template, slug, 'en'), 'utf8');
  console.log('Wrote', path.relative(root, fileRoot));
}

for (const locale of NON_EN_LOCALES) {
  const localeDir = path.join(srcDir, locale);
  fs.mkdirSync(localeDir, { recursive: true });
  for (const slug of TOUR_ORDER) {
    const file = path.join(localeDir, `trip-${slug}.html`);
    fs.writeFileSync(file, buildPage(template, slug, locale), 'utf8');
    console.log('Wrote', path.relative(root, file));
  }
  fs.writeFileSync(path.join(localeDir, 'tour-details.html'), redirectHtml(locale), 'utf8');
  console.log('Wrote', path.relative(root, path.join(localeDir, 'tour-details.html')));
}

fs.writeFileSync(path.join(srcDir, 'tour-details.html'), redirectHtml('en'), 'utf8');
console.log('Wrote src/tour-details.html (redirect)\nDone:', TOUR_ORDER.length * LOCALES.length, 'trip pages + redirects.');
