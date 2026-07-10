/**
 * Footer, cookie, offcanvas, search, sidebar booking widget (tour template),
 * and shared Seaflow footer — used by trip pages and static HTML pages.
 */
import { escHtmlText as e, escHtmlAttrValue as a } from './html-esc.mjs';

export function applySharedLayoutI18n(html, ui) {
  let out = html;

  out = out.replaceAll('aria-label="Close"', `aria-label="${a(ui.closeLabel)}"`);
  out = out.replaceAll('aria-label="Toggle navigation"', `aria-label="${a(ui.navToggle)}"`);

  out = out.replace('<h4>Safety First Always</h4>', `<h4>${e(ui.offcanvasSafetyH4)}</h4>`);
  out = out.replace('<h4>Experience the World</h4>', `<h4>${e(ui.offcanvasWorldH4)}</h4>`);
  out = out.replace('<h4>Excellence in Service</h4>', `<h4>${e(ui.offcanvasExcH4)}</h4>`);
  out = out.replace('<h4>Friendly Guider</h4>', `<h4>${e(ui.offcanvasGuideH4)}</h4>`);
  out = out.replaceAll(
    '<p class="mb-0">We believe in the power of travel As avid explorer.</p>',
    `<p class="mb-0">${e(ui.offcanvasP)}</p>`
  );

  out = out.replaceAll(
    /href="index\.html#popular-trips" class="btn btn-primary">Book Now <i class="icon-arrow-right"><\/i><\/a>/g,
    `href="index.html#popular-trips" class="btn btn-primary">${e(ui.offcanvasBookNow)} <i class="icon-arrow-right"></i></a>`
  );

  out = out.replace(
    '<h2 class="mb-5 display-6 fw-bold text-white">How can I help you, Today?</h2>',
    `<h2 class="mb-5 display-6 fw-bold text-white">${e(ui.searchH2)}</h2>`
  );
  out = out.replaceAll('placeholder="Search..."', `placeholder="${a(ui.searchPh)}"`);

  out = out.replace(
    '<a href="#" class="btn btn-share">Share <i class="ti ti-share"></i></a>',
    `<a href="#" class="btn btn-share">${e(ui.share)} <i class="ti ti-share"></i></a>`
  );

  out = out.replace(
    '<h2 class="mb-4 mt-5 faq-title">Frequently Ask Question</h2>',
    `<h2 class="mb-4 mt-5 faq-title">${e(ui.faqTitle)}</h2>`
  );
  out = out.replaceAll('How do I book a tour with your agency?', e(ui.faqQ1));
  out = out.replaceAll('What payment methods do you accept?', e(ui.faqQ2));
  out = out.replaceAll('Can I customize my travel itinerary?', e(ui.faqQ3));
  out = out.replace(
    /<p>If you need immediate assistance[\s\S]*?representative\.<\/p>/g,
    `<p>${e(ui.faqAnswerBody)}</p>`
  );

  out = out.replace(
    '<h2 class="mb-4 mt-5 faq-title">Customer Reviews</h2>',
    `<h2 class="mb-4 mt-5 faq-title">${e(ui.customerReviews)}</h2>`
  );
  out = out.replace(
    '<p class="mb-0 text-white">(484 Reviews)</p>',
    `<p class="mb-0 text-white">${e(ui.reviewsLine)}</p>`
  );

  out = out.replace(
    '<h2 class="mb-4 mt-5">Clients Reviews</h2>',
    `<h2 class="mb-4 mt-5">${e(ui.clientsReviews)}</h2>`
  );
  out = out.replaceAll('</svg> Reply', `</svg> ${e(ui.reply)}`);

  out = out.replace(
    /<p class="mb-0">The third Monday of January[\s\S]*?trying\.\s*<\/p>/,
    `<p class="mb-0">${e(ui.sampleReviewText)}</p>`
  );

  out = out.replace('<h2 class="mb-4">Add Your Reviews</h2>', `<h2 class="mb-4">${e(ui.addYourReviews)}</h2>`);

  out = out.replace('<p class="mb-0 text-heading">Services</p>', `<p class="mb-0 text-heading">${e(ui.ratingServices)}</p>`);
  out = out.replace('<p class="mb-0 text-heading">Hotel</p>', `<p class="mb-0 text-heading">${e(ui.ratingHotel)}</p>`);
  out = out.replace('<p class="mb-0 text-heading">Places</p>', `<p class="mb-0 text-heading">${e(ui.ratingPlaces)}</p>`);
  out = out.replace('<p class="mb-0 text-heading">Safety</p>', `<p class="mb-0 text-heading">${e(ui.ratingSafety)}</p>`);
  out = out.replace('<p class="mb-0 text-heading">Foods</p>', `<p class="mb-0 text-heading">${e(ui.ratingFoods)}</p>`);
  out = out.replace('<p class="mb-0 text-heading">Guides</p>', `<p class="mb-0 text-heading">${e(ui.ratingGuides)}</p>`);

  out = out.replaceAll('placeholder="Your name"', `placeholder="${a(ui.phYourName)}"`);
  out = out.replace('placeholder="Your phone"', `placeholder="${a(ui.phYourPhone)}"`);
  out = out.replaceAll('placeholder="Your email"', `placeholder="${a(ui.phYourEmail)}"`);
  out = out.replace('placeholder="Type your message"', `placeholder="${a(ui.phTypeMessage)}"`);

  out = out.replace(
    '<button type="submit" class="btn btn-primary">Send via WhatsApp <i',
    `<button type="submit" class="btn btn-primary">${e(ui.sendViaWhatsapp)} <i`
  );

  out = out.replace('Tour Booking <span class="text-primary">', `${e(ui.sidebarTourBooking)} <span class="text-primary">`);

  out = out.replace(
    /<label for="sidebar-tour-date" class="form-label text-heading">Preferred date<abbr class="tour-booking-req-asterisk" title="required">\*<\/abbr><\/label>/,
    `<label for="sidebar-tour-date" class="form-label text-heading">${e(ui.preferredDate)}<abbr class="tour-booking-req-asterisk" title="${a(ui.requiredFieldTitle)}">*</abbr></label>`
  );
  out = out.replace(
    /<label for="sidebar-full-name" class="form-label text-heading">Full name<abbr class="tour-booking-req-asterisk" title="required">\*<\/abbr><\/label>/,
    `<label for="sidebar-full-name" class="form-label text-heading">${e(ui.fullName)}<abbr class="tour-booking-req-asterisk" title="${a(ui.requiredFieldTitle)}">*</abbr></label>`
  );
  out = out.replace(
    /<label for="sidebar-phone" class="form-label text-heading">Phone<abbr class="tour-booking-req-asterisk" title="required">\*<\/abbr><\/label>/,
    `<label for="sidebar-phone" class="form-label text-heading">${e(ui.phoneLabel)}<abbr class="tour-booking-req-asterisk" title="${a(ui.requiredFieldTitle)}">*</abbr></label>`
  );
  out = out.replace(
    /<label for="sidebar-adults" class="form-label text-heading">Number of adults<abbr class="tour-booking-req-asterisk" title="required">\*<\/abbr><\/label>/,
    `<label for="sidebar-adults" class="form-label text-heading">${e(ui.numberAdults)}<abbr class="tour-booking-req-asterisk" title="${a(ui.requiredFieldTitle)}">*</abbr></label>`
  );
  out = out.replace(
    /<label for="sidebar-children" class="form-label text-heading">Number of children <span class="text-muted small fw-normal">\(optional\)<\/span><\/label>/,
    `<label for="sidebar-children" class="form-label text-heading">${e(ui.numberChildren)} <span class="text-muted small fw-normal">${e(ui.optionalHint)}</span></label>`
  );

  out = out.replace('<span>Adult (each):</span>', `<span>${e(ui.adultEach)}</span>`);
  out = out.replace('<span>Child (each):</span>', `<span>${e(ui.childEach)}</span>`);
  out = out.replace('<span>Estimated total:</span>', `<span>${e(ui.estimatedTotal)}</span>`);

  out = out.replace(
    '<button type="submit" class="btn btn-primary w-100">Continue on WhatsApp <i',
    `<button type="submit" class="btn btn-primary w-100">${e(ui.continueWhatsapp)} <i`
  );

  out = out.replaceAll('placeholder="Phone number"', `placeholder="${a(ui.phSidebarPhone)}"`);

  out = out.replace('<h2>Hurghada Snorkel</h2>', `<h2>${e(ui.footerTagline)}</h2>`);
  out = out.replaceAll('>get in touch</a>', `>${e(ui.footerGetInTouch)}</a>`);
  out = out.replace('<h3>Useful links</h3>', `<h3>${e(ui.footerUseful)}</h3>`);
  out = out.replace('<h3>Our address</h3>', `<h3>${e(ui.footerAddress)}</h3>`);
  out = out.replace('<h3>Newsletter</h3>', `<h3>${e(ui.footerNewsletter)}</h3>`);
  out = out.replaceAll('placeholder="Your email"', `placeholder="${a(ui.footerEmailPlaceholder)}"`);
  out = out.replace('Hurghada Snorkel. All rights reserved.', e(ui.footerCopyright));

  out = out.replace(
    /<div class="text-white h4"><i class="ti ti-cookie"><\/i> Cookie Alert<\/div>/,
    `<div class="text-white h4"><i class="ti ti-cookie"></i> ${e(ui.cookieH)}</div>`
  );
  out = out.replace(
    /<p class="mb-4 text-white">We use cookies[\s\S]*?Cookies Policy\.<\/a>\s*<\/p>/,
    `<p class="mb-4 text-white">${e(ui.cookieP)} <a href="privacy-policy.html">${e(ui.cookiePolicy)}</a></p>`
  );
  out = out.replace(
    'class="btn btn-dark btn-sm acceptcookies" type="button" aria-label="Close">Accept</button>',
    `class="btn btn-dark btn-sm acceptcookies" type="button" aria-label="${a(ui.closeLabel)}">${e(ui.cookieAccept)}</button>`
  );

  out = out.replaceAll('aria-label="Subscribe"', `aria-label="${a(ui.subscribeAria)}"`);

  out = out.replaceAll('alt="Guest review"', `alt="${a(ui.guestReviewAlt)}"`);

  return out;
}
