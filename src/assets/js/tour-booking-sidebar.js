/**
 * Sidebar "Tour Booking" widget: per-person rates from data-adult-eur / data-child-eur,
 * live estimated total from adults + children counts.
 */

function formatEur(n) {
  if (n == null || Number.isNaN(Number(n))) return '—';
  return `€${Number(n).toFixed(0)}`;
}

function parseEurDataset(val) {
  const s = String(val ?? '').trim();
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function recalcSidebarBookingForm(form) {
  if (!form?.matches?.('form.tour-sidebar-booking-form')) return;

  const adultEur = parseEurDataset(form.dataset.adultEur);
  const childEur = parseEurDataset(form.dataset.childEur);

  const adultEl = form.querySelector('[data-booking-summary-adult]');
  const childEl = form.querySelector('[data-booking-summary-child]');
  const totalEl = form.querySelector('[data-booking-summary-total]');
  const hiddenTotal = form.querySelector('[data-booking-total-hidden]');
  if (!adultEl || !childEl || !totalEl || !hiddenTotal) return;

  const adultLine = adultEur != null ? formatEur(adultEur) : 'On request';
  let childLine = 'On request';
  if (adultEur == null && childEur == null) {
    childLine = 'On request';
  } else if (childEur != null) {
    childLine = formatEur(childEur);
  } else {
    childLine = `${formatEur(adultEur)} (same as adult)`;
  }
  adultEl.textContent = adultLine;
  childEl.textContent = childLine;

  const adultsInput = form.querySelector('[name="number_of_adults"]');
  const childrenInput = form.querySelector('[name="number_of_children"]');
  const a = Math.max(0, parseInt(adultsInput?.value, 10) || 0);
  const c = Math.max(0, parseInt(childrenInput?.value, 10) || 0);

  let totalText = 'On request';
  if (adultEur != null) {
    const perChild = childEur != null ? childEur : adultEur;
    totalText = formatEur(a * adultEur + c * perChild);
  }
  totalEl.textContent = totalText;
  hiddenTotal.value = totalText;
}

function bindForm(form) {
  form.addEventListener('input', (e) => {
    if (e.target?.matches?.('[name="number_of_adults"], [name="number_of_children"]')) {
      recalcSidebarBookingForm(form);
    }
  });
  form.addEventListener('change', (e) => {
    if (e.target?.matches?.('[name="number_of_adults"], [name="number_of_children"]')) {
      recalcSidebarBookingForm(form);
    }
  });
  recalcSidebarBookingForm(form);
}

function boot() {
  document.querySelectorAll('form.tour-sidebar-booking-form').forEach(bindForm);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
