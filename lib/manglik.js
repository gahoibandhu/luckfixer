// lib/manglik.js — ONE place that decides "is this chart Manglik, and is it cancelled?"
//
// Before v19.2 the app answered this in six different places (yogas, milan, marriage score,
// specialist rules, public checker, AI prompt) and none of them honoured the parihar (cancellation)
// rules properly. Everything now calls analyseManglik().
//
// Input : planets = [{ name:'Mars', sign:'Aries', ... }, ...]  (fact-sheet planets; only name + sign are used)
//         lagnaSign = 'Cancer' (English sign name)
// Output: { status, isManglik, houseFromLagna, parihar[], cautions[], ... }  (see bottom)
//
// STATUS (decided from the LAGNA, the main method):
//   none       Mars is not in a Manglik house from the Lagna
//   full       Manglik house, no parihar found
//   reduced    Manglik house, only ONE moderate parihar found  -> effect is considered lighter
//   cancelled  Manglik house, but a strong parihar (or two moderate ones) exists -> dosha is "bhang"
//
// IMPORTANT — honesty note: the parihar rules below are the commonly quoted set. Schools differ on
// the exact list, on whether the 2nd house counts, and on how many parihar are needed. Everything a
// school could argue about lives in the small TABLES below, so it can be changed in one place.

export const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
export const SIGNS_HI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुम्भ','मीन'];
const PLANET_HI = { Sun:'सूर्य', Moon:'चंद्र', Mercury:'बुध', Venus:'शुक्र', Mars:'मंगल', Jupiter:'गुरु', Saturn:'शनि', Rahu:'राहु', Ketu:'केतु' };

// Houses (counted from the Lagna) in which Mars makes the chart Manglik. Some traditions leave out the 2nd.
export const MANGLIK_HOUSES = [1, 2, 4, 7, 8, 12];

// ── Parihar TABLES (edit here) ───────────────────────────────────────
// 1) Mars in own sign / exalted sign.
const OWN_OR_EXALTED = { Aries: 'own', Scorpio: 'own', Capricorn: 'exalted' };
// 2) Mars in these signs for the given house (commonly quoted exceptions). Moderate strength.
const HOUSE_SIGN_EXCEPTION = { 2: ['Gemini', 'Virgo'], 4: ['Aries', 'Scorpio'], 7: ['Cancer', 'Capricorn'], 8: ['Sagittarius', 'Pisces'], 12: ['Taurus', 'Libra'] };
// 3) Planets sitting in the SAME sign as Mars ("yuti"). Strong = one is enough. Moderate = two are needed.
const YUTI = { Jupiter: 'strong', Moon: 'strong', Mercury: 'moderate', Saturn: 'moderate', Venus: 'moderate' };
// 4) Jupiter looking at Mars (5th, 7th or 9th sign from Jupiter) — strong.
const JUPITER_ASPECT_DIFFS = [4, 6, 8];   // sign distance Jupiter -> Mars for a 5th / 7th / 9th aspect

const idx = (sign) => SIGNS.indexOf(sign);
const houseFrom = (fromSign, marsSign) => {
  const a = idx(fromSign), b = idx(marsSign);
  return a === -1 || b === -1 ? null : ((b - a + 12) % 12) + 1;
};

export function analyseManglik(planets, lagnaSign) {
  const mars = (planets || []).find(p => p.name === 'Mars');
  if (!mars || idx(lagnaSign) === -1 || idx(mars.sign) === -1) return null;
  const sign = mars.sign;
  const signHi = SIGNS_HI[idx(sign)];
  const get = (n) => (planets || []).find(p => p.name === n);

  const houseFromLagna = houseFrom(lagnaSign, sign);
  const moon = get('Moon'), venus = get('Venus');
  const houseFromMoon = moon ? houseFrom(moon.sign, sign) : null;
  const houseFromVenus = venus ? houseFrom(venus.sign, sign) : null;
  const raw = MANGLIK_HOUSES.includes(houseFromLagna);

  const parihar = [];
  const cautions = [];

  if (raw) {
    // 1) own / exalted sign
    const oe = OWN_OR_EXALTED[sign];
    if (oe) {
      parihar.push({ key: 'own_exalted', level: 'strong',
        hi: `मंगल ${oe === 'own' ? 'स्वराशि' : 'उच्च'} (${signHi}) में है`,
        en: `Mars is in ${oe === 'own' ? 'its own sign' : 'its exaltation sign'} (${sign})` });
    } else if ((HOUSE_SIGN_EXCEPTION[houseFromLagna] || []).includes(sign)) {
      // 2) house–sign exception (skipped when own/exalted already counted, to avoid double counting)
      parihar.push({ key: 'house_sign', level: 'moderate',
        hi: `${houseFromLagna}वें भाव में ${signHi} राशि का मंगल — शास्त्रों में गिना जाने वाला अपवाद`,
        en: `Mars in ${sign} in house ${houseFromLagna} — a commonly quoted exception` });
    }
    // 3) yuti (same sign)
    for (const [name, level] of Object.entries(YUTI)) {
      const p = get(name);
      if (p && p.sign === sign) {
        parihar.push({ key: 'yuti_' + name.toLowerCase(), level,
          hi: `मंगल के साथ ${PLANET_HI[name]} की युति`, en: `${name} is conjunct Mars` });
      }
    }
    // 4) Jupiter aspect (only when not already conjunct)
    const jup = get('Jupiter');
    if (jup && jup.sign !== sign) {
      const diff = (idx(sign) - idx(jup.sign) + 12) % 12;
      if (JUPITER_ASPECT_DIFFS.includes(diff)) {
        parihar.push({ key: 'jupiter_drishti', level: 'strong',
          hi: 'मंगल पर गुरु की दृष्टि', en: 'Jupiter aspects Mars' });
      }
    }
  }

  // Cautions (never change the status): Rahu with Mars is the Angarak combination, not a parihar.
  const rahu = get('Rahu');
  if (rahu && rahu.sign === sign) {
    cautions.push({ key: 'angarak',
      hi: 'मंगल के साथ राहु (अंगारक योग) — इसे मांगलिक परिहार नहीं माना जाता, अलग से विचारणीय है',
      en: 'Rahu with Mars (Angarak yoga) — not counted as a parihar; to be judged separately' });
  }

  const strong = parihar.filter(p => p.level === 'strong').length;
  const moderate = parihar.filter(p => p.level === 'moderate').length;
  let status;
  if (!raw) status = 'none';
  else if (strong >= 1 || moderate >= 2) status = 'cancelled';
  else if (moderate === 1) status = 'reduced';
  else status = 'full';

  const list = (lang) => parihar.map(p => p[lang]).join(lang === 'hi' ? '; ' : '; ');
  const h = houseFromLagna;
  const noteHi = {
    none: `मंगल लग्न से ${h}वें भाव में है — इस मुख्य विधि से मांगलिक संकेत नहीं।`,
    full: `मंगल लग्न से ${h}वें भाव (${signHi}) में है और कोई परिहार नहीं मिला — मांगलिक संकेत।`,
    reduced: `मंगल लग्न से ${h}वें भाव में है, पर ${list('hi')} — इसलिए प्रभाव हल्का माना जाता है।`,
    cancelled: `मंगल ${h}वें भाव में मांगलिक स्थिति बनाता, पर ${list('hi')} — इसलिए मांगलिक दोष भंग (परिहार) माना जाता है।`,
  }[status];
  const noteEn = {
    none: `Mars is in house ${h} from the Lagna — no Manglik indication by the main method.`,
    full: `Mars is in house ${h} (${sign}) from the Lagna and no parihar was found — Manglik indication.`,
    reduced: `Mars is in house ${h}, but ${list('en')} — the effect is considered lighter.`,
    cancelled: `Mars in house ${h} would normally make the chart Manglik, but ${list('en')} — the dosha is considered cancelled (parihar).`,
  }[status];

  return {
    status,
    isManglik: status === 'full' || status === 'reduced',   // the "effective" answer other modules should use
    raw,                                                     // Mars in a Manglik house, before any parihar
    houseFromLagna, houseFromMoon, houseFromVenus,
    fromMoon: houseFromMoon ? MANGLIK_HOUSES.includes(houseFromMoon) : null,
    fromVenus: houseFromVenus ? MANGLIK_HOUSES.includes(houseFromVenus) : null,
    sign, signHi,
    parihar, cautions,
    statusHi: { none: 'मांगलिक संकेत नहीं', full: 'मांगलिक', reduced: 'आंशिक (हल्का) मांगलिक', cancelled: 'मांगलिक दोष भंग (परिहार)' }[status],
    statusEn: { none: 'No Manglik indication', full: 'Manglik', reduced: 'Partial (mild) Manglik', cancelled: 'Manglik dosha cancelled (parihar)' }[status],
    noteHi, noteEn,
  };
}
