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
// STATUS (decided from the LAGNA, the main method) — named flags, no invented numbers:
//   none             Mars is not in a Manglik house from the Lagna
//   full             Manglik house (1, 4, 7, 8, 12), no parihar found
//   partial          'अंशिक मांगलिक (Low Impact)': Mars in the 2nd house (owner decision: only partial), or one moderate parihar
//   guru_controlled  'मांगलिक — गुरु दृष्टि/युति से नियंत्रित': Jupiter sits with Mars or aspects it (owner decision: Guru is the strongest remover of the dosha,
//                    shown as its own named flag; set GURU_PARIHAR_CANCELS = true to treat it as a full cancellation instead)
//   cancelled        Manglik house, but another strong parihar (own/exalted sign, Moon with Mars) or two moderate ones exist -> dosha is "bhang"
//
// IMPORTANT — honesty note: the parihar rules below are the commonly quoted set. Schools differ on
// the exact list, on whether the 2nd house counts, and on how many parihar are needed. Everything a
// school could argue about lives in the small TABLES below, so it can be changed in one place.

export const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
export const SIGNS_HI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुम्भ','मीन'];
const PLANET_HI = { Sun:'सूर्य', Moon:'चंद्र', Mercury:'बुध', Venus:'शुक्र', Mars:'मंगल', Jupiter:'गुरु', Saturn:'शनि', Rahu:'राहु', Ketu:'केतु' };

// Houses (counted from the Lagna) in which Mars makes the chart Manglik. Some traditions leave out the 2nd.
export const MANGLIK_HOUSES = [1, 2, 4, 7, 8, 12];
export const PARTIAL_HOUSES = [2];            // owner decision (Dec 2026): Mars in the 2nd house counts only as partial
export const GURU_PARIHAR_CANCELS = false;     // false: Jupiter's yuti/drishti = 'guru_controlled' flag; true: = 'cancelled'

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

  const isJup = (p) => p.key === 'yuti_jupiter' || p.key === 'jupiter_drishti';
  const strongOther = parihar.filter(p => p.level === 'strong' && !isJup(p)).length;
  const jup = parihar.find(isJup);
  const moderate = parihar.filter(p => p.level === 'moderate').length;
  let status;
  if (!raw) status = 'none';
  else if (strongOther >= 1 || moderate >= 2) status = 'cancelled';
  else if (jup) status = GURU_PARIHAR_CANCELS ? 'cancelled' : 'guru_controlled';
  else if (PARTIAL_HOUSES.includes(houseFromLagna) || moderate === 1) status = 'partial';
  else status = 'full';

  const list = (lang) => parihar.map(p => p[lang]).join('; ');
  const h = houseFromLagna;
  const guruWordHi = jup && jup.key === 'jupiter_drishti' ? 'गुरु दृष्टि' : 'गुरु युति';
  const guruWordEn = jup && jup.key === 'jupiter_drishti' ? "Jupiter's aspect" : 'Jupiter conjunction';
  const labelHi = { none: 'मांगलिक संकेत नहीं', full: 'मांगलिक', partial: 'अंशिक मांगलिक (Low Impact)', guru_controlled: `मांगलिक — ${guruWordHi} से नियंत्रित`, cancelled: 'मांगलिक दोष भंग (परिहार)' }[status];
  const labelEn = { none: 'No Manglik indication', full: 'Manglik', partial: 'Partial Manglik (Low Impact)', guru_controlled: `Manglik — controlled by ${guruWordEn}`, cancelled: 'Manglik dosha cancelled (parihar)' }[status];
  const why2 = h === 2 && !jup && moderate === 0;
  const noteHi = {
    none: `मंगल लग्न से ${h}वें भाव में है — इस मुख्य विधि से मांगलिक संकेत नहीं।`,
    full: `मंगल लग्न से ${h}वें भाव (${signHi}) में है और कोई परिहार नहीं मिला — मांगलिक संकेत।`,
    partial: why2 ? `मंगल लग्न से 2रे भाव में है — परंपरा में इसे केवल अंशिक (हल्का) मांगलिक माना जाता है।` : `मंगल लग्न से ${h}वें भाव में है, पर ${list('hi')} — इसलिए प्रभाव अंशिक (हल्का) माना जाता है।`,
    guru_controlled: `मंगल लग्न से ${h}वें भाव में है, पर ${list('hi')} — ज्योतिष में गुरु को इस दोष का सबसे बड़ा निवारक माना गया है, इसलिए प्रभाव नियंत्रित (हल्का) रहता है।`,
    cancelled: `मंगल ${h}वें भाव में मांगलिक स्थिति बनाता, पर ${list('hi')} — इसलिए मांगलिक दोष भंग (परिहार) माना जाता है।`,
  }[status];
  const noteEn = {
    none: `Mars is in house ${h} from the Lagna — no Manglik indication by the main method.`,
    full: `Mars is in house ${h} (${sign}) from the Lagna and no parihar was found — Manglik indication.`,
    partial: why2 ? 'Mars is in the 2nd house from the Lagna — traditionally only a partial (mild) Manglik.' : `Mars is in house ${h}, but ${list('en')} — the effect is considered partial (mild).`,
    guru_controlled: `Mars is in house ${h}, but ${list('en')} — Jupiter is regarded as the strongest remover of this dosha, so the effect stays controlled (mild).`,
    cancelled: `Mars in house ${h} would normally make the chart Manglik, but ${list('en')} — the dosha is considered cancelled (parihar).`,
  }[status];
  const weight = { none: 0, cancelled: 0, full: 2, partial: 1, guru_controlled: 1 }[status];

  return {
    status,
    weight,                                                    // 2 = full, 1 = mild (partial / guru-controlled), 0 = none / cancelled
    isManglik: weight > 0,                                     // the "effective" answer other modules should use
    raw,                                                       // Mars in a Manglik house, before any parihar
    houseFromLagna, houseFromMoon, houseFromVenus,
    fromMoon: houseFromMoon ? MANGLIK_HOUSES.includes(houseFromMoon) : null,
    fromVenus: houseFromVenus ? MANGLIK_HOUSES.includes(houseFromVenus) : null,
    sign, signHi,
    parihar, cautions,
    statusHi: labelHi, statusEn: labelEn,
    noteHi, noteEn,
  };
}
