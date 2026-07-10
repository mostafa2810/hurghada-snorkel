/**
 * Escape plain text for HTML text nodes / attributes.
 * Normalizes mistaken pre-encoded entities first so &amp; is not doubled (e.g. &amp;amp;).
 */
export function normalizePlainTextForHtml(s) {
  let t = String(s);
  let prev;
  do {
    prev = t;
    t = t.replace(/&amp;/g, '&');
  } while (t !== prev);
  return t.replace(/&apos;/g, "'").replace(/&#0*39;/g, "'");
}

export function escHtmlText(s) {
  const t = normalizePlainTextForHtml(s);
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function escHtmlAttrValue(s) {
  return escHtmlText(s).replace(/"/g, '&quot;');
}
