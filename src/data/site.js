// Single source for business facts (docs/bedrijfsgegevens.md) and route/i18n tables.
export const biz = {
  brand: 'Autosleutel Bijmaken',
  legalName: 'CarKey24',
  kvk: '42155437',
  btw: null, // shortcut: hidden until the user supplies a BTW number
  street: 'Kapelstraat 9c', postal: '1404 HT', city: 'Bussum', country: 'NL',
  phone: '06 11 75 12 31', phoneIntl: '+31611751231',
  whatsapp: 'https://wa.me/31611751231',
  email: 'info@auto-sleutelbijmaken.nl', // placeholder until mailbox exists
  site: 'https://auto-sleutelbijmaken.nl',
  years: 20,
  ga4: 'G-XXXXXXXXXX', // placeholder: analytics stays off until replaced
  gbpReviewUrl: null, // placeholder: Google Business Profile review link
};

export const langs = ['nl', 'en'];

// page key -> path per language ('' = home)
export const paths = {
  home: { nl: '', en: 'en' },
  diensten: { nl: 'diensten', en: 'en/services' },
  kosten: { nl: 'kosten', en: 'en/costs' },
  over: { nl: 'over-ons', en: 'en/about-us' },
  contact: { nl: 'contact', en: 'en/contact' },
  werkgebied: { nl: 'werkgebied', en: 'en/service-areas' },
  merken: { nl: 'merken', en: 'en/brands' },
  bedankt: { nl: 'bedankt', en: 'en/thank-you' },
  privacy: { nl: 'privacyverklaring', en: 'en/privacy-policy' },
  cookies: { nl: 'cookieverklaring', en: 'en/cookie-policy' },
  terms: { nl: 'algemene-voorwaarden', en: 'en/terms-and-conditions' },
};
export const url = (key, lang, slug) => '/' + paths[key][lang] + (slug ? '/' + slug : '');

export const t = {
  nl: {
    htmlLang: 'nl-NL', ogLocale: 'nl_NL',
    nav: { diensten: 'Diensten', over: 'Over ons', werkgebied: 'Werkgebied', merken: 'Merken', contact: 'Contact', kosten: 'Kosten' },
    menu: 'Menu', close: 'Sluiten', skip: 'Naar inhoud',
    call: 'Bel direct', callShort: 'Bel', whatsapp: 'WhatsApp', quote: 'Vraag een prijsopgave aan', check: 'Controleer beschikbaarheid',
    available: '24/7 bereikbaar', home: 'Home', faqTitle: 'Veelgestelde vragen', readMore: 'Lees meer',
    langName: 'Nederlands', otherLang: 'English',
    footer: {
      tagline: 'Reservesleutel of extra autosleutel bijmaken: gesneden en geprogrammeerd voor jouw auto. Op locatie of aan de Kapelstraat in Bussum.',
      disclaimer: 'Autosleutel Bijmaken is niet gelieerd aan de genoemde automerken. Merknamen worden alleen gebruikt om aan te geven voor welke auto\'s wij werken.',
      legal: 'Autosleutel Bijmaken is een handelsnaam van CarKey24', kvk: 'KvK', pages: 'Pagina\'s', info: 'Informatie', contact: 'Contact', cookieSettings: 'Cookie-instellingen',
    },
    cookie: {
      title: 'Cookies', text: 'We gebruiken alleen analytische cookies als je daar toestemming voor geeft. Zonder toestemming meten we niets.',
      accept: 'Accepteren', reject: 'Weigeren', more: 'Cookieverklaring',
    },
  },
  en: {
    htmlLang: 'en', ogLocale: 'en_GB',
    nav: { diensten: 'Services', over: 'About us', werkgebied: 'Service areas', merken: 'Brands', contact: 'Contact', kosten: 'Costs' },
    menu: 'Menu', close: 'Close', skip: 'Skip to content',
    call: 'Call now', callShort: 'Call', whatsapp: 'WhatsApp', quote: 'Request a quote', check: 'Check availability',
    available: 'Available 24/7', home: 'Home', faqTitle: 'Frequently asked questions', readMore: 'Read more',
    langName: 'English', otherLang: 'Nederlands',
    footer: {
      tagline: 'A spare or extra car key, cut and programmed for your car. At your location or at Kapelstraat in Bussum.',
      disclaimer: 'Autosleutel Bijmaken is not affiliated with the car brands mentioned. Brand names are only used to indicate which cars we work on.',
      legal: 'Autosleutel Bijmaken is a trade name of CarKey24', kvk: 'Chamber of Commerce (KvK)', pages: 'Pages', info: 'Information', contact: 'Contact', cookieSettings: 'Cookie settings',
    },
    cookie: {
      title: 'Cookies', text: 'We only use analytics cookies if you allow it. Without your consent we measure nothing.',
      accept: 'Accept', reject: 'Decline', more: 'Cookie policy',
    },
  },
};
