/**
 * Build FAQ accordion HTML for faqs.html (marker <!-- I18N_FAQ_MAIN -->).
 */
import { escHtmlText as escText } from './html-esc.mjs';

/**
 * @param {{ booking: object[], trip: object[], policies: object[] }} sections
 * @param {{ faqBookingH2: string; faqTourDetailsH2: string; faqCancellationH2: string }} titles
 */
export function buildFaqMainColumnHtml(sections, titles) {
  const blocks = [
    { h2: titles.faqBookingH2, items: sections.booking },
    { h2: titles.faqTourDetailsH2, items: sections.trip },
    { h2: titles.faqCancellationH2, items: sections.policies },
  ];

  let out = '';
  let globalIdx = 0;

  blocks.forEach((block, bi) => {
    const mt = bi > 0 ? ' mt-5' : '';
    out += `                     <h2 class="mb-4${mt} faq-title">${escText(block.h2)}</h2>\n\n`;
    out += `                     <div class="faq-accordion style-two pe-lg-3">\n`;
    out += `                        <div class="accordion gap-4" id="faqAccordion${bi + 1}">\n`;

    block.items.forEach((item) => {
      globalIdx += 1;
      const id = `faqQuestion${globalIdx}`;
      const isFirst = globalIdx === 1;
      const expanded = isFirst ? 'true' : 'false';
      const btnClass = isFirst ? 'accordion-button' : 'accordion-button collapsed';
      const collapseClass = isFirst ? 'accordion-collapse collapse show' : 'accordion-collapse collapse';

      let bodyInner;
      if (item.bullets?.length) {
        const lis = item.bullets.map((b) => `                              <li>${escText(b)}</li>`).join('\n');
        bodyInner = `                                 <ul class="mb-0">\n${lis}\n                              </ul>`;
        if (item.note) {
          bodyInner += `\n                              <p class="mb-0 mt-3">${escText(item.note)}</p>`;
        }
      } else {
        bodyInner = `                                 <p class="mb-0">${escText(item.p)}</p>`;
      }

      out += `                           <div class="accordion-item">\n`;
      out += `                              <div class="accordion-header">\n`;
      out += `                                 <button class="${btnClass}" type="button" data-bs-toggle="collapse"\n`;
      out += `                                    data-bs-target="#${id}" aria-expanded="${expanded}" aria-controls="${id}">\n`;
      out += `                                    ${escText(item.q)}\n`;
      out += `                                 </button>\n`;
      out += `                              </div>\n`;
      out += `                              <div id="${id}" class="${collapseClass}"\n`;
      out += `                                 data-bs-parent="#faqAccordion${bi + 1}">\n`;
      out += `                                 <div class="accordion-body">\n`;
      out += `${bodyInner}\n`;
      out += `                                 </div>\n`;
      out += `                              </div>\n`;
      out += `                           </div>\n\n`;
    });

    out += `                        </div>\n`;
    out += `                     </div>\n\n`;
  });

  return out.trimEnd() + '\n';
}

export const FAQ_MAIN_MARKER_RE = /<!-- I18N_FAQ_MAIN -->[\s\S]*?<!-- \/I18N_FAQ_MAIN -->/;
