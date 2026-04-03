/**
 * Builds one HTML file per trip from scripts/tour-details.template.html + src/assets/js/tours-data.js.
 * Run: node scripts/generate-tour-pages.mjs
 * Called from npm prebuild.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOURS, TOUR_ORDER } from '../src/assets/js/tours-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const templatePath = path.join(__dirname, 'tour-details.template.html');
const srcDir = path.join(root, 'src');

function escText(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escAttr(s) {
  return escText(s).replace(/"/g, '&quot;');
}

function formatEur(n) {
  if (n == null || Number.isNaN(Number(n))) return '—';
  return `€${Number(n).toFixed(0)}.00`;
}

function bookingSummary(tour) {
  const adult = tour.adultEur != null ? formatEur(tour.adultEur) : 'On request';
  const child =
    tour.childEur != null ? formatEur(tour.childEur) : tour.adultEur != null ? '—' : 'On request';
  let total = '—';
  if (tour.adultEur != null && tour.childEur != null) total = formatEur(tour.adultEur + tour.childEur);
  else if (tour.adultEur != null && tour.childEur == null) total = formatEur(tour.adultEur);
  return { adult, child, total };
}

function metaDescription(tour) {
  let t = tour.contentPair[0].replace(/\s+/g, ' ').trim();
  if (t.length > 152) t = t.slice(0, 152) + '…';
  return `${t} Book with hurghada snorkeling, Red Sea.`;
}

function buildPage(html, slug, tour) {
  const sum = bookingSummary(tour);
  const fileName = `trip-${slug}.html`;
  const slides = tour.gallery
    .map(
      (src) => `                     <div class="swiper-slide">
                        <img src="${src}" alt="${escAttr(tour.title)}">
                     </div>`
    )
    .join('\n');

  let out = html;

  out = out.replace('<body>', `<body data-static-tour="${slug}">`);

  out = out.replace(
    `   <link rel="shortcut icon" href="./assets/img/core-img/favicon.ico" type="image/x-icon">`,
    `   <link rel="canonical" href="./${fileName}">\n   <link rel="shortcut icon" href="./assets/img/core-img/favicon.ico" type="image/x-icon">`
  );

  out = out.replace(
    /<title>.*?<\/title>/,
    `<title>${escText(tour.title)} | hurghada snorkeling</title>`
  );

  out = out.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escAttr(metaDescription(tour))}">`
  );

  out = out.replace(
    /style="background-image: url\('\.\/assets\/img\/bg-img\/97\.jpg'\);"/,
    `style="background-image: url('${tour.gallery[0]}');"`
  );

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
    `<h3 class="h4">Location</h3>\n                           <p class="mb-0">${escText(tour.locationLine)}</p>`
  );

  out = out.replace(
    /<h3 class="h4">Activities Type<\/h3>\s*<p class="mb-0">Adventure<\/p>/,
    `<h3 class="h4">Activities Type</h3>\n                           <p class="mb-0">${escText(tour.activityType)}</p>`
  );

  out = out.replace(
    /<h3 class="h4">Activate Day<\/h3>\s*<p class="mb-0">Feb 6 - Feb 16<\/p>/,
    `<h3 class="h4">Activate Day</h3>\n                           <p class="mb-0">${escText(tour.schedule)}</p>`
  );

  out = out.replace(
    /<h3 class="h4">Traveler<\/h3>\s*<p class="mb-0">02<\/p>/,
    `<h3 class="h4">Traveler</h3>\n                           <p class="mb-0">${escText(tour.groupSize)}</p>`
  );

  out = out.replace(
    /<a href="#" class="btn btn-primary">\$150\/ Per Person <i class="icon-arrow-right"><\/i><\/a>/,
    `<a href="contact.html" class="btn btn-primary">${escText(tour.priceCta)} <i class="icon-arrow-right"></i></a>`
  );

  out = out.replace(
    /<h2>Overview<\/h2>\s*<p>Consectetur[\s\S]*?<\/p>\s*<p>Consectetur[\s\S]*?<\/p>/,
    `<h2>Overview</h2>\n                        <p>${escText(tour.contentPair[0])}</p>\n                        <p>${escText(tour.contentPair[1])}</p>`
  );

  out = out.replace(
    /<img src="\.\/assets\/img\/bg-img\/137\.jpg" alt="">/,
    `<img src="${tour.inlineImages[0]}" alt="${escAttr(tour.title)}">`
  );
  out = out.replace(
    /<img src="\.\/assets\/img\/bg-img\/138\.jpg" alt="">/,
    `<img src="${tour.inlineImages[1]}" alt="${escAttr(tour.title)}">`
  );

  out = out.replace(
    `data-whatsapp-title="Trip page — inquiry"`,
    `data-whatsapp-title="Trip inquiry — ${escAttr(tour.title)}"`
  );
  out = out.replace(
    `data-whatsapp-title="Tour booking"`,
    `data-whatsapp-title="Book — ${escAttr(tour.title)}"`
  );

  out = out.replace(
    /<span>Adult:<\/span><span>\$30\.00<\/span>/,
    `<span>Adult:</span><span>${sum.adult}</span>`
  );
  out = out.replace(
    /<span>Child:<\/span><span>\$26\.00<\/span>/,
    `<span>Child:</span><span>${sum.child}</span>`
  );
  out = out.replace(
    /<span>Total:<\/span><span>\$56\.00<\/span>/,
    `<span>Total:</span><span>${sum.total}</span>`
  );

  return out;
}

function redirectHtml() {
  const lines = TOUR_ORDER.map(
    (s) => `        '${s}': 'trip-${s}.html'`
  ).join(',\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title>Tour redirect | hurghada snorkeling</title>
   <link rel="shortcut icon" href="./assets/img/core-img/favicon.ico" type="image/x-icon">
   <noscript>
      <meta http-equiv="refresh" content="0;url=trip-dolphin-diving-snorkeling.html">
   </noscript>
   <script>
      (function () {
         var q = new URLSearchParams(window.location.search || '');
         var t = (q.get('tour') || q.get('trip') || '').toLowerCase();
         var map = {
${lines}
         };
         var target = map[t] || 'trip-dolphin-diving-snorkeling.html';
         window.location.replace(target);
      })();
   </script>
</head>
<body>
   <p style="font-family:system-ui,sans-serif;padding:2rem;">Redirecting to your trip…
      <a href="trip-dolphin-diving-snorkeling.html">Continue</a> ·
      <a href="tour-list.html">All trips</a></p>
</body>
</html>
`;
}

const template = fs.readFileSync(templatePath, 'utf8');

for (const slug of TOUR_ORDER) {
  const tour = TOURS[slug];
  const file = path.join(srcDir, `trip-${slug}.html`);
  fs.writeFileSync(file, buildPage(template, slug, tour), 'utf8');
  console.log('Wrote', path.relative(root, file));
}

fs.writeFileSync(path.join(srcDir, 'tour-details.html'), redirectHtml(), 'utf8');
console.log('Wrote src/tour-details.html (redirect)\nDone:', TOUR_ORDER.length, 'trip pages.');
