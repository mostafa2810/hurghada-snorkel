/**
 * Open Graph, Twitter Card, and JSON-LD blocks for static HTML (build-time injection).
 */
import { escHtmlAttrValue as escAttr } from './html-esc.mjs';

export const ORG_NAME = 'hurghada snorkeling';

export const SOCIAL_SAME_AS = [
  'https://www.facebook.com/maxtourhurghada',
  'https://www.instagram.com/hurghada_snorkel?utm_source=qr&igsh=M29ycDc1dDZzbWNm',
  'https://www.tiktok.com/@hurghada.snorkel',
];

const OG_LOCALE = {
  en: 'en_US',
  de: 'de_DE',
  ro: 'ro_RO',
  pl: 'pl_PL',
  ru: 'ru_RU',
  es: 'es_ES',
};

export function ogLocaleTag(locale) {
  return OG_LOCALE[locale] || OG_LOCALE.en;
}

export function decodeHtmlAttrForJson(s) {
  if (!s) return '';
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

export function escapeJsonLd(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/** Turn ./assets/x or ../assets/x into absolute URL on the deployed origin. */
export function absoluteAssetUrl(origin, relPath) {
  const noQ = String(relPath).split('?')[0];
  const trimmed = noQ.replace(/^\.\//, '').replace(/^\.\.\//, '');
  return `${origin}/${trimmed}`;
}

const SEO_PACK_START = '<!-- tourly-seo-pack -->';
const SEO_PACK_END = '<!-- /tourly-seo-pack -->';

export function replaceOrInsertSeoPack(html, inner) {
  const pack = `${SEO_PACK_START}\n${inner}\n${SEO_PACK_END}`;
  const re = new RegExp(
    `\\n?${SEO_PACK_START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${SEO_PACK_END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n?`,
    'g'
  );
  if (re.test(html)) return html.replace(re, `\n${pack}\n`);
  return html.replace(/<\/head>/i, `\n${pack}\n</head>`);
}

function metaOgTwitter({
  ogType,
  ogUrl,
  ogTitle,
  ogDescription,
  ogImage,
  ogLocale,
  twitterTitle,
  twitterDescription,
  twitterImage,
}) {
  const lines = [
    `<meta property="og:type" content="${escAttr(ogType)}">`,
    `<meta property="og:url" content="${escAttr(ogUrl)}">`,
    `<meta property="og:title" content="${escAttr(ogTitle)}">`,
    `<meta property="og:description" content="${escAttr(ogDescription)}">`,
    `<meta property="og:image" content="${escAttr(ogImage)}">`,
    `<meta property="og:locale" content="${escAttr(ogLocale)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escAttr(twitterTitle)}">`,
    `<meta name="twitter:description" content="${escAttr(twitterDescription)}">`,
    `<meta name="twitter:image" content="${escAttr(twitterImage)}">`,
  ];
  return lines.join('\n');
}

function jsonLdScript(objOrGraph) {
  const payload = objOrGraph['@context'] ? objOrGraph : { '@context': 'https://schema.org', '@graph': objOrGraph };
  return `<script type="application/ld+json">${escapeJsonLd(payload)}</script>`;
}

export function buildHomeSeoPack({
  origin,
  pageUrl,
  locale,
  titleHtml,
  descriptionHtml,
  defaultImageUrl,
}) {
  const title = decodeHtmlAttrForJson(titleHtml);
  const description = decodeHtmlAttrForJson(descriptionHtml);
  const orgId = `${origin}/#organization`;
  const webId = `${origin}/#website`;
  const pageId = `${pageUrl}#webpage`;

  const graph = [
    {
      '@type': 'TravelAgency',
      '@id': orgId,
      name: ORG_NAME,
      url: origin,
      logo: `${origin}/assets/img/core-img/logo.png`,
      sameAs: SOCIAL_SAME_AS,
    },
    {
      '@type': 'WebSite',
      '@id': webId,
      url: `${origin}/`,
      name: ORG_NAME,
      publisher: { '@id': orgId },
      inLanguage: locale,
    },
    {
      '@type': 'WebPage',
      '@id': pageId,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': webId },
      inLanguage: locale,
    },
  ];

  const inner = [
    metaOgTwitter({
      ogType: 'website',
      ogUrl: pageUrl,
      ogTitle: title,
      ogDescription: description,
      ogImage: defaultImageUrl,
      ogLocale: ogLocaleTag(locale),
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: defaultImageUrl,
    }),
    jsonLdScript(graph),
  ].join('\n');

  return inner;
}

export function buildTourSeoPack({
  origin,
  canonicalUrl,
  locale,
  pageTitleHtml,
  descriptionHtml,
  tourTitlePlain,
  galleryUrlsForJson,
  adultEur,
  slug,
}) {
  const title = decodeHtmlAttrForJson(pageTitleHtml);
  const description = decodeHtmlAttrForJson(descriptionHtml);
  const orgId = `${origin}/#organization`;
  const webId = `${origin}/#website`;
  const pageId = `${canonicalUrl}#webpage`;
  const productId = `${canonicalUrl}#product`;

  const images = galleryUrlsForJson.filter(Boolean);

  const graph = [
    {
      '@type': 'TravelAgency',
      '@id': orgId,
      name: ORG_NAME,
      url: origin,
      logo: `${origin}/assets/img/core-img/logo.png`,
      sameAs: SOCIAL_SAME_AS,
    },
    {
      '@type': 'WebSite',
      '@id': webId,
      url: `${origin}/`,
      name: ORG_NAME,
      publisher: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': pageId,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { '@id': webId },
      inLanguage: locale,
    },
    {
      '@type': 'Product',
      '@id': productId,
      name: tourTitlePlain,
      description,
      image: images.length ? images : [`${origin}/assets/img/home/home-photo-01-dolphins.jpg`],
      brand: { '@type': 'Brand', name: ORG_NAME },
      mainEntityOfPage: { '@id': pageId },
      sku: `trip-${slug}`,
      ...(adultEur != null && Number.isFinite(Number(adultEur))
        ? {
            offers: {
              '@type': 'Offer',
              url: canonicalUrl,
              priceCurrency: 'EUR',
              price: String(adultEur),
              availability: 'https://schema.org/InStock',
            },
          }
        : {}),
    },
  ];

  const ogImage = images[0] || `${origin}/assets/img/home/home-photo-01-dolphins.jpg`;

  const inner = [
    metaOgTwitter({
      ogType: 'website',
      ogUrl: canonicalUrl,
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogLocale: ogLocaleTag(locale),
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: ogImage,
    }),
    jsonLdScript(graph),
  ].join('\n');

  return inner;
}

export function buildStaticWebPageSeoPack({
  origin,
  pageUrl,
  locale,
  titleHtml,
  descriptionHtml,
  defaultImageUrl,
}) {
  const title = decodeHtmlAttrForJson(titleHtml);
  const description = decodeHtmlAttrForJson(descriptionHtml);
  const orgId = `${origin}/#organization`;
  const webId = `${origin}/#website`;
  const pageId = `${pageUrl}#webpage`;

  const graph = [
    {
      '@type': 'TravelAgency',
      '@id': orgId,
      name: ORG_NAME,
      url: origin,
      logo: `${origin}/assets/img/core-img/logo.png`,
      sameAs: SOCIAL_SAME_AS,
    },
    {
      '@type': 'WebSite',
      '@id': webId,
      url: `${origin}/`,
      name: ORG_NAME,
      publisher: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': pageId,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': webId },
      inLanguage: locale,
    },
  ];

  const inner = [
    metaOgTwitter({
      ogType: 'website',
      ogUrl: pageUrl,
      ogTitle: title,
      ogDescription: description,
      ogImage: defaultImageUrl,
      ogLocale: ogLocaleTag(locale),
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: defaultImageUrl,
    }),
    jsonLdScript(graph),
  ].join('\n');

  return inner;
}

export function buildFaqSeoPack({
  origin,
  pageUrl,
  locale,
  titleHtml,
  descriptionHtml,
  defaultImageUrl,
  faqPairs,
}) {
  const title = decodeHtmlAttrForJson(titleHtml);
  const description = decodeHtmlAttrForJson(descriptionHtml);

  const mainEntity = faqPairs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: a,
    },
  }));

  const faqJson = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity,
  };

  const inner = [
    metaOgTwitter({
      ogType: 'website',
      ogUrl: pageUrl,
      ogTitle: title,
      ogDescription: description,
      ogImage: defaultImageUrl,
      ogLocale: ogLocaleTag(locale),
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: defaultImageUrl,
    }),
    `<script type="application/ld+json">${escapeJsonLd(faqJson)}</script>`,
  ].join('\n');

  return inner;
}
