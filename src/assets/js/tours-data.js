/**
 * Trip content (used by generate-tour-pages.mjs + optional tour-page.js for legacy URLs).
 * Images: Unsplash (unsplash.com/license).
 */
const q = 'auto=format&fit=crop&w=1600&q=80';

export const DEFAULT_TOUR_SLUG = 'dolphin-diving-snorkeling';

/** @param {string} path photo-ID style path after domain, e.g. photo-1544... */
function img(path) {
  return `https://images.unsplash.com/${path}?${q}`;
}

export const TOURS = {
  'dolphin-diving-snorkeling': {
    title: 'Dolphin, Diving & Snorkeling Full Day Trip',
    locationLine: 'Hurghada, Red Sea · Dolphin House area',
    activityType: 'Boat trip, snorkeling & dolphin search',
    schedule: 'Daily morning departures',
    groupSize: 'Comfortable shared boat',
    reviewLabel: '(guest favorite)',
    adultEur: 40,
    childEur: 20,
    priceCta: '€40 / person',
    gallery: [
      img('photo-1544551763-46a013bb70d5'),
      img('photo-1468417829744-4640aeb1844a'),
      img('photo-1559827260-dc66d52bef19'),
    ],
    contentPair: [
      'Spend a full day on the Red Sea with two to three snorkeling stops, a chance to spot dolphins in their natural habitat, and time to relax on deck with lunch and drinks included on most departures.',
      'We choose reefs with clear water and rich marine life, keep groups manageable, and brief everyone on safety and snorkel basics so first-timers feel confident.',
    ],
    inlineImages: [img('photo-1589779657079-4e26f548896e'), img('photo-1439405326854-014607f694d7')],
    cardBadge: 'Sale',
    cardPriceMain: '€40',
    cardPriceWas: '€60',
    duration: 'Full day',
    listBlurb: 'Dolphin search, reefs & lunch',
  },
  'magawish-island': {
    title: 'Magawish Island – Full Day Trip',
    locationLine: 'Hurghada, Red Sea · Magawish',
    activityType: 'Island & beach boat trip',
    schedule: 'Daily (seasonal weather)',
    groupSize: 'Shared excursion',
    reviewLabel: '(family friendly)',
    adultEur: 35,
    childEur: 17,
    priceCta: '€35 / person',
    gallery: [
      img('photo-1507525428034-b723cf961d3e'),
      img('photo-1473116763249-2ca2d899ccc1'),
      img('photo-1519046904884-53103b34b206'),
    ],
    contentPair: [
      'Cruise to Magawish for shallow turquoise water, soft sand, and a laid-back island day: swimming, sun, and Caribbean-style scenery without leaving Egypt.',
      'Ideal for couples and families who want a classic “beach day” photo album and plenty of time in the water without a heavy schedule.',
    ],
    inlineImages: [img('photo-1506929562872-bb421503ef21'), img('photo-1505142468610-359e8d69c04f')],
    cardBadge: 'Sale',
    cardPriceMain: '€35',
    cardPriceWas: '€50',
    duration: 'Full day',
    listBlurb: 'White sand bar & snorkeling',
  },
  'private-glass-boat': {
    title: 'Private Glass Boat Trip',
    locationLine: 'Hurghada coastline · your schedule',
    activityType: 'Private glass-bottom boat',
    schedule: 'Flexible start time',
    groupSize: 'Private for your party',
    reviewLabel: '(custom outing)',
    adultEur: null,
    childEur: null,
    priceCta: 'Request a quote',
    gallery: [
      img('photo-1540946485063-a40ca27557f8'),
      img('photo-1559827260-dc66d52bef19'),
      img('photo-1468417829744-4640aeb1844a'),
    ],
    contentPair: [
      'Enjoy Hurghada’s reefs from above and below: a private glass boat for your group, easy viewing for non-swimmers, and optional snorkeling stops when conditions are right.',
      'Tell us your hotel, group size, and preferred duration — half-day or full-day — and we’ll suggest timing and a fair price.',
    ],
    inlineImages: [img('photo-1560275619-4b0b4da5e015'), img('photo-1589779657079-4e26f548896e')],
    cardBadge: 'Private',
    cardPriceMain: 'Custom',
    cardPriceWas: 'quote',
    duration: 'Half or full day',
    listBlurb: 'Your boat, your timing',
  },
  speedboat: {
    title: 'Speedboat Trip',
    locationLine: 'Hurghada · Red Sea',
    activityType: 'Private or small-group speedboat',
    schedule: 'On request',
    groupSize: 'Fast transfers & sea fun',
    reviewLabel: '(adrenaline + sea)',
    adultEur: 50,
    childEur: 30,
    priceCta: 'From €50 / person',
    gallery: [
      img('photo-1567894340311-31e4fd167750'),
      img('photo-1559827260-bfbc7a5e02e3'),
      img('photo-1505142468610-359e8d69c04f'),
    ],
    contentPair: [
      'Zip across the Red Sea to beaches and snorkel spots with less time in transit and more time in the water — perfect if you like a faster pace.',
      'Routes and capacity depend on wind and sea state; we always prioritize safety and life jackets for everyone on board.',
    ],
    inlineImages: [img('photo-1502680390469-be75c83b060f'), img('photo-1560275619-4b0b4da5e015')],
    cardBadge: 'Popular',
    cardPriceMain: '€50',
    cardPriceWas: '+',
    duration: 'Flexible',
    listBlurb: 'Fast coastal runs & swim stops',
  },
  'orange-bay': {
    title: 'Orange Bay Full Day Trip',
    locationLine: 'Hurghada · Orange Bay',
    activityType: 'Beach & snorkeling day',
    schedule: 'Daily high season',
    groupSize: 'Shared boat',
    reviewLabel: '(Instagram-famous bay)',
    adultEur: 45,
    childEur: 22,
    priceCta: '€45 / person',
    gallery: [
      img('photo-1507525428034-b723cf961d3e'),
      img('photo-1519046904884-53103b34b206'),
      img('photo-1473116763249-2ca2d899ccc1'),
    ],
    contentPair: [
      'Orange Bay delivers shallow emerald water, social beach time, and classic Red Sea snorkeling — a full-day “holiday within a holiday” from Hurghada.',
      'We handle pickup logistics where available, lunch arrangements vary by boat; ask us what is included on your date.',
    ],
    inlineImages: [img('photo-1506906782792-6e134e762b85'), img('photo-1505142468610-359e8d69c04f')],
    cardBadge: 'Top pick',
    cardPriceMain: '€45',
    cardPriceWas: '',
    duration: 'Full day',
    listBlurb: 'Shallow bay & reef time',
  },
  'glass-boat': {
    title: 'Glass Boat Trip',
    locationLine: 'Hurghada marina area',
    activityType: 'Shared glass-bottom boat',
    schedule: 'Several departures',
    groupSize: 'Shared excursion',
    reviewLabel: '(great with kids)',
    adultEur: 30,
    childEur: 15,
    priceCta: '€30 / person',
    gallery: [
      img('photo-1540946485063-a40ca27557f8'),
      img('photo-1559827260-dc66d52bef19'),
      img('photo-1468417829744-4640aeb1844a'),
    ],
    contentPair: [
      'See coral and fish through the glass hull, then optional snorkeling for those who want to get in the water.',
      'A shorter, easier day if you prefer not to commit to a heavy open-sea itinerary.',
    ],
    inlineImages: [img('photo-1589779657079-4e26f548896e'), img('photo-1560275619-4b0b4da5e015')],
    cardBadge: 'Easy',
    cardPriceMain: '€30',
    cardPriceWas: '',
    duration: 'Half day',
    listBlurb: 'View fish from the cabin',
  },
  'horse-riding': {
    title: 'Horse Riding Experience',
    locationLine: 'Hurghada desert & sea',
    activityType: 'Desert / beach horse ride',
    schedule: 'Morning or sunset',
    groupSize: 'Small groups',
    reviewLabel: '(photo classic)',
    adultEur: 20,
    childEur: 15,
    priceCta: 'From €20 / person',
    gallery: [
      img('photo-1553284965-83fd3e82fa53'),
      img('photo-1516371530637-989a647abfdc'),
      img('photo-1507525428034-b723cf961d3e'),
    ],
    contentPair: [
      'Combine Egypt’s desert calm with sea breeze: guided rides suited to your level, with helmets and calm horses from trusted stables.',
      'Timing and exact route (beach vs desert edge) may shift with tide and weather — we confirm the day before.',
    ],
    inlineImages: [img('photo-1560900420-aa6559d95cb2'), img('photo-1516371530637-989a647abfdc')],
    cardBadge: 'Desert',
    cardPriceMain: '€20',
    cardPriceWas: '+',
    duration: '1–2 hours',
    listBlurb: 'Beach or desert rides',
  },
  parasailing: {
    title: 'Parasailing Adventure',
    locationLine: 'Hurghada beach launch',
    activityType: 'Parasailing / watersports',
    schedule: 'Wind permitting',
    groupSize: 'Tandem options',
    reviewLabel: '(sky-high Red Sea view)',
    adultEur: 25,
    childEur: null,
    priceCta: 'From €25 / flight',
    gallery: [
      img('photo-1502680390469-be75c83b060f'),
      img('photo-1559827260-bfbc7a5e02e3'),
      img('photo-1567894340311-31e4fd167750'),
    ],
    contentPair: [
      'Lift off over the Red Sea for a few unforgettable minutes with big views — classic Hurghada adrenaline without a full-day commitment.',
      'Minimum age and weight rules apply; we only go when conditions are safe.',
    ],
    inlineImages: [img('photo-1505142468610-359e8d69c04f'), img('photo-1560275619-4b0b4da5e015')],
    cardBadge: 'Sky',
    cardPriceMain: '€25',
    cardPriceWas: '+',
    duration: 'Approx. 10–15 min air',
    listBlurb: 'Tandem parasail over the sea',
  },
};

export const TOUR_ORDER = [
  'dolphin-diving-snorkeling',
  'magawish-island',
  'private-glass-boat',
  'speedboat',
  'orange-bay',
  'glass-boat',
  'horse-riding',
  'parasailing',
];

export function getTourBySlug(slug) {
  const key = (slug || '').trim().toLowerCase();
  if (key && TOURS[key]) return TOURS[key];
  return TOURS[DEFAULT_TOUR_SLUG];
}

export function parseTourSlugFromSearch() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('tour') || params.get('trip') || '').trim().toLowerCase();
  if (raw && TOURS[raw]) return raw;
  return DEFAULT_TOUR_SLUG;
}
