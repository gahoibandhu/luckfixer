// lib/prashna.js — Prashna Kundli (horary chart) rules. Pure functions: no network, no AI, no database. v20.4.
//
// The chart is cast for the moment the question is asked and the place it is asked from (the same engine as a birth chart; see app/api/prashna).
// What this file does is read that chart with a SMALL set of widely taught, named rules and report each one as a flag:
//   good = supports the matter · caution = a difficulty or delay · info = how the result is likely to unfold.
// There is no hidden score. The counts shown to the person are simply "how many good flags / how many caution flags".
// The AI only explains these flags in plain words (it is told not to add rules of its own); if it is unavailable the flags are still shown.
//
// Rules used (each is one flag; the id is stable and is what the AI is given):
//   lagna_lord_house   the lord of the Prashna Lagna (the asker): kendra / trikona = steady, 6-8-12 = strained
//   karya_lord_house   the lord of the house of the matter (see CATEGORIES): same reading
//   lords_link         the two lords together in one house, or facing each other (7th from each other) = the matter and the asker connect
//   moon_house         the Moon (mind, the question itself): kendra / trikona / 11 = supportive, 6-8-12 = restless or obstructed
//   moon_dignity       Moon in its own or exalted sign = clear; debilitated = unsettled
//   moon_company       Moon joined by Saturn, Mars, Rahu or Ketu in one sign = clouded
//   moon_phase         waxing Moon = growth, favourable for beginnings; the darkest days of the waning Moon = caution
//   benefic_in_karya   Jupiter / Venus / (unafflicted) Mercury in the house of the matter or in the lagna
//   malefic_in_karya   Saturn / Mars / Rahu / Ketu in the house of the matter
//   karya_lord_state   the lord of the matter retrograde (delay, revisit) or combust (weakened)
//   lagna_nature       movable lagna = quick result, fixed = slow and lasting, dual = mixed (info only)

export const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
export const SIGNS_HI = ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'];
const PLANET_HI = { Sun: 'सूर्य', Moon: 'चंद्र', Mars: 'मंगल', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु' };

// the house that stands for the matter (main) and the houses that support it
export const CATEGORIES = [
  { key: 'career',   hi: 'नौकरी / करियर', en: 'Job / career', house: 10, support: [6, 11] },
  { key: 'marriage', hi: 'विवाह / रिश्ता', en: 'Marriage / relationship', house: 7, support: [2, 11] },
  { key: 'money',    hi: 'धन / व्यापार', en: 'Money / business', house: 2, support: [11] },
  { key: 'health',   hi: 'स्वास्थ्य', en: 'Health', house: 6, support: [1] },
  { key: 'property', hi: 'घर / भूमि / वाहन', en: 'Home / land / vehicle', house: 4, support: [11] },
  { key: 'education', hi: 'पढ़ाई', en: 'Education', house: 5, support: [4, 9] },
  { key: 'children', hi: 'संतान', en: 'Children', house: 5, support: [11] },
  { key: 'travel',   hi: 'यात्रा / विदेश', en: 'Travel / abroad', house: 12, support: [3, 9] },
  { key: 'legal',    hi: 'विवाद / मुकदमा', en: 'Dispute / legal matter', house: 6, support: [7] },
  { key: 'general',  hi: 'कोई और बात', en: 'Something else', house: 11, support: [] },
];
export const categoryByKey = (k) => CATEGORIES.find(c => c.key === k) || null;

const KENDRA = [1, 4, 7, 10], TRIKONA = [5, 9], DUSTHANA = [6, 8, 12];
const MOVABLE = ['Aries', 'Cancer', 'Libra', 'Capricorn'], FIXED = ['Taurus', 'Leo', 'Scorpio', 'Aquarius'];
const BENEFIC = ['Jupiter', 'Venus'], MALEFIC = ['Saturn', 'Mars', 'Rahu', 'Ketu'];
const planet = (fs, name) => (fs.planets || []).find(p => p.name === name) || null;
const hi = (name) => PLANET_HI[name] || name;
const ord = (n) => `${n}`;

/** factSheet: the object from buildFactSheet(); category: a key of CATEGORIES.  Returns the reading (plain data, safe to store as JSON). */
export function evaluatePrashna(fs, categoryKey) {
  const cat = categoryByKey(categoryKey) || categoryByKey('general');
  if (!fs?.lagna?.sign || !fs.houseLords || !Array.isArray(fs.planets)) throw new Error('chart incomplete');
  const flags = [];
  const add = (id, polarity, h, e) => flags.push({ id, polarity, hi: h, en: e });

  const lagnaSign = fs.lagna.sign;
  const li = SIGNS.indexOf(lagnaSign);
  const lagnaLordName = fs.houseLords[1]?.lord;
  const karyaLordName = fs.houseLords[cat.house]?.lord;
  const lagnaLord = planet(fs, lagnaLordName);
  const karyaLord = planet(fs, karyaLordName);
  const moon = planet(fs, 'Moon');
  const sun = planet(fs, 'Sun');

  // 1. the asker's lord
  if (lagnaLord?.house) {
    const h = lagnaLord.house;
    if (KENDRA.includes(h) || TRIKONA.includes(h)) add('lagna_lord_house', 'good', `प्रश्न-लग्न के स्वामी ${hi(lagnaLordName)} ${h}वें भाव में हैं (केंद्र/त्रिकोण): आपकी स्थिति सुदृढ़ है।`, `The lord of the Prashna Lagna, ${lagnaLordName}, is in house ${h} (a kendra or trikona): your own footing is steady.`);
    else if (DUSTHANA.includes(h)) add('lagna_lord_house', 'caution', `प्रश्न-लग्न के स्वामी ${hi(lagnaLordName)} ${h}वें भाव में हैं (6/8/12): आपके प्रयास में थकान या रुकावट आ सकती है।`, `The lord of the Prashna Lagna, ${lagnaLordName}, is in house ${h} (6, 8 or 12): effort may feel tiring or obstructed.`);
  }
  // 2. the matter's lord
  if (karyaLord?.house) {
    const h = karyaLord.house;
    if (KENDRA.includes(h) || TRIKONA.includes(h) || h === 11) add('karya_lord_house', 'good', `विषय के भाव (${cat.house}वें) के स्वामी ${hi(karyaLordName)} ${h}वें भाव में हैं: बात को सहारा मिलता है।`, `The lord of the matter’s house (${cat.house}), ${karyaLordName}, is in house ${h}: the matter has support.`);
    else if (DUSTHANA.includes(h)) add('karya_lord_house', 'caution', `विषय के भाव (${cat.house}वें) के स्वामी ${hi(karyaLordName)} ${h}वें भाव में हैं (6/8/12): बात में बाधा या देरी के संकेत हैं।`, `The lord of the matter’s house (${cat.house}), ${karyaLordName}, is in house ${h} (6, 8 or 12): signs of obstacles or delay.`);
  }
  // 3. the two lords
  if (lagnaLord?.house && karyaLord?.house && lagnaLordName !== karyaLordName) {
    const a = lagnaLord.house, b = karyaLord.house;
    if (a === b) add('lords_link', 'good', `आपका लग्नेश और विषय का स्वामी एक ही भाव (${a}) में हैं: आप और आपकी बात जुड़ते हैं।`, `The lord of the lagna and the lord of the matter sit in the same house (${a}): you and the matter connect.`);
    else if (((a - b + 12) % 12) === 6) add('lords_link', 'good', 'आपका लग्नेश और विषय का स्वामी आमने-सामने (7वीं दृष्टि) हैं: दोनों का संबंध बनता है।', 'The lord of the lagna and the lord of the matter face each other (7th aspect): they are connected.');
  }
  // 4-7. the Moon
  if (moon?.house) {
    const h = moon.house;
    if (KENDRA.includes(h) || TRIKONA.includes(h) || h === 11) add('moon_house', 'good', `चंद्रमा ${h}वें भाव में है: प्रश्न के समय मन और स्थिति अनुकूल है।`, `The Moon is in house ${h}: the mind and the moment favour the question.`);
    else if (DUSTHANA.includes(h)) add('moon_house', 'caution', `चंद्रमा ${h}वें भाव (6/8/12) में है: मन अस्थिर या बात में रुकावट के संकेत।`, `The Moon is in house ${h} (6, 8 or 12): a restless mind or a hindered matter.`);
    if (moon.dignity === 'exalted' || moon.dignity === 'own') add('moon_dignity', 'good', 'चंद्रमा अपनी या उच्च राशि में है: बात साफ़ और स्पष्ट है।', 'The Moon is in its own or exalted sign: the matter is clear.');
    else if (moon.dignity === 'debilitated') add('moon_dignity', 'caution', 'चंद्रमा नीच राशि में है: मन में असमंजस या अनिश्चितता।', 'The Moon is debilitated: doubt or uncertainty.');
    const company = (fs.planets || []).filter(p => MALEFIC.includes(p.name) && p.sign === moon.sign).map(p => p.name);
    if (company.length) add('moon_company', 'caution', `चंद्रमा के साथ ${company.map(hi).join(', ')} एक ही राशि में हैं: मन पर दबाव या धुंध।`, `The Moon shares its sign with ${company.join(', ')}: pressure or a cloud over the question.`);
    if (sun && typeof moon.degree === 'number' && typeof sun.degree === 'number') {
      const elong = (moon.degree - sun.degree + 360) % 360;
      if (elong < 180) add('moon_phase', 'good', 'चंद्रमा शुक्ल पक्ष की ओर बढ़ रहा है (बढ़ता चंद्र): शुरुआत और वृद्धि के लिए अनुकूल।', 'The Moon is waxing: favourable for beginnings and growth.');
      else if (elong >= 330) add('moon_phase', 'caution', 'चंद्रमा अमावस्या के निकट क्षीण है: बात में धीमापन।', 'The Moon is very faint near the new moon: things move slowly.');
    }
  }
  // 8-9. planets in the house of the matter (and the lagna for benefics)
  const inKarya = (fs.planets || []).filter(p => p.house === cat.house);
  const inLagna = (fs.planets || []).filter(p => p.house === 1);
  const benefics = [...inKarya.filter(p => BENEFIC.includes(p.name) || (p.name === 'Mercury' && !p.combust && !inKarya.some(q => MALEFIC.includes(q.name)))),
                    ...inLagna.filter(p => BENEFIC.includes(p.name))].map(p => p.name);
  const uniq = (a) => [...new Set(a)];
  if (benefics.length) add('benefic_in_karya', 'good', `शुभ ग्रह (${uniq(benefics).map(hi).join(', ')}) विषय के भाव या लग्न में हैं: सहायता और अच्छे संकेत।`, `Benefic planets (${uniq(benefics).join(', ')}) are in the house of the matter or in the lagna: help and good signs.`);
  const malefics = inKarya.filter(p => MALEFIC.includes(p.name)).map(p => p.name);
  if (malefics.length) add('malefic_in_karya', 'caution', `${malefics.map(hi).join(', ')} विषय के भाव (${cat.house}वें) में हैं: कठिनाई या देरी की संभावना।`, `${malefics.join(', ')} sit in the house of the matter (${cat.house}): possible difficulty or delay.`);
  // 10. state of the matter's lord
  if (karyaLord) {
    if (karyaLord.retro && !['Rahu', 'Ketu'].includes(karyaLordName)) add('karya_lord_state', 'caution', `विषय के स्वामी ${hi(karyaLordName)} वक्री हैं: देरी या दोबारा विचार की स्थिति।`, `The lord of the matter, ${karyaLordName}, is retrograde: delay or a second look.`);
    if (karyaLord.combust) add('karya_lord_state', 'caution', `विषय के स्वामी ${hi(karyaLordName)} अस्त हैं: बल कम है।`, `The lord of the matter, ${karyaLordName}, is combust: it is weakened.`);
  }
  // 11. nature of the lagna (info only)
  const nature = MOVABLE.includes(lagnaSign) ? 'movable' : FIXED.includes(lagnaSign) ? 'fixed' : 'dual';
  add('lagna_nature', 'info',
    nature === 'movable' ? 'चर लग्न: नतीजा जल्दी और बदलाव के साथ आ सकता है।' : nature === 'fixed' ? 'स्थिर लग्न: नतीजा देर से, पर टिकाऊ हो सकता है।' : 'द्विस्वभाव लग्न: नतीजा मिला-जुला हो सकता है; दो रास्ते खुले रहते हैं।',
    nature === 'movable' ? 'Movable lagna: the result can come quickly and with change.' : nature === 'fixed' ? 'Fixed lagna: the result may come late but last.' : 'Dual lagna: a mixed result; two ways stay open.');

  return {
    category: cat.key,
    lagna: { sign: lagnaSign, signHi: SIGNS_HI[li], lord: lagnaLordName, lordHi: hi(lagnaLordName), lordHouse: lagnaLord?.house ?? null, nature },
    moon: moon ? { sign: moon.sign, signHi: SIGNS_HI[SIGNS.indexOf(moon.sign)], house: moon.house ?? null, nakshatra: moon.nakshatra || null, dignity: moon.dignity || null } : null,
    karya: { house: cat.house, support: cat.support, sign: fs.houseLords[cat.house]?.sign, lord: karyaLordName, lordHi: hi(karyaLordName), lordHouse: karyaLord?.house ?? null,
             occupants: inKarya.map(p => p.name) },
    flags,
    counts: { good: flags.filter(f => f.polarity === 'good').length, caution: flags.filter(f => f.polarity === 'caution').length },
  };
}

// the 12 houses as a simple list for the chart table: [{house, sign, signHi, planets:[names]}]
export function houseTable(fs) {
  const li = SIGNS.indexOf(fs.lagna.sign);
  return Array.from({ length: 12 }, (_, i) => {
    const h = i + 1, si = (li + i) % 12;
    return { house: h, sign: SIGNS[si], signHi: SIGNS_HI[si], planets: (fs.planets || []).filter(p => p.house === h).map(p => ({ name: p.name, hi: hi(p.name), retro: !!p.retro })) };
  });
}

// the flags as plain lines for the AI prompt (one line each: [polarity] text in the asked language)
export const flagsAsText = (reading, lang) => reading.flags.map(f => `- [${f.polarity}] ${lang === 'en' ? f.en : f.hi}`).join('\n');

export { PLANET_HI };
