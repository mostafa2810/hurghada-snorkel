/**
 * Flatten FAQ page content into FAQPage mainEntity entries (schema.org Question).
 */
import { getFaqPageContent } from './faq-page-content.mjs';

function answerFromItem(item) {
  const parts = [];
  if (item.bullets?.length) parts.push(item.bullets.join(' '));
  if (item.p) parts.push(item.p);
  if (item.note) parts.push(item.note);
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * @param {string} locale
 * @returns {Array<{ q: string, a: string }>}
 */
export function getFaqPairsForJsonLd(locale) {
  const data = getFaqPageContent(locale);
  const sections = [data.booking, data.trip, data.policies];
  const out = [];
  for (const sec of sections) {
    for (const item of sec) {
      const a = answerFromItem(item);
      if (item.q && a) out.push({ q: item.q, a });
    }
  }
  return out;
}
