import { getTourBySlug, parseTourSlugFromSearch } from './tours-data.js';

function formatEur(n) {
  if (n == null || Number.isNaN(Number(n))) return '—';
  return `€${Number(n).toFixed(0)}.00`;
}

function heroMetaPFor(tour) {
  const el = document.querySelector('.tour-details-header .mb-0.d-flex');
  if (!el) return;
  const pin = el.querySelector('.ti-map-pin');
  const pinSpan = pin ? pin.closest('span') : null;
  if (pinSpan) {
    pinSpan.innerHTML = `<i class="ti ti-map-pin text-primary"></i> ${tour.locationLine}`;
  }
  const firstSpan = el.querySelector('span:first-child');
  if (firstSpan && firstSpan !== pinSpan) {
    firstSpan.textContent = tour.reviewLabel;
  }
}

function setBookingSummary(tour) {
  const lis = document.querySelectorAll('.tour-booking-summary li');
  if (lis.length < 3) return;
  const adult = tour.adultEur != null ? formatEur(tour.adultEur) : 'On request';
  const child =
    tour.childEur != null ? formatEur(tour.childEur) : tour.adultEur != null ? '—' : 'On request';
  let total = '—';
  if (tour.adultEur != null && tour.childEur != null) {
    total = formatEur(tour.adultEur + tour.childEur);
  } else if (tour.adultEur != null && tour.childEur == null) {
    total = formatEur(tour.adultEur);
  }
  lis[0].querySelector('span:last-child').textContent = adult;
  lis[1].querySelector('span:last-child').textContent = child;
  lis[2].querySelector('span:last-child').textContent = total;
}

function setWhatsappTitles(title) {
  document.querySelectorAll('.sidebar-widget form[data-whatsapp]').forEach((form) => {
    form.setAttribute('data-whatsapp-title', `Book — ${title}`);
  });
  document.querySelectorAll('.comment-form form[data-whatsapp]').forEach((form) => {
    form.setAttribute('data-whatsapp-title', `Trip inquiry — ${title}`);
  });
}

export function applyTourDetailsPage() {
  if (document.body?.dataset?.staticTour) return;

  const swiperEl = document.getElementById('destinationDetailsSwiper');
  if (!swiperEl) return;

  const slug = parseTourSlugFromSearch();
  const tour = getTourBySlug(slug);

  document.title = `${tour.title} | hurghada snorkeling`;

  const bcH1 = document.querySelector('.breadcrumb-section .breadcrumb-content h1');
  if (bcH1) bcH1.textContent = tour.title;
  const bcLast = document.querySelector('.breadcrumb-section .breadcrumb-content ul li:last-child');
  if (bcLast) bcLast.textContent = tour.title;

  const breadcrumbBg = document.querySelector('.breadcrumb-section.jarallax, .breadcrumb-section.bg-img');
  if (breadcrumbBg && tour.gallery[0]) {
    breadcrumbBg.style.backgroundImage = `url('${tour.gallery[0]}')`;
  }

  const slides = swiperEl.querySelectorAll('.swiper-slide img');
  tour.gallery.forEach((src, i) => {
    if (slides[i]) {
      slides[i].src = src;
      slides[i].alt = tour.title;
    }
  });

  const headH2 = document.querySelector('.tour-details-header h2');
  if (headH2) headH2.textContent = tour.title;
  heroMetaPFor(tour);

  const metas = document.querySelectorAll('.tour-details-meta .tour-single-meta');
  const values = [tour.locationLine, tour.activityType, tour.schedule, tour.groupSize];
  metas.forEach((block, i) => {
    const p = block.querySelector('p.mb-0');
    if (p && values[i] != null) p.textContent = values[i];
  });

  const cta = document.querySelector('.tour-details-meta a.btn-primary');
  if (cta) {
    cta.innerHTML = `${tour.priceCta} <i class="icon-arrow-right"></i>`;
    cta.href = 'contact.html';
  }

  const content = document.querySelector('.tour-details-content');
  if (content) {
    const ps = content.querySelectorAll(':scope > p');
    if (ps[0]) ps[0].textContent = tour.contentPair[0];
    if (ps[1]) ps[1].textContent = tour.contentPair[1];
    const inlineRow = content.querySelector('.row.g-4');
    if (inlineRow) {
      const imgs = inlineRow.querySelectorAll('img');
      if (imgs[0]) {
        imgs[0].src = tour.inlineImages[0];
        imgs[0].alt = tour.title;
      }
      if (imgs[1]) {
        imgs[1].src = tour.inlineImages[1];
        imgs[1].alt = tour.title;
      }
    }
  }

  setBookingSummary(tour);
  setWhatsappTitles(tour.title);
}
