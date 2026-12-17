// lib/nav.js — ONE source for the site navigation: header menus, mobile drawer, bottom tabs, footer, breadcrumbs and search.
// Rule: a link is listed here only when its page is live (nothing "coming soon" in the menu). A new page is added HERE and
// the header, drawer, footer and the search index all pick it up (see lib/search-registry.js and scripts/validate-nav.mjs).
//
// v20.2: the app URLs are /ai-astrologer, /kundli (public), /kundli/create, /kundli/saved, /kundli/matching, /dashboard. The old /chat, /profile, /milan redirect (next.config.js).
// Fields: href · hi/en label · dHi/dEn one-line description (shown in the mega-menu) · tag (optional: the bilingual tag shown under the search result) · login (needs sign-in) · kw (extra search words).

export const MENUS = [
  {
    id: 'kundli', type: 'kundli', hi: 'कुंडली व AI', en: 'Kundli & AI',
    items: [
      { href: '/ai-astrologer', hi: 'AI ज्योतिषी', en: 'AI Astrologer', dHi: 'अपनी कुंडली पर हिंदी या English में सवाल पूछें', dEn: 'Ask about your own chart in Hindi or English', login: true,
        kw: 'ai astrologer ai jyotishi jyotish chat chatbot sawal kundli question' },
      { href: '/kundli', hi: 'कुंडली', en: 'Kundli', dHi: 'जन्म कुंडली, मिलान और उपाय — क्या-क्या मिलता है', dEn: 'Birth chart, matching and remedies — what you get',
        kw: 'janam kundli birth chart horoscope kundli kya hai about kundli' },
      { href: '/kundli/create', hi: 'कुंडली बनाएँ', en: 'Create a Kundli', dHi: 'नाम, जन्म तिथि, समय और स्थान से, एक मिनट में', dEn: 'From name, date, time and place of birth, in a minute', login: true,
        kw: 'create kundli banaye banao make birth chart janam kundli nayi' },
      { href: '/kundli/saved', hi: 'मेरी कुंडलियाँ', en: 'My Kundlis', dHi: 'सेव की हुई कुंडलियाँ, सुधार और AI विश्लेषण', dEn: 'Your saved charts, corrections and AI analysis', login: true,
        kw: 'saved kundlis my kundli meri kundli meri kundliyan kundlian list family profiles rectify' },
      { href: '/kundli/matching', hi: 'कुंडली मिलान', en: 'Kundli Milan', dHi: 'अष्टकूट गुण मिलान और विवाह की जाँच', dEn: 'Ashtakoota matching for marriage', login: true,
        kw: 'kundli matching gun milan ashtakoot marriage vivah shaadi match milan' },
      { href: '/kundli/prashna', hi: 'प्रश्न कुंडली', en: 'Prashna Kundli', dHi: 'एक प्रश्न, उसी क्षण की कुंडली से मार्गदर्शन', dEn: 'One question, read from the chart of the moment you ask', login: true,
        kw: 'prashna kundli prashn kundli horary chart question kundli ask a question prashna lagna jyotish prashna प्रश्न कुंडली प्रश्न ज्योतिष' },
      { href: '/kundli/dasha', hi: 'दशा', en: 'Dasha', dHi: 'महादशा, अंतर्दशा और प्रत्यंतर — तारीखों के साथ', dEn: 'Mahadasha, antardasha and pratyantar, with dates', login: true,
        kw: 'dasha vimshottari mahadasha antardasha pratyantar dasha dasha kaal running dasha दशा महादशा अंतर्दशा विंशोत्तरी' },
      { href: '/kundli/gochar', hi: 'गोचर', en: 'Gochar', dHi: 'मंगल, गुरु, शनि का गोचर आपकी राशि से', dEn: 'Transits of Mars, Jupiter and Saturn from your Moon sign', login: true,
        kw: 'gochar transit transits gochar phal saturn shani jupiter guru mars mangal gochar from moon गोचर गोचर फल' },
      { href: '/remedies', hi: 'मेरे उपाय', en: 'My remedies', dHi: 'सुझाए गए उपायों का ट्रैकर', dEn: 'Track the remedies you were given', login: true,
        kw: 'upay remedies tracker' },
    ],
  },
  {
    id: 'panchang', type: 'panchang', hi: 'पंचांग व कैलेंडर', en: 'Panchang & Calendar',
    items: [
      { href: '/panchang', hi: 'आज का पंचांग', en: "Today's Panchang", dHi: 'तिथि, नक्षत्र, योग, राहुकाल, सूर्योदय — अपने शहर के लिए', dEn: 'Tithi, nakshatra, yoga, Rahu Kaal, sunrise for your city',
        kw: 'panchang panchag tithi nakshatra yog karan rahu kaal rahukaal choghadiya chaughadiya muhurat abhijit sunrise sunset aaj ka panchang daily' },
      { href: '/calendar', hi: 'हिंदू कैलेंडर', en: 'Hindu Calendar', dHi: 'पूरे महीने की तिथियाँ एक नज़र में', dEn: 'A whole month of tithis at a glance',
        kw: 'hindu calendar hindi calendar month tithi calendar' },
      { href: '/vrat-calendar', hi: 'व्रत कैलेंडर', en: 'Vrat Calendar', dHi: 'इस साल के सभी व्रत और तिथियाँ', dEn: 'All fasts and their dates this year',
        kw: 'vrat calendar fasting dates upvas' },
      { href: '/muhurat', hi: 'शुभ मुहूर्त', en: 'Shubh Muhurat', dHi: 'आज के शुभ समय: अभिजित और अच्छे चौघड़िया, राहुकाल छोड़कर', dEn: 'Good times today: Abhijit and the favourable choghadiyas, outside Rahu Kaal',
        kw: 'muhurat shubh muhurat aaj ka muhurat auspicious time abhijit muhurta good time today shubh samay मुहूर्त शुभ समय' },
      { href: '/rahu-kaal', hi: 'राहुकाल', en: 'Rahu Kaal', dHi: 'आज का राहुकाल, यमगण्ड और गुलिक — अपने शहर के लिए', dEn: 'Todays Rahu Kaal, Yamaganda and Gulika for your city',
        kw: 'rahu kaal rahukaal rahu kal rahu kalam rahukalam aaj ka rahukaal today राहुकाल राहु काल yamaganda gulika' },
      { href: '/choghadiya', hi: 'चौघड़िया', en: 'Choghadiya', dHi: 'दिन का चौघड़िया: शुभ, अमृत, लाभ, चल, रोग, काल, उद्वेग', dEn: 'Day choghadiya: Shubh, Amrit, Labh, Chal, Rog, Kaal, Udveg',
        kw: 'choghadiya chaughadiya chogadiya aaj ka choghadiya today amrit shubh labh चौघड़िया चौघड़िया मुहूर्त' },
      { href: '/aaj-ka-upay', hi: 'आज का उपाय', en: "Today's remedy", dHi: 'आज के वार के हिसाब से एक सरल उपाय', dEn: 'One simple remedy for today',
        kw: 'aaj ka upay daily remedy upaay' },
    ],
  },
  {
    id: 'rashifal', type: 'tool', hi: 'राशिफल व टूल', en: 'Rashifal & Tools',
    items: [
      { href: '/rashifal', hi: 'आज का राशिफल', en: "Today's Horoscope", dHi: '12 राशियों का रोज़ का राशिफल', dEn: 'Daily horoscope for all 12 signs',
        kw: 'rashifal horoscope daily rashi fal aaj ka rashifal' },
      { href: '/rashi', hi: 'राशि गाइड', en: 'Rashi guide', dHi: 'हर राशि का स्वभाव, स्वामी और विशेषताएँ', dEn: 'Nature, ruler and traits of each sign',
        kw: 'rashi guide zodiac signs 12 rashi swami lord' },
      { href: '/meri-rashi', hi: 'मेरी राशि', en: 'My Rashi', dHi: 'जन्म की जानकारी से अपनी चंद्र राशि जानें', dEn: 'Find your Moon sign from birth details',
        kw: 'meri rashi find my rashi moon sign chandra rashi nakshatra janm rashi' },
      { href: '/moolank', hi: 'अंक ज्योतिष', en: 'Numerology', dHi: 'मूलांक, भाग्यांक और लो शू ग्रिड', dEn: 'Moolank, Bhagyank and the Lo Shu grid',
        kw: 'numerology ank jyotish moolank mulank bhagyank lo shu grid loshu birth number' },
      { href: '/sade-sati', hi: 'साढ़े साती', en: 'Sade Sati', dHi: 'शनि की साढ़े साती और ढैया की जाँच', dEn: 'Check Saturn’s Sade Sati and Dhaiya',
        kw: 'sade sati sadesati saadhe saati dhaiya shani saturn' },
      { href: '/kundli-milan', hi: 'मुफ़्त गुण मिलान', en: 'Free Gun Milan', dHi: 'शादी के लिए 36 गुण मिलान', dEn: '36 Guna matching for marriage',
        kw: 'kundli milan matching gun milan guna marriage' },
      { href: '/manglik', hi: 'मांगलिक जाँच', en: 'Manglik check', dHi: 'मंगल दोष की जाँच', dEn: 'Check for Mangal dosha',
        kw: 'manglik mangal dosh mangli kuja dosha mars' },
      { href: '/tools', hi: 'सभी मुफ़्त टूल', en: 'All free tools', dHi: 'सारे टूल एक जगह', dEn: 'Every free tool in one place',
        kw: 'free tools all tools' },
    ],
  },
  {
    id: 'vrat', type: 'vrat', hi: 'व्रत व त्योहार', en: 'Vrat & Tyohar',
    items: [
      { href: '/vrat-katha', hi: 'व्रत कथा संग्रह', en: 'Vrat Katha Sangrah', dHi: '51 व्रत-पर्व की कथाएँ, पूजा विधि और फल सहित', dEn: '51 vrat and festival kathas, with puja vidhi and fruit',
        kw: 'vrat katha sangrah vrat katha katha sangrah somvar vrat katha shanivar santoshi mata vaibhav lakshmi satyanarayan karwa chauth ahoi ashtami diwali janmashtami mahashivratri व्रत कथा कथा संग्रह' },
      { href: '/vrat', hi: 'व्रत विधि व कथा', en: 'Vrat vidhi & katha', dHi: 'पूजा विधि और व्रत कथा', dEn: 'Pooja vidhi and vrat katha',
        kw: 'vrat katha vidhi puja pooja fasting' },
      { href: '/ekadashi', hi: 'एकादशी', en: 'Ekadashi', dHi: 'हर एकादशी की तिथि, पारण और कथा', dEn: 'Date, parana and katha of every Ekadashi',
        kw: 'ekadashi ekadasi parana' },
      { href: '/purnima', hi: 'पूर्णिमा', en: 'Purnima', dHi: 'पूर्णिमा की तिथियाँ और व्रत', dEn: 'Purnima dates and vrat',
        kw: 'purnima poornima full moon' },
      { href: '/amavasya', hi: 'अमावस्या', en: 'Amavasya', dHi: 'अमावस्या की तिथियाँ', dEn: 'Amavasya dates',
        kw: 'amavasya amavas new moon' },
      { href: '/pradosh', hi: 'प्रदोष व्रत', en: 'Pradosh Vrat', dHi: 'प्रदोष की तिथियाँ और कथा', dEn: 'Pradosh dates and katha',
        kw: 'pradosh pradosham trayodashi' },
      { href: '/sankashti', hi: 'संकष्टी चतुर्थी', en: 'Sankashti Chaturthi', dHi: 'गणेश जी का व्रत, चंद्रोदय के समय सहित', dEn: 'Ganesh vrat with moonrise timing',
        kw: 'sankashti chaturthi ganesh angarki' },
      { href: '/tyohar', hi: 'त्योहार', en: 'Festivals', dHi: 'सभी प्रमुख त्योहार, कथा और पूजा विधि', dEn: 'Major festivals with katha and puja vidhi',
        kw: 'tyohar festivals diwali holi navratri janmashtami' },
    ],
  },
  {
    id: 'bhakti', type: 'bhakti', hi: 'भक्ति व ग्रंथ', en: 'Bhakti & Granth',
    // v20.2.1: the two prashnavalis sit together, first, under their own heading (sec); texts and scriptures follow.
    items: [
      { sec: { hi: 'श्रद्धा से मार्गदर्शन', en: 'Guidance through faith' }, type: 'guidance',
        href: '/ram-shalaka', hi: 'राम शलाका', en: 'Ram Shalaka',
        dHi: 'रामचरितमानस से मार्गदर्शन: प्रश्न रखें, उत्तर पाएँ', dEn: 'Guidance from Ramcharitmanas: ask a question, get an answer',
        tag: 'रामचरितमानस से मार्गदर्शन · Guidance from Ramcharitmanas',   // shown in both languages under the search result
        kw: 'ram shalaka ram shalaka prashnavali ram prashnavali ramcharitmanas ram charit manas ramayan guidance from ramcharitmanas ramcharitmanas se margdarshan margdarshan guidance tulsidas chaupai ram ji ka jawab ram prashna online रामचरितमानस से मार्गदर्शन रामचरितमानस राम शलाका राम प्रश्नावली चौपाई तुलसीदास मार्गदर्शन' },
      { sec: { hi: 'श्रद्धा से मार्गदर्शन', en: 'Guidance through faith' }, type: 'guidance',
        href: '/hanuman-prashnavali', hi: 'हनुमान प्रश्नावली', en: 'Hanuman Prashnavali',
        dHi: 'हनुमान जी से मार्गदर्शन: 49 अंकों का चक्र', dEn: 'Guidance from Hanuman Ji: the 49-number chakra',
        tag: 'हनुमान जी से मार्गदर्शन · Guidance from Hanuman Ji',
        kw: 'hanuman prashnavali hanuman prashnawali hanuman prashn hanuman ji guidance guidance from hanuman ji hanuman trikon hanuman chakra 49 ank ka chakra hanuman ji se margdarshan chalisa prashna bajrang bali hanuman ji ka jawab हनुमान प्रश्नावली हनुमान जी से मार्गदर्शन हनुमान चक्र हनुमान त्रिकोण' },
      { sec: { hi: 'पाठ व ग्रंथ', en: 'Texts & scriptures' },
        href: '/chalisa', hi: 'चालीसा', en: 'Chalisa', dHi: 'हनुमान चालीसा सहित सभी चालीसा, पूरा पाठ', dEn: 'Hanuman Chalisa and every other chalisa, full text',
        kw: 'chalisa chalisa path hanuman chalisa shiv chalisa durga chalisa चालीसा हनुमान चालीसा' },
      { sec: { hi: 'पाठ व ग्रंथ', en: 'Texts & scriptures' },
        href: '/aarti', hi: 'आरती', en: 'Aarti', dHi: 'प्रमुख आरतियाँ, पूरा पाठ', dEn: 'Major aartis with full text',
        kw: 'aarti arti aarti sangrah om jai jagdish hare ganesh aarti shiv aarti आरती' },
      { sec: { hi: 'पाठ व ग्रंथ', en: 'Texts & scriptures' },
        href: '/mantra-stotra', hi: 'मंत्र-स्तोत्र', en: 'Mantras & Stotras', dHi: 'मंत्र, स्तोत्र और अष्टक', dEn: 'Mantras, stotras and ashtakams',
        kw: 'mantra stotra ashtakam shlok jaap' },
      { sec: { hi: 'पाठ व ग्रंथ', en: 'Texts & scriptures' },
        href: '/gita-shlok', hi: 'आज का गीता श्लोक', en: 'Gita verse of the day', dHi: 'रोज़ एक श्लोक, सरल अर्थ के साथ', dEn: 'One verse a day with a simple meaning',
        kw: 'gita geeta bhagavad gita shlok sloka verse' },
    ],
  },
];

// Informational pages (footer + search). `login` pages are left out of the public footer.
export const PAGES = [
  { href: '/about',      hi: 'हमारे बारे में', en: 'About',            kw: 'about us hamare bare mein how it works' },
  { href: '/contact',    hi: 'संपर्क करें',    en: 'Contact',          kw: 'contact us support email help sampark' },
  { href: '/faq',        hi: 'अक्सर पूछे सवाल', en: 'FAQs',            kw: 'faq questions answers help' },
  { href: '/privacy',    hi: 'प्राइवेसी पॉलिसी',  en: 'Privacy',          kw: 'privacy policy data gopniyata' },
  { href: '/terms',      hi: 'नियम व शर्तें',   en: 'Terms',            kw: 'terms conditions niyam sharten' },
  { href: '/disclaimer', hi: 'अस्वीकरण',       en: 'Disclaimer',       kw: 'disclaimer advice astrology guidance' },
  { href: '/search',     hi: 'खोजें',          en: 'Search',           kw: 'search khoj khojen find everything chalisa aarti katha vidhi' },
];

// The signed-in person's pages (not in the public menus or footer; they are here so search, breadcrumbs and the drawer know them).
export const ACCOUNT = [
  { href: '/dashboard', hi: 'मेरा अकाउंट', en: 'My account', login: true, kw: 'my account dashboard profile mera khata khata account' },
  { href: '/dashboard/chats', hi: 'मेरी बातचीत', en: 'My chats', login: true, kw: 'my chats chat history baatcheet purani chat' },
  { href: '/dashboard/settings', hi: 'सेटिंग्स', en: 'Settings', login: true, kw: 'settings profile name mobile language reminders download my data delete account सेटिंग्स प्रोफाइल' },
];

// Footer columns, by href (labels come from MENUS / PAGES above, so a label is written once).
export const FOOTER = [
  { hi: 'ज्योतिष', en: 'Astrology', hrefs: ['/ai-astrologer', '/kundli', '/kundli/create', '/kundli/matching', '/kundli/prashna', '/kundli/dasha', '/kundli/gochar', '/rashifal', '/rashi', '/meri-rashi', '/moolank', '/sade-sati', '/manglik'] },
  { hi: 'पंचांग', en: 'Panchang', hrefs: ['/panchang', '/muhurat', '/rahu-kaal', '/choghadiya', '/calendar', '/vrat-calendar', '/tyohar', '/ekadashi', '/aaj-ka-upay'] },
  { hi: 'भक्ति', en: 'Bhakti', hrefs: ['/ram-shalaka', '/hanuman-prashnavali', '/chalisa', '/aarti', '/mantra-stotra', '/vrat-katha', '/vrat', '/gita-shlok'] },
  { hi: 'AstroBharat', en: 'AstroBharat', hrefs: ['/about', '/contact', '/faq', '/privacy', '/terms', '/disclaimer'] },
];

// Bottom tab bar (mobile). `menu` opens the drawer; `ai` is the centre button.
export const TABS = [
  { id: 'home',     href: '/',         hi: 'होम',     en: 'Home' },
  { id: 'panchang', href: '/panchang', hi: 'पंचांग',  en: 'Panchang' },
  { id: 'ai',       href: '/ai-astrologer', hi: 'AI',  en: 'AI', center: true, login: true },
  // signed out: the public Kundli page; signed in: straight to the saved kundlis
  { id: 'kundli',   href: '/kundli',   authedHref: '/kundli/saved', hi: 'कुंडली', en: 'Kundli' },
  { id: 'menu',     href: null,        hi: 'मेनू',     en: 'Menu' },
];

export const ALL_ITEMS = [...MENUS.flatMap(m => m.items.map(i => ({ ...i, group: m.id, type: i.type || m.type }))), ...PAGES.map(p => ({ ...p, group: 'page', type: 'page' })), ...ACCOUNT.map(p => ({ ...p, group: 'account', type: 'page' }))];
export const itemByHref = (href) => ALL_ITEMS.find(i => i.href === href) || null;

// Pages that draw the public shell (header + footer) themselves. Every other page is an "app" page: it gets the same header from
// <AppTopBar/> instead. Keep in step with the routes: scripts/validate-nav.mjs checks this list against the code.
// Exact paths that draw the shell although the pages below them are app pages (/kundli is a public page; /kundli/saved etc. need sign-in).
export const SHELL_EXACT = ['/kundli'];
export const SHELL_PREFIXES = ['/aaj-ka-upay', '/aarti', '/about', '/amavasya', '/calendar', '/chalisa', '/choghadiya', '/contact', '/disclaimer', '/ekadashi', '/faq', '/gita-shlok', '/hanuman-prashnavali',
  '/kundli-milan', '/manglik', '/mantra-stotra', '/meri-rashi', '/moolank', '/muhurat', '/panchang', '/pradosh', '/privacy', '/purnima', '/rahu-kaal', '/ram-shalaka', '/rashi', '/rashifal', '/sade-sati',
  '/sankashti', '/search', '/terms', '/tools', '/tyohar', '/vrat-calendar', '/vrat-katha', '/vrat'];
const under = (p, x) => p === x || p.startsWith(x + '/');
export const isShellPath = (p) => p === '/' || SHELL_EXACT.includes(p) || SHELL_PREFIXES.some(x => under(p, x));

// Sign-in link that brings the visitor back to the page they wanted (login reads ?next=; it only accepts paths on this site).
export const loginUrl = (path) => `/login?next=${encodeURIComponent(path)}`;

// Same, for the page the visitor is on right now (browser only): used by pages that find there is no session.
export const loginUrlHere = () => loginUrl(typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/');

// Where to go after sign-in. Accepts only a path on this site ("/x", never "//x", "/\\x" or "https://…"), never the login page itself.
export const AFTER_LOGIN = '/ai-astrologer';
export function safeNext(next, fallback = AFTER_LOGIN) {
  if (typeof next !== 'string' || next.length > 300) return fallback;
  if (!next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\') || /[\u0000-\u001f]/.test(next)) return fallback;
  if (next === '/login' || next.startsWith('/login?') || next.startsWith('/login/') || next.startsWith('/auth/')) return fallback;
  return next;
}
// the page asked for before the Google round trip (set by the login page, read and cleared by /auth/callback)
export const NEXT_COOKIE = 'ab_next';

// Section a path belongs to, for breadcrumbs: '/vrat/somnath-pradosh' -> the '/vrat' item.
export function sectionOf(pathname) {
  const seg = '/' + String(pathname || '/').split('/').filter(Boolean)[0];
  return seg === '/' ? null : itemByHref(seg);
}
