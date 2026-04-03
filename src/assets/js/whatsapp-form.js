/**
 * Opens WhatsApp with a pre-filled message built from form fields.
 * Opt-in: add data-whatsapp to any <form> (excludes search UI elsewhere).
 */
const WHATSAPP_E164 = '201000539192';

function labelFor(el) {
  if (el.name) return el.name.replace(/_/g, ' ').replace(/-/g, ' ');
  if (el.labels && el.labels.length) {
    const t = el.labels[0].textContent.trim();
    if (t) return t;
  }
  const g = el.closest('.form-group');
  const gl = g?.querySelector('label');
  if (gl && gl.textContent.trim()) return gl.textContent.trim();
  const ph = (el.getAttribute('placeholder') || '').replace(/\*/g, '').trim();
  return ph || 'Field';
}

function valueForSelect(sel) {
  const opt = sel.selectedOptions[0];
  return opt ? (opt.textContent || opt.value).trim() : sel.value;
}

function serializeForm(form) {
  const title = (form.getAttribute('data-whatsapp-title') || 'hurghada snorkeling').trim();
  const lines = [];
  if (form.hasAttribute('data-whatsapp-page')) {
    lines.push(`Page: ${document.title}`);
  }
  lines.push(`*${title}*`);
  form.querySelectorAll('input, select, textarea').forEach((el) => {
    if (el.disabled || el.type === 'hidden') return;
    if (el.type === 'submit' || el.type === 'button') return;
    if (el.type === 'checkbox') {
      if (el.checked) lines.push(`${labelFor(el)}: ${el.value || 'yes'}`);
      return;
    }
    if (el.type === 'radio') {
      if (el.checked) lines.push(`${labelFor(el)}: ${el.value || 'yes'}`);
      return;
    }
    if (el.tagName === 'SELECT') {
      const v = valueForSelect(el);
      if (v) lines.push(`${labelFor(el)}: ${v}`);
      return;
    }
    const v = (el.value || '').trim();
    if (v) lines.push(`${labelFor(el)}: ${v}`);
  });
  return lines.join('\n');
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = serializeForm(form);
      const url = `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });
});
