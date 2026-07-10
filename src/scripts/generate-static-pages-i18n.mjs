/**
 * Localized static pages under src/{locale}/ from English sources in src/.
 * Run after generate-tour-pages.mjs and generate-index-i18n.mjs (npm prebuild).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { NON_EN_LOCALES, SITE_ORIGIN } from '../site.config.mjs';
import {
  replaceOrInsertSeoPack,
  buildStaticWebPageSeoPack,
  buildFaqSeoPack,
} from '../i18n/seo-builders.mjs';
import { getFaqPairsForJsonLd } from '../i18n/faq-jsonld.mjs';
import { TOURS, TOUR_ORDER } from '../assets/js/tours-data.js';
import { TRANSLATIONS } from '../i18n/locales/tour-translations.mjs';
import { getTourPageUi } from '../i18n/tour-page-ui.mjs';
import { getStaticPageUi } from '../i18n/static-pages-ui.mjs';
import { injectStaticPageSeo, injectLangSwitcher, setHtmlLang } from '../i18n/html-head-i18n.mjs';
import { applyNavLabels } from '../i18n/nav-labels.mjs';
import { applySharedLayoutI18n } from '../i18n/shared-layout-i18n.mjs';
import { escHtmlText as escText, escHtmlAttrValue as escAttr } from '../i18n/html-esc.mjs';
import { getFaqPageContent } from '../i18n/faq-page-content.mjs';
import { buildFaqMainColumnHtml, FAQ_MAIN_MARKER_RE } from '../i18n/faq-page-html.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const srcDir = path.join(root, 'src');

const STATIC_FILES = [
  'contact.html',
  'faqs.html',
  'privacy-policy.html',
  '404.html',
  '405.html',
];

function staticPageAbsoluteUrl(locale, filename) {
  const o = SITE_ORIGIN.replace(/\/$/, '');
  if (locale === 'en') return `${o}/${filename}`;
  return `${o}/${locale}/${filename}`;
}

function injectStaticRichSeo(html, locale, filename) {
  const origin = SITE_ORIGIN.replace(/\/$/, '');
  const defaultImg = `${origin}/assets/img/home/home-photo-01-dolphins.jpg`;
  const titleM = html.match(/<title>([^<]*)<\/title>/);
  const descM = html.match(/<meta name="description" content="([^"]*)"/);
  const titleHtml = titleM ? titleM[1] : '';
  const descriptionHtml = descM ? descM[1] : '';
  const pageUrl = staticPageAbsoluteUrl(locale, filename);

  if (filename === 'faqs.html') {
    return replaceOrInsertSeoPack(
      html,
      buildFaqSeoPack({
        origin,
        pageUrl,
        locale,
        titleHtml,
        descriptionHtml,
        defaultImageUrl: defaultImg,
        faqPairs: getFaqPairsForJsonLd(locale),
      })
    );
  }

  return replaceOrInsertSeoPack(
    html,
    buildStaticWebPageSeoPack({
      origin,
      pageUrl,
      locale,
      titleHtml,
      descriptionHtml,
      defaultImageUrl: defaultImg,
    })
  );
}

function readEnglishSource(filename) {
  const p = path.join(srcDir, filename);
  let raw = fs.readFileSync(p, 'utf8');
  raw = raw.replace(/src="\.\/\.\/assets\//g, 'src="./assets/');
  return raw;
}

function stripSeoBlock(html) {
  return html.replace(/\n?<!-- site-i18n-seo -->[\s\S]*?<!-- \/site-i18n-seo -->\n?/g, '\n');
}

function rewriteAssetsToParent(html) {
  return html
    .replace(/\.\/assets\//g, '../assets/')
    .replace(/url\('\.\/assets\//g, "url('../assets/")
    .replace(/url\("\.\/assets\//g, 'url("../assets/');
}

function contactTripOptions(locale, s) {
  const lines = TOUR_ORDER.map((slug) => {
    const title =
      locale === 'en'
        ? TOURS[slug].title
        : TRANSLATIONS[locale]?.[slug]?.title ?? TOURS[slug].title;
    return `                                 <option value="trip-${slug}.html">${escText(title)}</option>`;
  });
  return [
    `                                 <option value="" selected disabled>${escText(s.tripSelectPlaceholder)}</option>`,
    ...lines,
  ].join('\n');
}

function applyContactPage(html, locale, s) {
  let h = html;
  h = h.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escAttr(s.contactMetaDesc)}">`
  );
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${escText(s.contactTitle)}</title>`);
  h = h.replace('<h1>Contact Us</h1>', `<h1>${escText(s.contactH1)}</h1>`);
  h = h.replace(/<li>Contact Us<\/li>/, `<li>${escText(s.contactBreadcrumb)}</li>`);
  h = h.replace('<div class="h4">Office Address</div>', `<div class="h4">${escText(s.officeAddressLabel)}</div>`);
  h = h.replace('<div class="h4">Call Us</div>', `<div class="h4">${escText(s.callUsLabel)}</div>`);
  h = h.replace('<div class="h4">Email Us Anytime</div>', `<div class="h4">${escText(s.emailUsLabel)}</div>`);
  h = h.replace('<h2>Get In Touch</h2>', `<h2>${escText(s.getInTouchH2)}</h2>`);
  h = h.replace(
    /<p class="mb-0">Get in touch for personalized assistance[\s\S]*?requirements\.<\/p>/,
    `<p class="mb-0">${escText(s.getInTouchP)}</p>`
  );
  h = h.replace(/placeholder="First Name\*"/, `placeholder="${escAttr(s.firstNamePh)}"`);
  h = h.replace(/placeholder="Last Name\*"/, `placeholder="${escAttr(s.lastNamePh)}"`);
  h = h.replace(/placeholder="Phone\*"/, `placeholder="${escAttr(s.phonePh)}"`);
  h = h.replace(/placeholder="Email\*"/, `placeholder="${escAttr(s.emailPh)}"`);
  h = h.replace(/placeholder="Number of adults \*"/, `placeholder="${escAttr(s.numAdultsPh)}"`);
  h = h.replace(/placeholder="Number of children"/, `placeholder="${escAttr(s.numChildrenPh)}"`);
  h = h.replace(/placeholder="Your Message \*"/, `placeholder="${escAttr(s.messagePh)}"`);
  h = h.replace(
    /data-whatsapp-title="Contact page"/,
    `data-whatsapp-title="${escAttr(s.contactWhatsappTitle)}"`
  );
  h = h.replace(
    /<select name="trip" id="contact-trip"[\s\S]*?<\/select>/,
    `<select name="trip" id="contact-trip" class="tourly-select2 bg-transparent" required
                                 aria-label="${escAttr(s.tripSelectAria)}">
${contactTripOptions(locale, s)}
                              </select>`
  );
  return h;
}

function applyFaqsPage(html, locale, s) {
  let h = html;
  h = h.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escAttr(s.faqsMetaDesc)}">`
  );
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${escText(s.faqsTitle)}</title>`);
  h = h.replace('<h1>FAQs</h1>', `<h1>${escText(s.faqsH1)}</h1>`);
  h = h.replace('<li>FAQs</li>', `<li>${escText(s.faqsBreadcrumb)}</li>`);
  h = h.replace(
    '<span class="sub-title">Need Any Help?</span>',
    `<span class="sub-title">${escText(s.faqNeedHelpSub)}</span>`
  );
  h = h.replace(
    '<h2 class="mb-4">Popular Inquiries</h2>',
    `<h2 class="mb-4">${escText(s.faqPopularInquiriesH2)}</h2>`
  );
  h = h.replace(
    /<p class="mb-0">If you need immediate assistance[\s\S]*?representative\.<\/p>/,
    `<p class="mb-0">${escText(s.faqSidebarP)}</p>`
  );
  h = h.replace('<h3 class="mb-4 h4">Have any Question</h3>', `<h3 class="mb-4 h4">${escText(s.faqHaveQuestionH3)}</h3>`);
  h = h.replace(/placeholder="Your Name"/, `placeholder="${escAttr(s.faqYourNamePh)}"`);
  h = h.replace(/placeholder="Write Message\.\."/, `placeholder="${escAttr(s.faqWriteMessagePh)}"`);
  h = h.replace(
    /<button type="submit" class="btn btn-primary rounded-3">Ask on WhatsApp <i/,
    `<button type="submit" class="btn btn-primary rounded-3">${escText(s.faqAskWhatsapp)} <i`
  );
  h = h.replace(
    /data-whatsapp-title="FAQs — question"/,
    `data-whatsapp-title="${escAttr(s.faqWhatsappTitle)}"`
  );

  const faqInner = buildFaqMainColumnHtml(getFaqPageContent(locale), {
    faqBookingH2: s.faqBookingH2,
    faqTourDetailsH2: s.faqTourDetailsH2,
    faqCancellationH2: s.faqCancellationH2,
  });
  h = h.replace(FAQ_MAIN_MARKER_RE, `<!-- I18N_FAQ_MAIN -->\n${faqInner}                     <!-- /I18N_FAQ_MAIN -->`);
  return h;
}

function buildPrivacyColumn(s) {
  const blocks = s.privacyBlocks
    .map(
      (b) => `                        <div>
                            <h2>${escText(b.h2)}</h2>
${b.ps.map((p) => `                            <p>${escText(p)}</p>`).join('\n')}
                        </div>`
    )
    .join('\n\n');
  return `${blocks}

                        <p class="mb-0">${escText(s.privacyLastUpdated)}</p>`;
}

function applyPrivacyPage(html, s) {
  let h = html;
  h = h.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escAttr(s.privacyMetaDesc)}">`
  );
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${escText(s.privacyTitle)}</title>`);
  h = h.replace('<h1>Privacy Policy</h1>', `<h1>${escText(s.privacyH1)}</h1>`);
  h = h.replace(/<li>Privacy Policy<\/li>/, `<li>${escText(s.privacyBreadcrumb)}</li>`);
  h = h.replace(
    /<div class="d-flex flex-column gap-5">[\s\S]*?<p class="mb-0">Last updated:[\s\S]*?<\/p>/,
    `<div class="d-flex flex-column gap-5">\n\n${buildPrivacyColumn(s)}`
  );
  return h;
}

function apply404(html, s) {
  let h = html;
  h = h.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escAttr(s.err404MetaDesc)}">`
  );
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${escText(s.err404Title)}</title>`);
  h = h.replace('<h1>Error</h1>', `<h1>${escText(s.err404H1)}</h1>`);
  h = h.replace(/<li>Error<\/li>/, `<li>${escText(s.err404Crumb)}</li>`);
  h = h.replace(
    /<p class="mb-5 px-md-5">[\s\S]*?porblem<\/p>/,
    `<p class="mb-5 px-md-5">${escText(s.err404P)}</p>`
  );
  h = h.replace(
    /<a href="index\.html" class="btn btn-primary">Back To Home <i class="icon-arrow-right"><\/i><\/a>/,
    `<a href="index.html" class="btn btn-primary">${escText(s.err404BackHome)} <i class="icon-arrow-right"></i></a>`
  );
  return h;
}

function apply405(html, s) {
  let h = html;
  h = h.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escAttr(s.err405MetaDesc)}">`
  );
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${escText(s.err405Title)}</title>`);
  h = h.replace('<h1>Error</h1>', `<h1>${escText(s.err405H1)}</h1>`);
  h = h.replace(/<li>Error<\/li>/, `<li>${escText(s.err405Crumb)}</li>`);
  h = h.replace(
    /<p class="mb-5 px-md-5">[\s\S]*?porblem<\/p>/,
    `<p class="mb-5 px-md-5">${escText(s.err405P)}</p>`
  );
  h = h.replace(
    /<a href="index\.html" class="btn btn-primary">Back To Home <i class="icon-arrow-right"><\/i><\/a>/,
    `<a href="index.html" class="btn btn-primary">${escText(s.err405BackHome)} <i class="icon-arrow-right"></i></a>`
  );
  return h;
}

function localizeFile(filename, locale) {
  const ui = getTourPageUi(locale);
  const s = getStaticPageUi(locale);
  let html = readEnglishSource(filename);
  html = stripSeoBlock(html);
  html = injectLangSwitcher(html, locale, filename);
  html = injectStaticPageSeo(html, locale, filename);
  html = setHtmlLang(html, locale);
  html = rewriteAssetsToParent(html);
  html = applyNavLabels(html, ui);
  html = applySharedLayoutI18n(html, ui);

  if (filename === 'contact.html') html = applyContactPage(html, locale, s);
  else if (filename === 'faqs.html') html = applyFaqsPage(html, locale, s);
  else if (filename === 'privacy-policy.html') html = applyPrivacyPage(html, s);
  else if (filename === '404.html') html = apply404(html, s);
  else if (filename === '405.html') html = apply405(html, s);

  html = injectStaticRichSeo(html, locale, filename);

  return html;
}

function refreshEnglishStaticPages() {
  const ui = getTourPageUi('en');
  for (const file of STATIC_FILES) {
    const full = path.join(srcDir, file);
    let html = fs.readFileSync(full, 'utf8');
    html = html.replace(/src="\.\/\.\/assets\//g, 'src="./assets/');
    html = injectStaticPageSeo(html, 'en', file);
    html = applyNavLabels(html, ui);
    html = applySharedLayoutI18n(html, ui);
    html = injectLangSwitcher(html, 'en', file);
    html = injectStaticRichSeo(html, 'en', file);
    fs.writeFileSync(full, html, 'utf8');
    console.log('EN static + SEO:', path.relative(root, full));
  }
}

function injectEnglishFaqSource() {
  const s = getStaticPageUi('en');
  const faqInner = buildFaqMainColumnHtml(getFaqPageContent('en'), {
    faqBookingH2: s.faqBookingH2,
    faqTourDetailsH2: s.faqTourDetailsH2,
    faqCancellationH2: s.faqCancellationH2,
  });
  const faqsPath = path.join(srcDir, 'faqs.html');
  let faqHtml = fs.readFileSync(faqsPath, 'utf8');
  faqHtml = faqHtml.replace(
    FAQ_MAIN_MARKER_RE,
    `<!-- I18N_FAQ_MAIN -->\n${faqInner}                     <!-- /I18N_FAQ_MAIN -->`
  );
  fs.writeFileSync(faqsPath, faqHtml, 'utf8');
  console.log('Injected EN FAQ block:', path.relative(root, faqsPath));
}

function main() {
  injectEnglishFaqSource();
  refreshEnglishStaticPages();
  for (const lc of NON_EN_LOCALES) {
    const outDir = path.join(srcDir, lc);
    fs.mkdirSync(outDir, { recursive: true });
    for (const file of STATIC_FILES) {
      const out = localizeFile(file, lc);
      const dest = path.join(outDir, file);
      fs.writeFileSync(dest, out, 'utf8');
      console.log('Wrote', path.relative(root, dest));
    }
  }
}

main();
