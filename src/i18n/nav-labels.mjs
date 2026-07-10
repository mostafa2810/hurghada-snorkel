import { escHtmlText } from './html-esc.mjs';

/** Navbar + preloader label — same on tour, contact, faqs, etc. */
export function applyNavLabels(html, ui) {
  let out = html;
  out = out.replaceAll('>Home</a>', `>${escHtmlText(ui.navHome)}</a>`);
  out = out.replaceAll('>FAQs</a>', `>${escHtmlText(ui.navFaqs)}</a>`);
  out = out.replaceAll('>Our Trips</a>', `>${escHtmlText(ui.navOurTrips)}</a>`);
  out = out.replaceAll('>Our trips</a>', `>${escHtmlText(ui.navOurTrips)}</a>`);
  out = out.replaceAll('>Testimonials</a>', `>${escHtmlText(ui.navTestimonials)}</a>`);
  out = out.replaceAll(
    '>View trips <i class="icon-arrow-right"></i></a>',
    `>${escHtmlText(ui.viewTrips)} <i class="icon-arrow-right"></i></a>`
  );
  out = out.replaceAll('>Contact</a>', `>${escHtmlText(ui.navContact)}</a>`);
  out = out.replaceAll('>Privacy</a>', `>${escHtmlText(ui.navPrivacy)}</a>`);
  out = out.replace(
    /Book A Trip <i class="icon-arrow-right"><\/i><\/a>/,
    `${escHtmlText(ui.navBookTrip)} <i class="icon-arrow-right"></i></a>`
  );
  out = out.replace(
    '<span class="visually-hidden">Loading...</span>',
    `<span class="visually-hidden">${escHtmlText(ui.loadingLabel)}</span>`
  );
  return out;
}
