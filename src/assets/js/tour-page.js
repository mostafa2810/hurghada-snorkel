import { getTourBySlug, parseTourSlugFromSearch } from './tours-data.js';
import { recalcSidebarBookingForm } from './tour-booking-sidebar.js';

function webpFromRaster(url) {
  return url.replace(/\.(png|jpe?g)$/i, '.webp');
}

function backgroundImageSetFromUrl(originalUrl) {
  if (!originalUrl || !/\.(png|jpe?g)$/i.test(originalUrl)) {
    return originalUrl ? `url('${originalUrl}')` : '';
  }
  const webp = webpFromRaster(originalUrl);
  const mime = /\.jpe?g$/i.test(originalUrl) ? 'image/jpeg' : 'image/png';
  return `image-set(url('${webp}') type('image/webp'), url('${originalUrl}') type('${mime}'))`;
}

function setRasterPictureSources(img, rasterUrl) {
  if (!img || !rasterUrl) return;
  const webp = webpFromRaster(rasterUrl);
  const picture = img.closest('picture');
  if (picture) {
    let source = picture.querySelector('source[type="image/webp"]');
    if (!source) {
      source = document.createElement('source');
      source.type = 'image/webp';
      picture.insertBefore(source, img);
    }
    source.srcset = webp;
  }
  img.src = rasterUrl;
}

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
  const form = document.querySelector('form.tour-sidebar-booking-form');
  if (form) {
    form.dataset.adultEur = tour.adultEur != null ? String(tour.adultEur) : '';
    form.dataset.childEur = tour.childEur != null ? String(tour.childEur) : '';
    recalcSidebarBookingForm(form);
    return;
  }
  const adultEl = document.querySelector('[data-booking-summary-adult]');
  const childEl = document.querySelector('[data-booking-summary-child]');
  const totalEl = document.querySelector('[data-booking-summary-total]');
  if (!adultEl || !childEl || !totalEl) return;
  const adult = tour.adultEur != null ? formatEur(tour.adultEur) : 'On request';
  const child =
    tour.childEur != null ? formatEur(tour.childEur) : tour.adultEur != null ? '—' : 'On request';
  let total = '—';
  if (tour.adultEur != null && tour.childEur != null) {
    total = formatEur(tour.adultEur + tour.childEur);
  } else if (tour.adultEur != null && tour.childEur == null) {
    total = formatEur(tour.adultEur);
  }
  adultEl.textContent = adult;
  childEl.textContent = child;
  totalEl.textContent = total;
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
    breadcrumbBg.style.backgroundImage = backgroundImageSetFromUrl(tour.gallery[0]);
  }

  const slides = swiperEl.querySelectorAll('.swiper-slide img');
  tour.gallery.forEach((src, i) => {
    if (slides[i]) {
      setRasterPictureSources(slides[i], src);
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
        setRasterPictureSources(imgs[0], tour.inlineImages[0]);
        imgs[0].alt = tour.title;
      }
      if (imgs[1]) {
        setRasterPictureSources(imgs[1], tour.inlineImages[1]);
        imgs[1].alt = tour.title;
      }
    }
  }

  setBookingSummary(tour);
  setWhatsappTitles(tour.title);
}
