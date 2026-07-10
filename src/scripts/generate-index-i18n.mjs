/**
 * Localized home pages: writes src/index.html (EN) and src/{locale}/index.html.
 * Run after generate-tour-pages.mjs (npm prebuild).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { NON_EN_LOCALES, SITE_ORIGIN } from '../site.config.mjs';
import { replaceOrInsertSeoPack, buildHomeSeoPack } from '../i18n/seo-builders.mjs';
import {
  injectHomeSeo,
  injectLangSwitcher,
  setHtmlLang,
} from '../i18n/html-head-i18n.mjs';
import { buildHomeReplacements, LOCAL_HOME, EN_HOME } from '../i18n/home-replacements.mjs';
import { escHtmlText as esc } from '../i18n/html-esc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const srcDir = path.join(root, 'src');
const indexPath = path.join(srcDir, 'index.html');

function patchMultilineHome(html, loc) {
  let h = html;
  h = h.replace(
    /(<h3 class="ff-montez motion-title text-white"[^>]*>)[\s\S]*?(<\/h3>)/,
    `$1${esc(loc.heroKicker)}$2`
  );
  h = h.replace(
    /(<p class="text-white fadeInUp" data-delay="0\.7">)[\s\S]*?(<\/p>)/,
    `$1${esc(loc.heroP)}$2`
  );
  h = h.replace(
    /<p class="mb-0">We're company[\s\S]*?unforgettable trips\.<\/p>/,
    `<p class="mb-0">${esc(loc.aboutP)}</p>`
  );
  h = h.replace(
    /<p class="mb-0">Trips shaped around you[\s\S]*?safety first\.<\/p>/,
    `<p class="mb-0">${esc(loc.tailorP)}</p>`
  );
  h = h.replace(
    /<p class="mb-0">Years of experience on the Red Sea:[\s\S]*?smooth day out\.<\/p>/,
    `<p class="mb-0">${esc(loc.localP)}</p>`
  );
  h = h.replace(
    /<p class="mb-0">Dolphin House, Paradise Island[\s\S]*?local guides\.<\/p>/,
    `<p class="mb-0">${esc(loc.featP)}</p>`
  );
  h = h.replace(
    /<p class="text">We run daily boats[\s\S]*?enjoy the sea\.<\/p>/,
    `<p class="text">${esc(loc.featTxt)}</p>`
  );
  h = h.replace(
    /<li><i class="ti ti-rosette-discount-check"><\/i> Life jackets &amp; safety gear on\s+board<\/li>/,
    `<li><i class="ti ti-rosette-discount-check"></i> ${esc(loc.featLi1)}</li>`
  );
  h = h.replace(
    /<li><i class="ti ti-rosette-discount-check"><\/i> Regular equipment checks<\/li>/,
    `<li><i class="ti ti-rosette-discount-check"></i> ${esc(loc.featLi2)}</li>`
  );
  h = h.replace(
    /<li><i class="ti ti-rosette-discount-check"><\/i> Experienced captain &amp; guides<\/li>/,
    `<li><i class="ti ti-rosette-discount-check"></i> ${esc(loc.featLi3)}</li>`
  );
  h = h.replace(
    /<li><i class="ti ti-rosette-discount-check"><\/i> Straightforward booking &amp; pricing\s*<\/li>/,
    `<li><i class="ti ti-rosette-discount-check"></i> ${esc(loc.featLi4)}</li>`
  );
  h = h.replace(
    /<p class="mb-5">From parasailing[\s\S]*?real sea conditions\.[\s\n ]*<\/p>/,
    `<p class="mb-5">${esc(loc.whyP)}</p>`
  );
  h = h.replace(
    /<p class="text-white mb-5">Tell us your dates[\s\S]*?instant answers\.<\/p>/,
    `<p class="text-white mb-5">${esc(loc.ctP)}</p>`
  );
  h = h.replace(
    /(<div class="text-white h4"><i class="ti ti-cookie"><\/i> )Cookie Alert(<\/div>)/,
    `$1${esc(loc.cookieH)}$2`
  );
  h = h.replace(
    /(<p class="mb-4 text-white">)[\s\S]*?Cookies Policy\.<\/a>\s*<\/p>/,
    `$1${esc(loc.cookieP)} <a href="privacy-policy.html">${esc(loc.cookiePolicy)}</a></p>`
  );
  h = h.replace(
    /(<div class="faq-content pb-lg-0 pb-2">[\s\S]*?<p class="text wow fadeInUp" data-wow-delay="\.3s">)[\s\S]*?(<\/p>)/,
    `$1\n                                 ${esc(loc.faqIntro)}\n                              $2`
  );
  h = h.replace(
    /<p>\s*We follow international diving safety standards and use modern,\s*well-maintained equipment for every dive\.\s*<\/p>/g,
    `<p>\n                                             ${esc(loc.faqAns)}\n                                          </p>`
  );
  h = h.replace(
    /<h2 class="text-white gt_title_anim wow fadeInUp" data-wow-delay="\.35s">\s*frequently ask\s+questions\s*<\/h2>/,
    `<h2 class="text-white gt_title_anim wow fadeInUp" data-wow-delay=".35s">${esc(`${loc.faqH2a} ${loc.faqH2b}`)}</h2>`
  );

  const q = `\u201c${loc.testimonialText}\u201d`;
  h = h.replace(/<p class="testimonial-text">[\s\S]*?<\/p>/g, `<p class="testimonial-text">${esc(q)}</p>`);

  return h;
}

function fixViewDetailLinks(html, loc) {
  return html.replace(
    /View Details <i(\n\s+)class="icon-arrow-right"><\/i><\/a>/g,
    `${loc.viewDet} <i$1class="icon-arrow-right"></i></a>`
  );
}

function applyReplacementPairs(html, pairs) {
  let out = html;
  for (const [from, to] of pairs) {
    if (!from || from === to) continue;
    out = out.split(from).join(to);
  }
  return out;
}

/** Locale home lives under src/{locale}/; keep sibling links to localized static pages in the same folder. */
function rewriteLinksForNestedHome(html) {
  return html.replace(/\.\/assets\//g, '../assets/');
}

function homeCopy(locale) {
  if (locale === 'en') return EN_HOME;
  const loc = LOCAL_HOME[locale];
  if (!loc) throw new Error(`Missing LOCAL_HOME.${locale}`);
  return loc;
}

function injectHomeRichSeo(html, locale) {
  const loc = homeCopy(locale);
  const origin = SITE_ORIGIN.replace(/\/$/, '');
  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const pageUrl = canonMatch
    ? canonMatch[1]
    : locale === 'en'
      ? `${origin}/`
      : `${origin}/${locale}/`;
  const titleM = html.match(/<title>([^<]*)<\/title>/);
  const descM = html.match(/<meta name="description" content="([^"]*)"/);
  const titleHtml = titleM ? titleM[1] : loc.documentTitle;
  const descriptionHtml = descM ? descM[1] : loc.metaDescription;
  const defaultImg = `${origin}/assets/img/home/home-photo-01-dolphins.jpg`;
  return replaceOrInsertSeoPack(
    html,
    buildHomeSeoPack({
      origin,
      pageUrl,
      locale,
      titleHtml,
      descriptionHtml,
      defaultImageUrl: defaultImg,
    })
  );
}

function buildPage(locale, template) {
  let html = template;
  html = injectLangSwitcher(html, locale);
  html = injectHomeSeo(html, locale);
  html = setHtmlLang(html, locale);

  html = patchMultilineHome(html, homeCopy(locale));

  if (locale !== 'en') {
    const loc = LOCAL_HOME[locale];
    html = applyReplacementPairs(html, buildHomeReplacements(locale));
    html = fixViewDetailLinks(html, loc);
    html = rewriteLinksForNestedHome(html);
  }

  html = injectHomeRichSeo(html, locale);

  return html;
}

function readTemplate() {
  let raw = fs.readFileSync(indexPath, 'utf8');
  raw = raw.replace(/src="\.\/\.\/assets\//g, 'src="./assets/');
  return raw;
}

function main() {
  const template = readTemplate();
  fs.writeFileSync(indexPath, buildPage('en', template), 'utf8');
  console.log('Wrote src/index.html (en)');

  for (const lc of NON_EN_LOCALES) {
    const dir = path.join(srcDir, lc);
    fs.mkdirSync(dir, { recursive: true });
    const out = path.join(dir, 'index.html');
    fs.writeFileSync(out, buildPage(lc, template), 'utf8');
    console.log(`Wrote src/${lc}/index.html`);
  }
}

main();
