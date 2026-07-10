/**
 * FAQ copy aligned with maxtourhurghada.com/faqs/ — all site locales.
 * @typedef {{ q: string, bullets?: string[], note?: string, p?: string }} FaqItem
 * @typedef {{ booking: FaqItem[], trip: FaqItem[], policies: FaqItem[] }} FaqSections
 */

/** @type {Record<string, FaqSections>} */
const DATA = {
  en: {
    booking: [
      {
        q: 'What is hurghada snorkeling?',
        bullets: [
          'A Hurghada-based team offering Red Sea boat trips and snorkeling.',
          'Local guides with years of experience on the water.',
          'We focus on safe, honest pricing and relaxed days at sea.',
        ],
      },
      {
        q: 'Who is behind hurghada snorkeling?',
        bullets: [
          'A small local team living full-time in Hurghada.',
          'We support you before, during, and after your trip.',
          'Our goal is a stress-free, memorable day on the Red Sea.',
        ],
      },
      {
        q: 'Which excursions do you offer?',
        bullets: [
          'Island trips, speedboat trips, and private trips for groups or families.',
          'Dolphin House trips, snorkeling tours, glass boat trips, and horse riding.',
          'Custom itineraries on request — tell us what you want to do.',
        ],
        note: 'For custom tours, contact us directly to plan your perfect experience.',
      },
      {
        q: 'How can I book a tour?',
        bullets: [
          'WhatsApp, TikTok, Instagram, Facebook, or email.',
          'Booking form on our website or direct message.',
          'You can speak directly with a member of the team.',
        ],
      },
      {
        q: 'Do you offer hotel pickup and drop-off?',
        p: 'Pickup options depend on the trip. Tell us your hotel when you book and we will confirm transfer details with you.',
      },
    ],
    trip: [
      {
        q: 'Are your tours safe?',
        bullets: [
          'Life jackets for everyone on board.',
          'Clear safety briefings before we go.',
          'Calm snorkeling areas suited to the day’s conditions.',
          'Experienced crew who know the Red Sea.',
        ],
      },
      {
        q: 'Are children welcome?',
        p: 'Yes. Trips are relaxed and family-friendly. Let us know children’s ages when you book so we can advise on the best option.',
      },
      {
        q: 'What should I bring on a tour?',
        bullets: [
          'Swimwear, towel, sunblock, and sunglasses.',
          'Cash for optional extras.',
          'Camera or phone for photos.',
        ],
        note: 'Snorkel equipment and life jackets are included on trips where stated in the tour description.',
      },
      {
        q: 'Do you offer food and drinks on board?',
        bullets: [
          'Most full-day trips include lunch, soft drinks, and water.',
          'Menus vary by tour — check the trip page or ask us.',
        ],
        note: 'If you have dietary needs, tell us in advance and we will do our best to help.',
      },
    ],
    policies: [
      {
        q: 'How can I pay?',
        bullets: [
          'Cash in EUR, USD, or EGP.',
          'Online or mobile payment when available.',
          'WhatsApp payment can be arranged when agreed in advance.',
        ],
      },
      {
        q: 'What is your cancellation policy?',
        bullets: [
          'Free cancellation up to 10 hours before the tour in normal circumstances.',
          'Last-minute cancellations may incur a fee.',
          'Bad weather may allow rescheduling or a refund — we will discuss options with you.',
        ],
      },
      {
        q: 'Do you guarantee seeing dolphins?',
        bullets: [
          'Dolphins are wild — sightings cannot be guaranteed.',
          'We go to areas where chances are best and work with experienced crew.',
        ],
      },
      {
        q: 'Why choose hurghada snorkeling?',
        bullets: [
          'Local team with Red Sea experience.',
          'Responsive customer service.',
          'Suitable for kids and beginners on many trips.',
          'Straightforward pricing and relaxed trips.',
        ],
      },
    ],
  },

  de: {
    booking: [
      {
        q: 'Was ist hurghada snorkeling?',
        bullets: [
          'Ein Team in Hurghada mit Bootstouren und Schnorcheln am Roten Meer.',
          'Lokale Guides mit langjähriger Erfahrung.',
          'Sicherheit, faire Preise und entspannte Tage auf dem Wasser.',
        ],
      },
      {
        q: 'Wer steckt dahinter?',
        bullets: [
          'Ein kleines Team, das dauerhaft in Hurghada lebt.',
          'Wir begleiten Sie vor, während und nach der Tour.',
          'Ziel: stressfreier, unvergesslicher Tag am Roten Meer.',
        ],
      },
      {
        q: 'Welche Ausflüge bietet ihr an?',
        bullets: [
          'Inseltouren, Speedboot, private Touren für Familien oder Gruppen.',
          'Dolphin House, Schnorcheln, Glasboot, Reiten am Strand/Wüste.',
          'Individuelle Wünsche auf Anfrage.',
        ],
        note: 'Für maßgeschneiderte Touren schreiben Sie uns direkt.',
      },
      {
        q: 'Wie buche ich?',
        bullets: [
          'WhatsApp, TikTok, Instagram, Facebook oder E-Mail.',
          'Formular auf der Website oder direkter Kontakt.',
          'Sie sprechen mit jemandem vom Team.',
        ],
      },
      {
        q: 'Gibt es Hotel-Abholung?',
        p: 'Das hängt von der Tour ab. Nennen Sie uns Ihr Hotel bei der Buchung — wir bestätigen Transfer und Treffpunkt.',
      },
    ],
    trip: [
      {
        q: 'Sind die Touren sicher?',
        bullets: [
          'Schwimmwesten für alle.',
          'Klare Sicherheitseinweisung.',
          'Ruhige Schnorchelzonen passend zu den Bedingungen.',
          'Erfahrene Crew am Roten Meer.',
        ],
      },
      {
        q: 'Sind Kinder willkommen?',
        p: 'Ja, familienfreundlich. Nennen Sie Alter und Wünsche bei der Buchung — wir empfehlen die passende Tour.',
      },
      {
        q: 'Was soll ich mitbringen?',
        bullets: [
          'Badesachen, Handtuch, Sonnencreme, Sonnenbrille.',
          'Bargeld für optionale Extras.',
          'Kamera oder Handy.',
        ],
        note: 'Schnorchelausrüstung und Westen sind inklusive, sofern in der Tourbeschreibung angegeben.',
      },
      {
        q: 'Gibt es Essen und Getränke an Bord?',
        bullets: [
          'Die meisten Ganztagestouren: Mittagessen, Softdrinks, Wasser.',
          'Details stehen auf der Tour-Seite oder fragen Sie uns.',
        ],
        note: 'Ernährungswünsche bitte vorab mitteilen.',
      },
    ],
    policies: [
      {
        q: 'Wie kann ich zahlen?',
        bullets: [
          'Bar in EUR, USD oder EGP.',
          'Online/Mobile, wenn verfügbar.',
          'WhatsApp-Zahlung nach Absprache.',
        ],
      },
      {
        q: 'Wie ist die Stornierung?',
        bullets: [
          'Kostenfrei bis 10 Stunden vor der Tour (Regelfall).',
          'Kurzfristige Absagen können kostenpflichtig sein.',
          'Bei schlechtem Wetter: Verschiebung oder Erstattung nach Absprache.',
        ],
      },
      {
        q: 'Garantiert ihr Delfine?',
        bullets: [
          'Delfine sind wild — keine Garantie.',
          'Wir fahren in gute Gebiete mit erfahrener Crew.',
        ],
      },
      {
        q: 'Warum hurghada snorkeling?',
        bullets: [
          'Lokales Team mit Erfahrung.',
          'Schnelle, persönliche Betreuung.',
          'Viele Touren auch für Einsteiger und Familien.',
          'Klare Preise, entspannte Atmosphäre.',
        ],
      },
    ],
  },

  ro: {
    booking: [
      {
        q: 'Ce este hurghada snorkeling?',
        bullets: [
          'O echipă din Hurghada care organizează excursii cu barca și snorkeling la Marea Roșie.',
          'Ghiduri locale cu experiență îndelungată.',
          'Siguranță, prețuri corecte și zile relaxante pe apă.',
        ],
      },
      {
        q: 'Cine suntem?',
        bullets: [
          'O echipă mică, rezidentă în Hurghada.',
          'Te ajutăm înainte, în timpul și după excursie.',
          'Vrem o zi fără stres, memorabilă pe mare.',
        ],
      },
      {
        q: 'Ce excursii oferiți?',
        bullets: [
          'Excursii la insule, speedboat, excursii private pentru familii sau grupuri.',
          'Dolphin House, snorkeling, barcă cu fund de sticlă, călărie.',
          'Itinerarii personalizate la cerere.',
        ],
        note: 'Pentru tururi la comandă, contactați-ne direct.',
      },
      {
        q: 'Cum rezerv?',
        bullets: [
          'WhatsApp, TikTok, Instagram, Facebook sau e-mail.',
          'Formular pe site sau mesaj direct.',
          'Poți vorbi direct cu cineva din echipă.',
        ],
      },
      {
        q: 'Oferiți transfer de la hotel?',
        p: 'Depinde de excursie. Spune-ne hotelul la rezervare — confirmăm preluarea și detaliile.',
      },
    ],
    trip: [
      {
        q: 'Sunt excursiile sigure?',
        bullets: [
          'Veste de salvare pentru toți.',
          'Instrucțiuni clare de siguranță.',
          'Zone de snorkeling potrivite condițiilor.',
          'Echipaj experimentat pe Marea Roșie.',
        ],
      },
      {
        q: 'Sunt bineveniți copiii?',
        p: 'Da, excursiile sunt potrivite familiilor. Spune-ne vârsta copiilor la rezervare.',
      },
      {
        q: 'Ce să iau cu mine?',
        bullets: [
          'Costum de baie, prosop, cremă SPF, ochelari de soare.',
          'Numerar pentru extra-uri opționale.',
          'Aparat foto sau telefon.',
        ],
        note: 'Echipament de snorkeling și veste sunt incluse unde este menționat la tur.',
      },
      {
        q: 'Sunt masă și băuturi la bord?',
        bullets: [
          'Majoritatea excursiilor de o zi: prânz, răcoritoare, apă.',
          'Detaliile variază — verifică pagina turului sau întreabă-ne.',
        ],
        note: 'Cerințe alimentare? Anunță-ne din timp.',
      },
    ],
    policies: [
      {
        q: 'Cum pot plăti?',
        bullets: [
          'Numerar în EUR, USD sau EGP.',
          'Plată online/mobilă când este disponibilă.',
          'Plată prin WhatsApp dacă s-a convenit.',
        ],
      },
      {
        q: 'Care este politica de anulare?',
        bullets: [
          'Anulare gratuită până la 10 ore înainte de tur (în mod normal).',
          'Anulările în ultimul moment pot avea taxă.',
          'Vreme rea: reprogramare sau rambursare — discutăm cu tine.',
        ],
      },
      {
        q: 'Garantați delfini?',
        bullets: [
          'Delfinii sunt sălbatici — nu există garanție.',
          'Mergem în zone cu șanse mai bune, cu echipaj experimentat.',
        ],
      },
      {
        q: 'De ce hurghada snorkeling?',
        bullets: [
          'Echipă locală cu experiență.',
          'Răspuns rapid la întrebări.',
          'Potrivit pentru începători și familii pe multe tururi.',
          'Prețuri clare, atmosferă relaxată.',
        ],
      },
    ],
  },

  pl: {
    booking: [
      {
        q: 'Czym jest hurghada snorkeling?',
        bullets: [
          'Zespół z Hurghady organizujący rejsy i snorkeling na Morzu Czerwonym.',
          'Lokalni przewodnicy z dużym doświadczeniem.',
          'Bezpieczeństwo, uczciwe ceny i spokojne dni na wodzie.',
        ],
      },
      {
        q: 'Kto za tym stoi?',
        bullets: [
          'Mały zespół mieszkający na stałe w Hurghadzie.',
          'Pomagamy przed, w trakcie i po wycieczce.',
          'Chcemy, aby dzień był bezstresowy i niezapomniany.',
        ],
      },
      {
        q: 'Jakie wycieczki oferujecie?',
        bullets: [
          'Rejsy na wyspy, speedboat, prywatne wycieczki dla rodzin i grup.',
          'Dolphin House, snorkeling, łódź szklanym dnem, jazda konna.',
          'Własny program na życzenie.',
        ],
        note: 'Wycieczki szyte na miarę — napisz do nas bezpośrednio.',
      },
      {
        q: 'Jak zarezerwować?',
        bullets: [
          'WhatsApp, TikTok, Instagram, Facebook lub e-mail.',
          'Formular na stronie lub bezpośredni kontakt.',
          'Rozmowa z kimś z zespołu.',
        ],
      },
      {
        q: 'Czy jest odbiór z hotelu?',
        p: 'Zależy od wycieczki. Podaj hotel przy rezerwacji — potwierdzimy transfer i miejsce spotkania.',
      },
    ],
    trip: [
      {
        q: 'Czy wycieczki są bezpieczne?',
        bullets: [
          'Kamizelki dla wszystkich.',
          'Jasne instrukcje bezpieczeństwa.',
          'Spokojne miejsca do snorkelingu.',
          'Doświadczana załoga znająca Morze Czerwone.',
        ],
      },
      {
        q: 'Czy dzieci są mile widziane?',
        p: 'Tak, wycieczki są rodzinne. Podaj wiek dzieci przy rezerwacji — doradzimy najlepszą opcję.',
      },
      {
        q: 'Co zabrać?',
        bullets: [
          'Strój kąpielowy, ręcznik, krem SPF, okulary.',
          'Gotówka na dodatki.',
          'Aparat lub telefon.',
        ],
        note: 'Sprzęt do snorkelingu i kamizelki w zestawie tam, gdzie jest to opisane przy wycieczce.',
      },
      {
        q: 'Czy jest jedzenie i napoje?',
        bullets: [
          'Większość całodniowych: obiad, napoje, woda.',
          'Szczegóły na stronie wycieczki lub zapytaj nas.',
        ],
        note: 'Diety specjalne — daj znać z wyprzedzeniem.',
      },
    ],
    policies: [
      {
        q: 'Jak mogę zapłacić?',
        bullets: [
          'Gotówka w EUR, USD lub EGP.',
          'Płatność online/mobilna, gdy dostępna.',
          'Po uzgodnieniu także przez WhatsApp.',
        ],
      },
      {
        q: 'Jaka jest polityka anulowania?',
        bullets: [
          'Bezpłatne anulowanie do 10 godzin przed wycieczką (standardowo).',
          'Anulowanie w ostatniej chwili może wiązać się z opłatą.',
          'Zła pogoda: przełożenie lub zwrot — ustalamy indywidualnie.',
        ],
      },
      {
        q: 'Czy gwarantujecie delfiny?',
        bullets: [
          'Delfiny są dzikie — brak gwarancji.',
          'Pływamy w dobrych miejscach z doświadczoną załogą.',
        ],
      },
      {
        q: 'Dlaczego hurghada snorkeling?',
        bullets: [
          'Lokalny zespół z doświadczeniem.',
          'Szybka obsługa klienta.',
          'Wiele wycieczek dla początkujących i rodzin.',
          'Jasne ceny, luźna atmosfera.',
        ],
      },
    ],
  },

  ru: {
    booking: [
      {
        q: 'Что такое hurghada snorkeling?',
        bullets: [
          'Команда в Хургаде: морские прогулки и снорклинг на Красном море.',
          'Местные гиды с большим опытом.',
          'Безопасность, честные цены и спокойный отдых на воде.',
        ],
      },
      {
        q: 'Кто мы?',
        bullets: [
          'Небольшая команда, живущая в Хургаде.',
          'Помогаем до, во время и после тура.',
          'Цель — без стресса и с хорошими воспоминаниями.',
        ],
      },
      {
        q: 'Какие экскурсии есть?',
        bullets: [
          'Острова, спидбот, частные туры для семей и групп.',
          'Dolphin House, снорклинг, стеклянное дно, верховая езда.',
          'Индивидуальные маршруты по запросу.',
        ],
        note: 'Для индивидуальных туров напишите нам напрямую.',
      },
      {
        q: 'Как забронировать?',
        bullets: [
          'WhatsApp, TikTok, Instagram, Facebook или email.',
          'Форма на сайте или прямое сообщение.',
          'Можно связаться с членом команды.',
        ],
      },
      {
        q: 'Есть ли трансфер из отеля?',
        p: 'Зависит от тура. Укажите отель при бронировании — подтвердим трансфер и встречу.',
      },
    ],
    trip: [
      {
        q: 'Насколько туры безопасны?',
        bullets: [
          'Спасательные жилеты для всех.',
          'Чёткий инструктаж.',
          'Спокойные места для снорклинга с учётом погоды.',
          'Опытный экипаж, знающий Красное море.',
        ],
      },
      {
        q: 'Можно с детьми?',
        p: 'Да, туры семейные. Напишите возраст детей при бронировании — подскажем лучший вариант.',
      },
      {
        q: 'Что взять с собой?',
        bullets: [
          'Купальник, полотенце, солнцезащитный крем, очки.',
          'Наличные за доп. услуги.',
          'Камера или телефон.',
        ],
        note: 'Снаряжение для снорклинга и жилеты включены там, где указано в описании тура.',
      },
      {
        q: 'Есть еда и напитки на борту?',
        bullets: [
          'На большинстве полных дней: обед, напитки, вода.',
          'Детали смотрите на странице тура или спросите нас.',
        ],
        note: 'Особое питание — сообщите заранее.',
      },
    ],
    policies: [
      {
        q: 'Как оплатить?',
        bullets: [
          'Наличные EUR, USD или EGP.',
          'Онлайн/мобильная оплата, если доступна.',
          'Оплата через WhatsApp по договорённости.',
        ],
      },
      {
        q: 'Политика отмены?',
        bullets: [
          'Бесплатная отмена до 10 часов до тура (обычно).',
          'Отмена в последний момент может быть платной.',
          'Плохая погода: перенос или возврат — обсуждаем с вами.',
        ],
      },
      {
        q: 'Гарантируете дельфинов?',
        bullets: [
          'Дельфины в естественной среде — гарантии нет.',
          'Едем в лучшие зоны с опытным экипажем.',
        ],
      },
      {
        q: 'Почему hurghada snorkeling?',
        bullets: [
          'Местная команда с опытом.',
          'Быстрая поддержка.',
          'Много туров для новичков и семей.',
          'Понятные цены, спокойная атмосфера.',
        ],
      },
    ],
  },

  es: {
    booking: [
      {
        q: '¿Qué es hurghada snorkeling?',
        bullets: [
          'Un equipo en Hurghada con salidas en barco y snorkel en el Mar Rojo.',
          'Guías locales con años de experiencia.',
          'Seguridad, precios claros y días relajados en el mar.',
        ],
      },
      {
        q: '¿Quiénes sois?',
        bullets: [
          'Un equipo pequeño que vive en Hurghada.',
          'Te ayudamos antes, durante y después del tour.',
          'Objetivo: un día sin estrés e inolvidable.',
        ],
      },
      {
        q: '¿Qué excursiones ofrecéis?',
        bullets: [
          'Islas, lancha rápida, tours privados para familias o grupos.',
          'Dolphin House, snorkel, barco de cristal, paseos a caballo.',
          'Itinerarios a medida bajo petición.',
        ],
        note: 'Para tours personalizados, contáctanos directamente.',
      },
      {
        q: '¿Cómo reservo?',
        bullets: [
          'WhatsApp, TikTok, Instagram, Facebook o correo.',
          'Formulario en la web o mensaje directo.',
          'Puedes hablar con alguien del equipo.',
        ],
      },
      {
        q: '¿Hay recogida en el hotel?',
        p: 'Depende del tour. Indica tu hotel al reservar: confirmamos traslado y punto de encuentro.',
      },
    ],
    trip: [
      {
        q: '¿Son seguros los tours?',
        bullets: [
          'Chalecos para todos.',
          'Briefing de seguridad claro.',
          'Zonas de snorkel adecuadas al día.',
          'Tripulación experimentada en el Mar Rojo.',
        ],
      },
      {
        q: '¿Se admiten niños?',
        p: 'Sí, son tours familiares. Indica edades al reservar y te recomendamos la mejor opción.',
      },
      {
        q: '¿Qué debo llevar?',
        bullets: [
          'Bañador, toalla, protector solar, gafas de sol.',
          'Efectivo para extras opcionales.',
          'Cámara o móvil.',
        ],
        note: 'Equipo de snorkel y chalecos incluidos donde conste en la ficha del tour.',
      },
      {
        q: '¿Hay comida y bebida a bordo?',
        bullets: [
          'La mayoría de tours de día completo: almuerzo, refrescos, agua.',
          'Los detalles varían: mira la página del tour o pregúntanos.',
        ],
        note: 'Dietas especiales: avísanos con antelación.',
      },
    ],
    policies: [
      {
        q: '¿Cómo puedo pagar?',
        bullets: [
          'Efectivo en EUR, USD o EGP.',
          'Pago online/móvil si está disponible.',
          'Pago por WhatsApp si se acuerda.',
        ],
      },
      {
        q: '¿Política de cancelación?',
        bullets: [
          'Cancelación gratuita hasta 10 horas antes (en condiciones normales).',
          'Cancelaciones de última hora pueden tener cargo.',
          'Mal tiempo: reprogramación o reembolso — lo hablamos contigo.',
        ],
      },
      {
        q: '¿Garantizáis delfines?',
        bullets: [
          'Los delfines son salvajes: no hay garantía.',
          'Vamos a zonas con mejores posibilidades y tripulación experta.',
        ],
      },
      {
        q: '¿Por qué hurghada snorkeling?',
        bullets: [
          'Equipo local con experiencia.',
          'Atención rápida.',
          'Muchos tours aptos para principiantes y familias.',
          'Precios claros, ambiente relajado.',
        ],
      },
    ],
  },
};

/**
 * @param {string} locale
 * @returns {FaqSections}
 */
export function getFaqPageContent(locale) {
  return DATA[locale] || DATA.en;
}
