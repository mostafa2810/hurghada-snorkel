/**
 * Trip content (used by generate-tour-pages.mjs + optional tour-page.js for legacy URLs).
 * Gallery uses bundled photos under src/assets/img/home/ (reliable for dev/build + responsive QA).
 */
/** @param {string} filename e.g. home-photo-01-dolphins.jpg */
function tripPhoto(filename) {
  return `./assets/img/home/${filename}`;
}

export const DEFAULT_TOUR_SLUG = 'dolphin-diving-snorkeling';

export const TOURS = {
  'dolphin-diving-snorkeling': {
    title: 'Dolphin & Snorkeling Full Day Trip',
    locationLine: 'Hurghada, Red Sea · Dolphin House area',
    activityType: 'Dolphin spotting, snorkeling, swimming & intro scuba',
    schedule: 'Daily · 8:00 AM – 3:00 PM',
    groupSize: 'All ages & levels (beginners welcome)',
    reviewLabel: '(guest favorite)',
    adultEur: 40,
    childEur: 20,
    priceCta: '€40 / person',
    gallery: [
      tripPhoto('dolphin1.png'),
      tripPhoto('dolphin2.png'),
      tripPhoto('dolphin3.png'),
    ],
    contentPair: [
      'The Dolphin & Snorkeling Full Day Trip is a unique, full-day sea excursion in Hurghada. It brings together dolphin spotting, snorkeling, swimming when conditions allow, and a guided introductory scuba experience with a certified instructor — all in one memorable day on the Red Sea.',
      'The trip is led by experienced instructors and sea experts, following international safety standards and with full respect for marine life. On board you will find a relaxed atmosphere, refreshments throughout the day, and personal guidance — suitable for a wide range of ages and experience levels.',
    ],
    inlineImages: [tripPhoto('dolphin1.png'), tripPhoto('dolphin2.png'), tripPhoto('dolphin3.png')],
    cardBadge: 'Sale',
    cardPriceMain: '€40',
    cardPriceWas: '€60',
    duration: 'Full day',
    listBlurb: 'Dolphin search, snorkeling & lunch',
    /* Long-form copy aligned with maxtourhurghada.com dolphin trip (text only). */
    richExtra: {
      tagline:
        'Dolphins, snorkeling, and scuba diving combined in one unforgettable Red Sea adventure — Hurghada.',
      facts: [
        ['Duration', '8:00 AM – 3:00 PM'],
        ['Availability', 'Daily'],
        ['Trip type', 'Full-day trip (approximately 7 hours on the water)'],
        ['Activities', 'Dolphins · Snorkeling · Swimming · Introductory scuba diving'],
      ],
      program: [
        {
          title: 'Departure from the marina',
          paragraphs: [
            'Board the boat and set off across the Red Sea toward some of the most beautiful, less-crowded areas around Hurghada.',
          ],
        },
        {
          title: 'Stop 1 — Dolphin spotting, snorkeling & swimming (safety first)',
          paragraphs: [
            'We search for dolphins in their natural habitat. When conditions allow, guests may snorkel and swim in a designated safe area, always under professional supervision. Safety comes first — for our guests and for the dolphins. The activity is run responsibly, without stressing the animals.',
          ],
        },
        {
          title: 'Stop 2 — Scuba diving with instructor (about 30 minutes)',
          paragraphs: [
            'Enjoy an introductory scuba dive led by a certified diving instructor, including full equipment and personal assistance. Suitable for beginners as well as guests who already have experience.',
          ],
        },
        {
          title: 'Stop 3 — Guided snorkeling at coral reefs',
          paragraphs: [
            'Snorkel with a professional guide at stunning reef sites. Look for colourful marine life such as clownfish, parrotfish, butterflyfish, angelfish, moray eels, Picasso triggerfish, rays, and many other Red Sea species.',
          ],
        },
        {
          title: 'Lunch on board',
          paragraphs: [
            'Freshly prepared buffet lunch on the boat with sea views. Soft drinks, fresh juices, fruit, mineral water, and hot drinks are available throughout the day.',
          ],
        },
        {
          title: 'Stop 4 — Free snorkeling',
          paragraphs: [
            'Guests who wish can enjoy more free snorkeling at another beautiful reef, with coral formations and diverse fish species.',
          ],
        },
        {
          title: 'Return to the marina',
          paragraphs: [
            'After a full day of marine exploration and relaxation, the boat returns to the marina.',
          ],
        },
      ],
      included: [
        'Boat trip with multiple sea stops',
        'Dolphin spotting with snorkeling / swimming when conditions allow',
        'Introductory scuba dive with instructor (equipment included)',
        'Snorkeling at several locations',
        'Snorkeling and diving equipment',
        'Professional instructors and guides',
        'Buffet lunch on board',
        'Unlimited soft drinks, water, hot drinks, and fresh fruit',
      ],
      whyChoose: [
        'Unique combination of dolphin experience, snorkeling, and scuba diving',
        'Safety-first, environmentally responsible approach',
        'Experienced and professional guides',
        'Suitable for different experience levels',
        'A complete, worry-free day on the Red Sea',
      ],
      whatToBring: 'Towel, sunscreen, sunglasses and hat, camera or waterproof action camera.',
      footerNote: 'For any questions or special requests, contact us — we are happy to help.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €40, children (6–11) €20, infants (0–5) free — confirm your date and currency when you book.',
    },
  },
  'magawish-island': {
    title: 'Magawish Island – Full Day Trip',
    locationLine: 'Hurghada, Red Sea · Magawish',
    activityType: 'Snorkeling, island beach time & relaxed full-day boat',
    schedule: 'Daily · 8:00 AM – 3:00 PM',
    groupSize: 'All ages · personal guidance from two local hosts',
    reviewLabel: '(family friendly)',
    adultEur: 35,
    childEur: 17,
    priceCta: '€35 / person',
    gallery: [
      tripPhoto('Magawish1.png'),
      tripPhoto('Magawish2.png'),
      tripPhoto('Magawish3.png'),
    ],
    contentPair: [
      'Magawish Island Full Day Trip is one of the most peaceful and relaxing excursions in Hurghada. This experience combines snorkeling, warm island vibes and a calm atmosphere away from the crowds. Guided by two local friends living in Hurghada, this trip is designed to give you a personal and comfortable Red Sea adventure.',
      'With great music, fresh fruit throughout the day and unlimited cold drinks, you will feel like you are spending the day with friends rather than joining a big tourist group. Perfect for all ages, this trip gives you a mix of exploring, relaxing and discovering the natural beauty of Hurghada.',
    ],
    inlineImages: [tripPhoto('home-photo-02-beach.jpg'), tripPhoto('home-photo-06-tropical.jpg')],
    cardBadge: 'Sale',
    cardPriceMain: '€35',
    cardPriceWas: '€50',
    duration: 'Full day',
    listBlurb: 'Snorkeling, calm island vibes & crystal water',
    /* Long-form copy aligned with maxtourhurghada.com Magawish trip (text only). */
    richExtra: {
      tagline:
        'Relaxing full day island trip with snorkeling, calm vibes, and crystal waters — Hurghada.',
      facts: [
        ['Duration', '8:00 AM – 3:00 PM'],
        ['Days', 'Every day'],
        ['Full day trip', 'Approx. 7 hours'],
      ],
      program: [
        {
          title: 'Departure from the marina',
          paragraphs: [
            'Step on board and start your calm and comfortable journey on the Red Sea.',
          ],
        },
        {
          title: 'Snorkeling — 2 beautiful spots',
          paragraphs: [
            'Discover colourful marine life including clownfish, parrotfish, bannerfish, angelfish and more. Snorkeling gear (mask, fins, life jacket) is provided, and guidance is available in the water.',
          ],
        },
        {
          title: 'Two hours on Magawish Island',
          paragraphs: [
            'Known for its quiet atmosphere and warm, peaceful weather, Magawish is perfect for relaxation. Enjoy swimming, sunbathing or simply enjoying the soft sand and calm nature.',
          ],
        },
        {
          title: 'Lunch on the boat',
          paragraphs: [
            'A fresh buffet lunch is served on board, with unlimited soft drinks, water and seasonal fruit.',
          ],
        },
        {
          title: 'Return to the marina',
          paragraphs: ['After your island day, the boat heads back to the marina.'],
        },
      ],
      included: [
        'Boat trip with 2 snorkeling stops',
        'Snorkeling equipment',
        'Buffet lunch',
        'Unlimited soft drinks, water and fresh fruit',
        'Personal guidance from two local hosts',
      ],
      whyChoose: [
        'We are two close friends who live in Hurghada and personally guide every trip — no strangers, no rotating staff.',
        'We treat our guests like family, making sure everyone feels safe, welcome and comfortable.',
        'We help with snorkeling and create a relaxed, friendly vibe.',
        'We know the Red Sea like our home, the best reefs, the quietest areas and the most beautiful spots to show you.',
        'Our mission is simple: that you leave the boat with a smile, feeling like you spent the day with friends.',
      ],
      whatToBring: 'Towel, sunscreen, sunglasses, hat, camera or GoPro.',
      footerNote: 'For any special requests or questions, contact us directly — we are happy to help.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €35, children (6–11) €17, infants (0–5) free — confirm your date and currency when you book.',
    },
  },
  'private-glass-boat': {
    title: 'Private Glass Boat Trip',
    locationLine: 'Hurghada · private glass-bottom charter',
    activityType: 'Private glass boat · snorkeling · island visit',
    schedule: '8:00 AM – 12:00 PM or 12:00 PM – 3:00 PM',
    groupSize: 'Private for your party',
    reviewLabel: '(custom outing)',
    adultEur: null,
    childEur: null,
    priceCta: 'Request a quote',
    gallery: [
      tripPhoto('glassboat.png'),
      // tripPhoto('home-photo-04-underwater.jpg'),
      // tripPhoto('home-photo-03-boat.jpg'),
    ],
    contentPair: [
      'Experience the beauty of the Red Sea like never before on our private glass boat trip in Hurghada. Enjoy a relaxing journey with stunning underwater views, island time, and refreshing drinks.',
      'Tell us your hotel, group size, and whether you prefer a morning or afternoon time slot — we will suggest timing and a fair price for your private outing.',
    ],
    inlineImages: [tripPhoto('home-photo-03-boat.jpg'), tripPhoto('home-photo-04-underwater.jpg')],
    cardBadge: 'Private',
    cardPriceMain: 'Custom',
    cardPriceWas: 'quote',
    duration: 'Half-day slot',
    listBlurb: 'Glass views, snorkeling & island time',
    /* Long-form copy aligned with maxtourhurghada.com private glass boat trip (text only). */
    richExtra: {
      tagline:
        'Enjoy glass boat views, snorkeling, island visit, and refreshing drinks — private charter, Hurghada.',
      programHeading: 'Trip highlights',
      facts: [
        [
          'Time slots',
          '8:00 AM – 12:00 PM or 12:00 PM – 3:00 PM (choose one per booking)',
        ],
      ],
      program: [
        {
          title: 'Snorkeling stop',
          paragraphs: [
            'Swim in crystal-clear waters and explore colourful marine life. Equipment is included; conditions permitting.',
          ],
        },
        {
          title: 'Island visit',
          paragraphs: [
            'Relax and enjoy beautiful natural surroundings on a scenic island stop.',
          ],
        },
        {
          title: 'Glass-bottom boat views',
          paragraphs: [
            'Watch vibrant fish and coral through the glass bottom — ideal for a calm look at the reef without tired swimming.',
          ],
        },
        {
          title: 'Refreshments on board',
          paragraphs: [
            'Fresh fruits and drinks are served on board during your trip.',
          ],
        },
      ],
      included: [
        'Snorkeling equipment',
        'Fresh fruits and drinks',
        'Glass-bottom boat trip',
        'Visit to a beautiful island',
      ],
      whyChoose: [
        'Personal and friendly service with experienced local guides',
        'Safe and comfortable glass-bottom boat experience',
        'Scenic and relaxing way to explore the Red Sea',
      ],
      whatToBring:
        'Swimwear, towel, sunscreen, sunglasses, hat, camera or phone for photos.',
      footerNote:
        'For any questions or special requests, contact us — we are happy to help you plan your perfect trip.',
      pricingNote:
        'Private charter pricing depends on group size, date, and slot — request a quote and we will confirm details.',
    },
  },
  speedboat: {
    title: 'Shared Speedboat Trip',
    locationLine: 'Hurghada, Red Sea · shared speedboat',
    activityType: 'Shared speedboat · snorkeling, islands & dolphins',
    schedule: '9:00 AM – 1:00 PM · approx. 4 hours',
    groupSize: 'Small groups · per-person pricing (not a private charter)',
    reviewLabel: '(adrenaline + sea)',
    adultEur: 50,
    childEur: 25,
    priceCta: '€50 / person',
    gallery: [
      tripPhoto('speedboattrip.png'),
      // tripPhoto('home-photo-05-coastline.jpg'),
      // tripPhoto('home-photo-01-dolphins.jpg'),
    ],
    contentPair: [
      'Join a shared speedboat run in Hurghada: fast crossing, clear water, and a fun half-day with snorkeling, island time, and dolphin spotting when conditions allow — alongside other guests on the same boat.',
      'The route and stops follow the day’s plan and sea conditions; life jackets and safety briefings are standard for everyone. Want the boat only for your party? Book our separate Private Speedboat Trip.',
    ],
    inlineImages: [tripPhoto('home-photo-03-boat.jpg'), tripPhoto('home-photo-05-coastline.jpg')],
    cardBadge: 'Popular',
    cardPriceMain: '€50',
    cardPriceWas: '+',
    duration: '4 hours',
    listBlurb: 'Shared boat · reefs, islands & dolphins',
    richExtra: {
      tagline:
        'Shared speedboat half-day — snorkeling, island visits, and dolphin spotting when the sea allows.',
      programHeading: 'Trip highlights',
      facts: [
        ['Duration', '4 hours'],
        ['Time', '9:00 AM – 1:00 PM'],
        ['Trip format', 'Shared speedboat (per-person tickets)'],
      ],
      program: [
        {
          title: 'Itinerary',
          paragraphs: [
            'Island visits, snorkeling stops, and/or dolphin spotting according to the scheduled route and conditions on the day — enjoyed together with other guests on board.',
          ],
        },
        {
          title: 'Refreshments',
          paragraphs: ['Drinks are provided on board.'],
        },
        {
          title: 'Scenic ride',
          paragraphs: [
            'High-speed stretches with open Red Sea views between stops.',
          ],
        },
      ],
      included: [
        'Shared speedboat ride',
        'Drinks on board',
        'Snorkeling, island visit, and/or dolphin spotting (as operated)',
        'Local guide / crew service',
      ],
      whyChoose: [
        'Safe, comfortable shared speedboat experience',
        'Experienced local crew',
        'Great for solo travelers, couples, and friends without chartering a whole boat',
        'Clear per-person pricing',
      ],
      whatToBring:
        'Swimwear, towel, sunscreen, sunglasses, hat, camera or waterproof phone pouch.',
      footerNote:
        'For any questions or special requests, contact us. Need a private boat for your group only? See Private Speedboat Trip – Hurghada.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €50, children (6–11) €25, infants (0–5) free — confirm your date when you book.',
    },
  },
  'private-speedboat': {
    title: 'Private Speedboat Trip – Hurghada',
    locationLine: 'Hurghada, Red Sea · private speedboat (charter)',
    activityType: 'Private speedboat · snorkeling · islands · dolphins',
    schedule: '9:00 AM – 1:00 PM · 4 hours',
    groupSize: 'Your group only · private charter (not shared)',
    reviewLabel: '(custom outing)',
    adultEur: null,
    childEur: null,
    priceCta: 'Request a quote',
    gallery: [
      tripPhoto('speedboattrip.png'),
        // tripPhoto('home-photo-01-dolphins.jpg'),
        // tripPhoto('home-photo-05-coastline.jpg'),
    ],
    contentPair: [
      'Explore the Red Sea your way on a private and customizable speedboat trip in Hurghada. Enjoy a thrilling ride, crystal-clear waters, and a flexible adventure designed just for you.',
      'Private speedboat adventure with snorkeling, island visits, and dolphin spotting. Tell us your group size and what you would like to focus on — we plan the stops around sea conditions and safety.',
    ],
    inlineImages: [tripPhoto('home-photo-03-boat.jpg'), tripPhoto('home-photo-05-coastline.jpg')],
    cardBadge: 'Private',
    cardPriceMain: 'Custom',
    cardPriceWas: 'quote',
    duration: '4 hours',
    listBlurb: 'Your itinerary · reefs, islands & dolphins',
    /* Long-form copy aligned with maxtourhurghada.com customizable private speedboat (text only). */
    richExtra: {
      tagline:
        'Private speedboat adventure with snorkeling, island visits, and dolphin spotting.',
      programHeading: 'Trip highlights',
      facts: [
        ['Duration', '4 hours'],
        ['Time', '9:00 AM – 1:00 PM'],
      ],
      program: [
        {
          title: 'Flexible itinerary',
          paragraphs: [
            'Choose between island visits, snorkeling stops, dolphin spotting, or a mix of all activities — tailored to your preferences and conditions on the day.',
          ],
        },
        {
          title: 'Refreshments',
          paragraphs: ['Drinks provided on board.'],
        },
        {
          title: 'Scenic ride',
          paragraphs: [
            'High-speed experience with stunning Red Sea views between your stops.',
          ],
        },
      ],
      included: [
        'Speedboat ride',
        'Drinks on board',
        'Snorkeling, island visit, and/or dolphin spotting',
        'Local guide service',
      ],
      whyChoose: [
        'Safe and comfortable speedboat experience',
        'Experienced local guides',
        'Perfect for friends, couples, and families',
        'Trip fully customized to your preferences',
      ],
      whatToBring:
        'Swimwear, towel, sunscreen, sunglasses, hat, camera or waterproof phone pouch.',
      footerNote:
        'For any questions or special requests, please contact us to plan your perfect Red Sea adventure.',
      pricingNote:
        'Pricing depends on group size, date, and itinerary — request a quote and we will confirm details (as on the operator listing).',
    },
  },
  'orange-bay': {
    title: 'Orange Bay Full Day Trip',
    locationLine: 'Hurghada · Orange Bay Island',
    activityType: 'Snorkeling, island relaxation & full-day boat trip',
    schedule: 'Daily · 8:00 AM – 3:00 PM',
    groupSize: 'All ages & levels · guided by local hosts',
    reviewLabel: '(Instagram-famous bay)',
    adultEur: 35,
    childEur: 17,
    priceCta: '€35 / person',
    gallery: [
      tripPhoto('orangebay1.png'),
      tripPhoto('orangebay2.png'),
      tripPhoto('orangebay3.png'),
    ],
    contentPair: [
      'The Orange Bay full day trip is one of the most beautiful excursions in Hurghada, combining snorkeling, island relaxation, and a fun boat day. Led by two local friends who live in Hurghada, this trip gives you a personal, relaxed, and enjoyable Red Sea adventure while discovering hidden gems.',
      'With great music on board, fresh fruit throughout the day, and unlimited drinks, you will feel like spending the day with friends rather than joining a regular tour. Perfect for all ages and skill levels, from beginners to experienced snorkelers.',
    ],
    inlineImages: [tripPhoto('orangebay1.png'), tripPhoto('orangebay2.png')],
    cardBadge: 'Top pick',
    cardPriceMain: '€35',
    cardPriceWas: '€50',
    duration: 'Full day',
    listBlurb: '2 reef stops + 2h Orange Bay',
    /* Long-form copy aligned with maxtourhurghada.com Orange Bay trip (text only). */
    richExtra: {
      tagline:
        'Discover Orange Bay with snorkeling, island relaxation, lunch, and unlimited drinks — Hurghada.',
      facts: [
        ['Duration', '8:00 AM – 3:00 PM'],
        ['Days', 'Available daily'],
        ['Trip type', 'Full day trip (approximately 7 hours)'],
      ],
      program: [
        {
          title: 'Departure from the marina',
          paragraphs: [
            'Board the boat and start your adventure exploring the beautiful Red Sea and its surroundings.',
          ],
        },
        {
          title: 'Snorkeling — 2 spots',
          paragraphs: [
            'Explore two top reef areas near Hurghada. You may see butterflyfish, parrotfish, angelfish, clownfish, bannerfish, surgeonfish, blue spotted stingrays, Picasso triggerfish, and more. Snorkeling equipment (mask, flippers, and life jacket) is provided, with in-water guidance available.',
          ],
        },
        {
          title: 'Two hours on Orange Bay Island',
          paragraphs: [
            'Relax on soft white sand and swim in crystal-clear turquoise water. Take photos, explore tropical surroundings, or simply enjoy the beach vibe.',
          ],
        },
        {
          title: 'Lunch on the boat',
          paragraphs: [
            'Enjoy a fresh buffet lunch on board with sea views. Soft drinks, water, and fresh fruit are available throughout the day.',
          ],
        },
        {
          title: 'Return to the marina',
          paragraphs: [
            'After a full day of snorkeling, island relaxation, and fun, the boat returns to the marina.',
          ],
        },
      ],
      included: [
        'Boat trip to Orange Bay with 2 snorkeling stops',
        'Snorkeling equipment (mask, flippers, and life jacket)',
        'Buffet lunch on board',
        'Unlimited soft drinks, water, and fresh fruit',
        'Personal guidance from two local hosts',
      ],
      whyChoose: [
        'Personal guided tour by two local friends living in Hurghada',
        'Small groups for comfort and flexibility',
        'Authentic local experience of the Red Sea and Hurghada',
      ],
      whatToBring: 'Towel, sunscreen, sunglasses and hat, camera or GoPro.',
      footerNote:
        'For any questions or special requests, please contact us directly — we are happy to help.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €35, children (6–11) €17, infants (0–5) free — confirm your date when you book.',
    },
  },
  'paradise-island': {
    title: 'Paradise Island – Full Day Trip Hurghada',
    locationLine: 'Hurghada · Paradise Island',
    activityType: 'Snorkeling, beach relaxation & full-day boat trip',
    schedule: 'Daily · 8:00 AM – 3:00 PM',
    groupSize: 'All ages & levels · guided by local hosts',
    reviewLabel: '(Paradise beach)',
    adultEur: 35,
    childEur: 17,
    priceCta: '€35 / person',
    gallery: [
      tripPhoto('paradise1.png'),
      tripPhoto('paradise2.png'),
      tripPhoto('paradise3.png'),
    ],
    contentPair: [
      'The Paradise Island Full Day Trip offers an exciting mix of snorkeling, beach relaxation, and adventure. Explore some of the best snorkeling spots in Hurghada with vibrant coral reefs and colorful marine life. Guided by two local friends, you will feel comfortable, safe, and welcome from the start. Enjoy great music, unlimited drinks, and fresh fruit throughout the day.',
      'Crystal-clear water, healthy coral reefs, and two full hours on Paradise Island to swim, take photos, and enjoy the beach — then a buffet lunch on board with unlimited drinks and seasonal fruits before returning to the marina.',
    ],
    inlineImages: [tripPhoto('home-photo-06-tropical.jpg'), tripPhoto('home-photo-02-beach.jpg')],
    cardBadge: 'Top pick',
    cardPriceMain: '€35',
    cardPriceWas: '€50',
    duration: 'Full day',
    listBlurb: '2 reef stops + 2h Paradise Island',
    /* Source: maxtourhurghada.com Paradise Island trip (copy aligned). */
    richExtra: {
      tagline:
        'Paradise Island full day trip with snorkeling, beach time, buffet lunch, unlimited drinks, and fresh fruit — Hurghada.',
      facts: [
        ['Duration', '8:00 AM – 3:00 PM'],
        ['Days', 'Available daily'],
        ['Trip type', 'Full day trip (approximately 7 hours)'],
      ],
      program: [
        {
          title: 'Departure from the marina',
          paragraphs: [
            'Board the boat and set off across the Red Sea toward two snorkeling stops and Paradise Island.',
          ],
        },
        {
          title: 'Snorkeling — 2 epic spots',
          paragraphs: [
            'Crystal-clear water, colourful fish, and healthy coral reefs. Snorkeling equipment and in-water guidance are included.',
          ],
        },
        {
          title: 'Two hours on Paradise Island',
          paragraphs: [
            'Swim in turquoise water, enjoy the beach, and take photos. Snorkeling from the shore is excellent too.',
          ],
        },
        {
          title: 'Lunch on the boat',
          paragraphs: [
            'Buffet lunch with unlimited drinks and seasonal fruits on board.',
          ],
        },
        {
          title: 'Return to the marina',
          paragraphs: [
            'After a full day on the water, the boat returns to the marina.',
          ],
        },
      ],
      included: [
        'Boat trip',
        '2 snorkeling stops',
        'Snorkeling equipment',
        'Buffet lunch',
        'Unlimited drinks and fruits',
        'Local guides',
      ],
      whyChoose: [
        'Trips guided personally by locals — no mass tourism',
        'We know the best spots for clear waters and active marine life',
        'Supportive and patient guides for beginners and nervous swimmers',
        'Feel like exploring the sea with friends who care',
      ],
      whatToBring: 'Towel, sunscreen, sunglasses and hat, camera or GoPro.',
      footerNote: 'For any special requests or questions, please contact us directly.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €35, children (6–11) €17, infants (0–5) free — confirm your date when you book.',
    },
  },
  'glass-boat': {
    title: 'Glass Boat Trip – Hurghada',
    locationLine: 'Hurghada, Red Sea · glass-bottom boat',
    activityType: 'Glass-bottom boat · snorkeling · island visit',
    schedule: '8:00 AM – 12:00 PM or 12:00 PM – 3:00 PM',
    groupSize: 'All ages · shared excursion',
    reviewLabel: '(great with kids)',
    adultEur: 30,
    childEur: 15,
    priceCta: '€30 / person',
    gallery: [
      tripPhoto('glassboat.png'),
      // tripPhoto('home-photo-08-snorkel-boat.jpg'),
      // tripPhoto('home-photo-03-boat.jpg'),
    ],
    contentPair: [
      'Experience the beauty of the Red Sea like never before on our Glass Boat Trip in Hurghada. Enjoy a relaxing journey with stunning underwater views, island time, and refreshing drinks.',
      'Choose a morning slot (8:00 AM – 12:00 PM) or an afternoon slot (12:00 PM – 3:00 PM) when you book — a scenic, easy half-day on the water.',
    ],
    inlineImages: [tripPhoto('home-photo-04-underwater.jpg'), tripPhoto('home-photo-08-snorkel-boat.jpg')],
    cardBadge: 'Easy',
    cardPriceMain: '€30',
    cardPriceWas: '',
    duration: 'Half day',
    listBlurb: 'Glass views, snorkeling & island time',
    /* Long-form copy aligned with maxtourhurghada.com glass boat trip (text only). */
    richExtra: {
      tagline: 'Enjoy glass boat views, snorkeling, island visit, and refreshing drinks.',
      programHeading: 'Trip highlights',
      facts: [
        [
          'Time slots',
          '8:00 AM – 12:00 PM or 12:00 PM – 3:00 PM',
        ],
      ],
      program: [
        {
          title: 'Snorkeling stop',
          paragraphs: [
            'Swim in crystal-clear waters and explore colourful marine life.',
          ],
        },
        {
          title: 'Island visit',
          paragraphs: [
            'Relax and enjoy beautiful natural surroundings on a scenic island stop.',
          ],
        },
        {
          title: 'Glass-bottom boat views',
          paragraphs: [
            'Watch vibrant fish and coral through the glass bottom.',
          ],
        },
        {
          title: 'Refreshments',
          paragraphs: ['Fresh fruits and drinks served on board.'],
        },
      ],
      included: [
        'Snorkeling equipment',
        'Fresh fruits and drinks',
        'Glass-bottom boat trip',
        'Visit to a beautiful island',
      ],
      whyChoose: [
        'Personal and friendly service with experienced local guides',
        'Safe and comfortable glass-bottom boat experience',
        'Scenic and relaxing way to explore the Red Sea',
      ],
      whatToBring:
        'Swimwear, towel, sunscreen, sunglasses, hat, camera or phone for photos.',
      footerNote:
        'For any questions or special requests, feel free to contact us. We are happy to help you plan your perfect trip.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €30, children (6–11) €15, infants (0–5) free — confirm your date and currency when you book.',
    },
  },
  'horse-riding': {
    title: 'Horse Riding Experience',
    locationLine: 'Hurghada · desert, beach & Red Sea',
    activityType: 'Guided horse ride · desert, shore & shallow water',
    schedule: 'Flexible · morning through sunset',
    groupSize: 'Couples, families & friends · all levels',
    reviewLabel: '(photo classic)',
    adultEur: 20,
    childEur: 10,
    priceCta: '€20 / person',
    gallery: [
      tripPhoto('hoursetrip.png'),
      // tripPhoto('home-photo-02-beach.jpg'),
      // tripPhoto('home-photo-05-coastline.jpg'),
    ],
    contentPair: [
      'Discover the beauty of Hurghada with a peaceful and scenic horse riding trip through the desert and along the Red Sea. This experience is suitable for all levels and offers a calm, memorable way to explore the natural surroundings.',
      'Choose a time of day that suits you — from cool mornings to golden sunset. Routes may shift slightly with tide and weather; we confirm details when you book.',
    ],
    inlineImages: [tripPhoto('home-photo-09-horse.jpg'), tripPhoto('home-photo-02-beach.jpg')],
    cardBadge: 'Desert',
    cardPriceMain: '€20',
    cardPriceWas: '+',
    duration: '2–3 hours',
    listBlurb: 'Desert, beach & sea photos',
    /* Long-form copy aligned with maxtourhurghada.com horse riding trip (text only). */
    richExtra: {
      tagline:
        'Peaceful horse riding through desert, beach, and Red Sea scenery. 2 or 3 hours · flexible timings · from morning to sunset.',
      programHeading: 'Time options',
      facts: [
        ['Duration', '2 or 3 hours'],
        ['Timings', 'Flexible — from morning through sunset'],
      ],
      program: [
        {
          title: 'Morning',
          paragraphs: ['Cool, quiet and perfect to begin the day.'],
        },
        {
          title: 'Late morning',
          paragraphs: ['Bright views and clear landscapes.'],
        },
        {
          title: 'Afternoon',
          paragraphs: ['Soft daylight and comfortable riding conditions.'],
        },
        {
          title: 'Sunset',
          paragraphs: ['Warm golden colors and a magical atmosphere.'],
        },
      ],
      included: [
        'A 2 or 3 hour guided horse riding trip',
        'Riding through the desert, along the beach, and into the shallow water',
        'Friendly, professional guides',
        'Suitable for beginners and experienced riders',
        'The chance to ride your horse into the sea for beautiful photo moments',
      ],
      whyChoose: [
        'Peaceful, relaxing experience',
        'Well-trained, gentle horses',
        'Desert + beach + Red Sea scenery',
        'Perfect for couples, families and friends',
      ],
      whatToBring:
        'Comfortable clothes, closed-toe shoes, sunscreen, hat, camera or phone for photos.',
      footerNote:
        'If you have any questions or special requests, do not hesitate to contact us.',
      pricingNote:
        'Reference pricing on our trips: adults (12+) typically €20, children (6–11) €10, infants (0–5) free — confirm your date when you book.',
    },
  },
  parasailing: {
    title: 'Parasailing Adventure',
    locationLine: 'Hurghada · speedboat beach launch',
    activityType: 'Parasailing · solo or tandem tow',
    schedule: 'Daily slots · wind & sea permitting',
    groupSize: 'Solo or tandem · first-timers welcome',
    reviewLabel: '(sky-high Red Sea view)',
    adultEur: 25,
    childEur: null,
    priceCta: '€25 / person',
    gallery: [
      tripPhoto('parasailingtrip.png'),
      // tripPhoto('home-photo-02-beach.jpg'),
      // tripPhoto('home-photo-03-boat.jpg'),
    ],
    contentPair: [
      'Feel the thrill of soaring high above the Red Sea on this exciting parasailing adventure in Hurghada. Glide behind a speedboat and take in incredible views of turquoise water, golden beaches, and the rugged desert coastline. Whether you fly alone or share the flight with a friend, it is a unique way to see Hurghada from above.',
      'This experience suits anyone looking for adventure, big views, and lasting memories. It is run to be safe and straightforward for newcomers as well as thrill-seekers. Minimum age and weight rules apply; we only operate when conditions are suitable.',
    ],
    inlineImages: [tripPhoto('home-photo-10-parasail.jpg'), tripPhoto('home-photo-05-coastline.jpg')],
    cardBadge: 'Sky',
    cardPriceMain: '€25',
    cardPriceWas: '+',
    duration: 'Approx. 30 min total',
    listBlurb: 'Solo or tandem · ~200 ft over the sea',
    /* Long-form copy aligned with maxtourhurghada.com parasailing trip (text only). */
    richExtra: {
      tagline:
        'Parasailing in Hurghada with solo or tandem flight. 30 minutes total · fly solo or with a friend · soar about 200 feet above the Red Sea.',
      programHeading: 'Highlights',
      facts: [
        ['Total time', 'About 30 minutes for the full experience'],
        ['Time in the air', 'Around 15 minutes of parasail flight'],
        ['Height', 'Up to about 200 feet above the water'],
        ['Flight options', 'Solo or tandem'],
      ],
      program: [
        {
          title: 'Views from the sky',
          paragraphs: [
            'Fly high above the Red Sea for an unforgettable ride with panoramic views of the coast.',
          ],
        },
        {
          title: 'Solo or tandem',
          paragraphs: [
            'Choose a personal flight or share the moment side by side with a friend — both are available.',
          ],
        },
        {
          title: 'Sensations',
          paragraphs: [
            'Feel the wind and the open air above the water, with the sea sparkling below.',
          ],
        },
        {
          title: 'Coastline scenery',
          paragraphs: [
            'Look out over Hurghada beaches and desert shoreline from a perspective you cannot get on land.',
          ],
        },
      ],
      included: [
        'Parasail flight towed by speedboat (timing as operated on the day)',
        'Solo or tandem setup according to your booking',
        'Crew assistance and safety orientation',
        'Classic coastal views over the Red Sea',
      ],
      whyChoose: [
        'Peaceful yet exciting — big views without a full-day tour',
        'Suitable for many first-time flyers as well as adrenaline fans',
        'Memorable photos and a story to take home from Hurghada',
      ],
      whatToBring: 'Swimwear or towel if you get splashed, sunscreen, hat, waterproof camera or phone.',
      footerNote: 'If you have any questions or special requests, please contact us — we are happy to help.',
      pricingNote:
        'Reference price on our trips is typically €25 per person for this flight — confirm your date and conditions when you book.',
    },
  },
  'hula-hula-island': {
    title: 'Hula Hula Island Boat Trip with Snorkeling & Lunch',
    locationLine: 'Hurghada & Red Sea resorts · Hula Hula Island',
    activityType: 'Snorkeling, island time, lunch & water sports',
    schedule: 'Daily · morning, sunset, or speedboat slots',
    groupSize: 'All ages (children with an adult) · English-speaking host',
    reviewLabel: '(island favorite)',
    adultEur: 35,
    childEur: 17,
    priceCta: '€35 / person',
    gallery: [
      tripPhoto('hula-hula1.png'),
      tripPhoto('hula-hula2.png'),
      tripPhoto('hula-hula3.png'),
    ],
    contentPair: [
      'Escape to Hula Hula Island for a day of snorkeling, water sports, and beach relaxation. Sail across the Red Sea, explore coral reefs in crystal-clear water, and unwind on soft white sands — with a fresh island lunch and soft drinks on full-day options.',
      'Choose what fits you: a calm yacht cruise or a faster speedboat, morning or sunset timing, and with or without hotel pickup from Hurghada, El Gouna, Sahl Hasheesh, Makadi, Soma Bay, Safaga, and more. Exact times and inclusions depend on the option you select — we confirm everything when you book.',
    ],
    inlineImages: [tripPhoto('home-photo-07-island.jpg'), tripPhoto('home-photo-05-coastline.jpg')],
    cardBadge: 'Island',
    cardPriceMain: '€35',
    cardPriceWas: '€50',
    duration: '4–8 hours · options',
    listBlurb: 'Reefs, lunch, massage (yacht) & water sports',
    /* Summarized from GetYourGuide listing (public activity text); confirm on booking. */
    richExtra: {
      tagline:
        'Hula Hula Island — turquoise water, white sand, guided snorkeling, lunch, and water sports in the Red Sea.',
      programHeading: 'How your day can look',
      facts: [
        ['Duration', 'About 4–8 hours depending on the option (check your chosen tour)'],
        ['Cancellation', 'Free cancellation up to 24 hours in advance (per operator policy)'],
        ['Host language', 'English-speaking host or greeter'],
        ['Transfers', 'Hotel pickup available on selected options; or meet at the marina'],
      ],
      program: [
        {
          title: '7-hour morning yacht trip (example itinerary)',
          paragraphs: [
            'Hotel pickup may run between about 8:00–9:00 AM (where included), with a typical yacht departure around 9:30 AM. Enjoy guided snorkeling, beach time, water sports, and a fresh lunch; many yacht options include a short beach massage. Return is often around 4:30 PM — times vary by season and operator schedule.',
          ],
        },
        {
          title: '7-hour sunset yacht trip (example itinerary)',
          paragraphs: [
            'Afternoon-focused timing: pickup often between about 10:00–11:00 AM and departure around 11:30 AM, with snorkeling, island time, lunch, and return toward evening — sometimes with sunset views. Exact schedule is confirmed for your date.',
          ],
        },
        {
          title: '3-hour speedboat option',
          paragraphs: [
            'A shorter crossing with snorkeling, water sports, and lunch. Shared or private speedboat tours are often available at different departure slots (for example 9:00, 13:00, or 16:00 — subject to availability). Massage is typically not included on speedboat tours.',
          ],
        },
        {
          title: 'On the island',
          paragraphs: [
            'Relax on the beach, snorkel vibrant coral reefs with guidance and equipment, and enjoy included water sports such as banana boat and sofa boat rides on qualifying tours. Lunch is included with full-day style tours as per your selected package.',
          ],
        },
      ],
      included: [
        'Boat transfer to Hula Hula Island (yacht or speedboat — per your booking)',
        'Island entry fees (as per the booked package)',
        'Guided snorkeling with equipment',
        'Island lunch and soft drinks (on qualifying full tours)',
        'Water sports on included tours (e.g. banana boat & sofa boat where stated)',
        'Short massage on many yacht tours (often around 5 minutes; not on all speedboat options)',
        'Safety briefing and assistance on board',
        'Hotel pickup and drop-off when you select a transfer-inclusive option',
      ],
      whyChoose: [
        'Snorkel lively coral reefs in clear Red Sea water',
        'Mix of relaxation and fun — beach time, lunch, and water sports',
        'Flexible choices: yacht or speedboat, different durations and departure windows',
        'Pickup available from many Red Sea resorts when you choose a transfer option',
        'Well-reviewed experience with attentive crew and guides (see listing reviews)',
      ],
      whatToBring:
        'Swimwear, towel, sunscreen, sun hat or cap, sunglasses, and a waterproof phone or camera if you like.',
      footerNote:
        'Exact pickup time, meeting point, and what is included depend on the option you book. The operator usually confirms details by WhatsApp or email before the tour.',
      pricingNote:
        'Reference price in EUR is typical per person; the total depends on yacht vs speedboat, transfers, and date. Child and infant rules follow the operator — confirm when you book.',
    },
  },
};

export const TOUR_ORDER = [
  'dolphin-diving-snorkeling',
  'magawish-island',
  'private-glass-boat',
  'speedboat',
  'private-speedboat',
  'orange-bay',
  'paradise-island',
  'hula-hula-island',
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
