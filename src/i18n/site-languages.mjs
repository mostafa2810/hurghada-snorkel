/**
 * Navbar language switcher: SVG flags + endonym. Order matches SEO locales.
 * (Flag emoji render as "GB", "DE", etc. on some Windows setups — SVG avoids that.)
 */
export const SITE_LANGUAGES = [
  { code: 'en', nativeName: 'English', short: 'EN' },
  { code: 'de', nativeName: 'Deutsch', short: 'DE' },
  { code: 'ro', nativeName: 'Română', short: 'RO' },
  { code: 'pl', nativeName: 'Polski', short: 'PL' },
  { code: 'ru', nativeName: 'Русский', short: 'RU' },
  { code: 'es', nativeName: 'Español', short: 'ES' },
];

const SVG_START =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" class="nav-lang-flag-svg" width="20" height="15" aria-hidden="true" focusable="false">';

export function langFlagSvg(code) {
  switch (code) {
    case 'en':
      return `${SVG_START}<rect fill="#012169" width="32" height="24"/><path stroke="#fff" stroke-width="4" d="M0 0l32 24M32 0L0 24"/><path stroke="#C8102E" stroke-width="2.5" d="M0 0l32 24M32 0L0 24"/><path stroke="#fff" stroke-width="7" d="M16 0v24M0 12h32"/><path stroke="#C8102E" stroke-width="4.5" d="M16 0v24M0 12h32"/></svg>`;
    case 'de':
      return `${SVG_START}<rect fill="#000" width="32" height="8"/><rect fill="#DD0000" y="8" width="32" height="8"/><rect fill="#FFCE00" y="16" width="32" height="8"/></svg>`;
    case 'ro':
      return `${SVG_START}<rect fill="#002B7F" width="10.67" height="24"/><rect fill="#FCD116" x="10.67" width="10.67" height="24"/><rect fill="#CE1126" x="21.33" width="10.67" height="24"/></svg>`;
    case 'pl':
      return `${SVG_START}<rect fill="#fff" width="32" height="12"/><rect fill="#DC143C" y="12" width="32" height="12"/></svg>`;
    case 'ru':
      return `${SVG_START}<rect fill="#fff" width="32" height="8"/><rect fill="#0039A6" y="8" width="32" height="8"/><rect fill="#D52B1E" y="16" width="32" height="8"/></svg>`;
    case 'es':
      return `${SVG_START}<rect fill="#AA151B" width="32" height="6"/><rect fill="#F1BF00" y="6" width="32" height="12"/><rect fill="#AA151B" y="18" width="32" height="6"/></svg>`;
    default:
      return `${SVG_START}<rect fill="#E7E5E4" width="32" height="24"/><path fill="#535B5F" d="M8 8h16v8H8z" opacity=".35"/></svg>`;
  }
}

/** Same-folder rules as index: EN at site root, others under /{locale}/. */
export function hrefToLocalizedHtml(targetLocale, fromLocale, pageFilename = 'index.html') {
  if (targetLocale === 'en') {
    return fromLocale === 'en' ? `./${pageFilename}` : `../${pageFilename}`;
  }
  if (fromLocale === 'en') {
    return `./${targetLocale}/${pageFilename}`;
  }
  if (targetLocale === fromLocale) {
    return `./${pageFilename}`;
  }
  return `../${targetLocale}/${pageFilename}`;
}

export function hrefToIndex(targetLocale, fromLocale) {
  return hrefToLocalizedHtml(targetLocale, fromLocale, 'index.html');
}

export function escapeHtmlAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/**
 * @param {'mobile' | 'desktop'} placement — mobile sits beside hamburger (outside collapse); desktop inside header bar (xl+).
 */
export function buildNavbarLangDropdown(
  currentLocale,
  ariaLabel = 'Language',
  pageFilename = 'index.html',
  { placement = 'desktop' } = {}
) {
  const from = currentLocale;
  const cur = SITE_LANGUAGES.find((x) => x.code === currentLocale) || SITE_LANGUAGES[0];
  const items = SITE_LANGUAGES.map(({ code, nativeName }) => {
    const href = escapeHtmlAttr(hrefToLocalizedHtml(code, from, pageFilename));
    const active = code === currentLocale ? ' active' : '';
    return `                        <li><a class="dropdown-item d-flex align-items-center gap-2${active}" href="${href}"><span class="nav-lang-flag-icon">${langFlagSvg(
      code
    )}</span><span>${nativeName}</span></a></li>`;
  }).join('\n');
  const aria = escapeHtmlAttr(ariaLabel);
  const idSuffix = placement === 'mobile' ? 'Mob' : 'Desk';
  const btnId = `navLangMenu${idSuffix}`;
  const wrapperClass =
    placement === 'mobile'
      ? 'dropdown nav-lang-dropdown nav-lang-dropdown--mobile d-xl-none me-1 flex-shrink-0'
      : 'dropdown nav-lang-dropdown nav-lang-dropdown--desktop d-none d-xl-block me-2 me-xl-3';

  return `                  <div class="${wrapperClass}">
                     <button class="btn nav-lang-btn btn-sm dropdown-toggle d-inline-flex align-items-center gap-2" type="button" id="${btnId}" data-bs-toggle="dropdown" aria-expanded="false" aria-label="${aria}">
                        <span class="nav-lang-flag-icon">${langFlagSvg(cur.code)}</span><span class="d-none d-sm-inline nav-lang-label">${cur.nativeName}</span><span class="d-sm-none nav-lang-short">${cur.short}</span>
                     </button>
                     <ul class="dropdown-menu dropdown-menu-end nav-lang-menu" aria-labelledby="${btnId}">
${items}
                     </ul>
                  </div>
`;
}
