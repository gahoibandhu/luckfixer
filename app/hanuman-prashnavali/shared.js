// app/hanuman-prashnavali/shared.js
// Shared strings, storage helpers and styles for the Hanuman Prashnavali pages.
import data from '@/data/hanuman-prashnavali.json';

export { data };
export const DAILY_LIMIT = data.limits.per_day;
export const JAPA = data.japa_helper;
const USED_KEY = 'astrobharat_hanuman_pv_v1';
const SAVED_KEY = 'astrobharat_hanuman_pv_saved_v1';

export const T = {
  hi: {
    title: 'श्री हनुमान प्रश्नावली',
    sub: '49 कोष्ठक • संकटमोचन हनुमान जी से मार्गदर्शन',
    chips: ['49 अंक', 'चालीसा की चौपाई', 'सुझाव एवं जप'],
    intro: 'मन में कोई कार्य, निर्णय या दुविधा रखकर हनुमान जी का ध्यान करें और चक्र का कोई एक अंक चुनें।',
    stepTitle: 'चरण 1: ध्यान एवं संकल्प',
    stepBody: 'पहले 5 सेकंड आँखें बंद करके शांत हों। श्रीराम और हनुमान जी का स्मरण करें और मन में केवल एक स्पष्ट प्रश्न रखें।',
    mini: [['चित्त शांत करें', 'मन में कोई संशय न रखें'], ['एक प्रश्न सोचें', 'केवल एक मुख्य प्रश्न का संकल्प लें'], ['मंत्र स्मरण', '“ॐ हं हनुमते नमः” मन में दोहराएँ']],
    optional: 'विधि के अनुसार चाहें तो पहले “ॐ रां रामाय नमः” और “ॐ हं हनुमते नमः” का 11-11 बार जप भी कर सकते हैं।',
    chakra: 'श्री हनुमान प्रश्नावली चक्र',
    chooseHint: 'श्रद्धा से कोई एक अंक चुनें (1 से 49)।',
    viewTriangle: 'त्रिकोण चक्र',
    viewTable: 'तालिका',
    random: 'मेरे लिए अंक चुन दें',
    askedToday: 'आज के प्रश्न',
    savedBanner: 'आपका आज का मार्गदर्शन सुरक्षित है: अंक',
    viewAgain: 'पुनः देखें',
    answerFor: 'अंक',
    fal: 'फल (आपके प्रश्न का उत्तर)',
    detail: 'विस्तृत भावार्थ',
    verse: 'संबंधित हनुमान चालीसा चौपाई',
    guide: 'मार्गदर्शन एवं सुझाव',
    sourceUpay: 'इस उत्तर का सुझाव',
    japaTitle: 'जप सहायक',
    japaBody: 'मन शांत करने के लिए 11 बार जप करें',
    japaTap: 'जप करें',
    japaDone: 'आपका 11 बार का जप पूर्ण हुआ। हनुमान जी आपकी रक्षा करें।',
    newQ: 'नया प्रश्न पूछें',
    save: 'आज का मार्गदर्शन सुरक्षित करें',
    saved: 'सुरक्षित हो गया',
    share: 'WhatsApp पर साझा करें',
    copy: 'उत्तर कॉपी करें',
    copied: 'कॉपी हो गया',
    limitTitle: 'आज के तीन प्रश्न पूरे हो गए',
    limitBody: 'एक दिन में तीन से अधिक प्रश्न नहीं पूछे जाते। कल पुनः आएँ, या आज हनुमान चालीसा का पाठ करें।',
    dirTitle: 'विषय अनुसार सभी 49 उत्तर',
    dirBody: 'अपने जीवन के क्षेत्र के अनुसार सभी उत्तर पढ़ें।',
    dirLink: 'सभी 49 उत्तर देखें',
    all: 'सभी',
    faqTitle: 'प्रायः पूछे जाने वाले प्रश्न',
    faq: [
      ['हनुमान प्रश्नावली क्या है?', 'यह 49 अंकों का चक्र है जिसमें हर अंक के साथ एक छोटा उत्तर जुड़ा है। साधक मन में एक प्रश्न रखकर हनुमान जी का स्मरण करता है और एक अंक चुनता है।'],
      ['प्रश्न पूछने की विधि क्या है?', 'शांत होकर बैठें, श्रीराम और हनुमान जी का स्मरण करें, मन में केवल एक प्रश्न रखें और फिर श्रद्धा से एक अंक चुनें। उत्तर के साथ चौपाई और सुझाव मिलते हैं।'],
      ['क्या उत्तर केवल हाँ या ना में होता है?', 'नहीं। हर अंक का उत्तर शुभ संकेत, धैर्य, सावधानी या मार्गदर्शन के रूप में होता है, और कई उत्तरों में कोई उपाय भी जुड़ा है।'],
      ['एक दिन में कितने प्रश्न पूछें?', 'सर्वोत्तम है कि एक मुख्य प्रश्न पूछें। इस पृष्ठ पर दिन में अधिकतम तीन प्रश्न की सीमा है, और एक ही प्रश्न बार-बार पूछना उचित नहीं माना जाता।'],
      ['क्या यह भविष्यवाणी है?', 'नहीं। यह श्रद्धा पर आधारित मार्गदर्शन का माध्यम है। स्वास्थ्य, कानूनी या आर्थिक निर्णय योग्य विशेषज्ञ की सलाह से लें।'],
    ],
    rulesTitle: 'नियम',
    rules: ['तन-मन शुद्ध रखकर प्रश्न करें।', 'एक ही प्रश्न को बार-बार न पूछें।', 'शुभ उत्तर मिलने पर भी परिश्रम न छोड़ें।'],
    days: 'मंगलवार और शनिवार हनुमान जी के दिन माने जाते हैं।',
    disclaimer: 'प्रश्नावली श्रद्धा पर आधारित मार्गदर्शन का माध्यम है, भविष्यवाणी नहीं। स्वास्थ्य, कानूनी या आर्थिक निर्णय योग्य विशेषज्ञ की सलाह से लें।',
    lang: 'English',
    badgeTop: 'ॐ • श्री हनुमते नमः • ॐ',
    stats: [['49', 'अंक एवं उत्तर'], ['11', 'जप सहायक'], ['108', 'जप काउंटर'], ['निःशुल्क', 'बिना लॉगिन']],
    viewYantra: 'यंत्र शैली',
    counterTitle: 'मंत्र जप काउंटर',
    counterBody: 'एकाग्रता से मंत्र का स्मरण करें और प्रत्येक जप के बाद गिनती बढ़ाएँ।',
    counterAdd: 'एक जप जोड़ें',
    counterReset: 'रीसेट',
    counterDone: '108 जप पूर्ण। जय बजरंगबली!',
    searchPh: 'उत्तर, अंक या विषय खोजें…',
    searchLabel: 'उत्तर खोजें',
    shown: 'प्रदर्शित',
    noMatch: 'कोई उत्तर नहीं मिला। कोई दूसरा शब्द या अंक आज़माएँ।',
    shareHead: 'श्री हनुमान प्रश्नावली',
    back: 'प्रश्नावली पर वापस जाएँ',
  },
  en: {
    title: 'Shri Hanuman Prashnavali',
    sub: '49 cells • Guidance from Sankatmochan Hanuman ji',
    chips: ['49 numbers', 'Chalisa verse', 'Suggestion & chant'],
    intro: 'Hold a task, decision or doubt in mind, remember Hanuman ji, and choose one number on the chakra.',
    stepTitle: 'Step 1: Meditation and resolve',
    stepBody: 'Close your eyes for 5 seconds and settle. Remember Shri Ram and Hanuman ji and hold just one clear question in mind.',
    mini: [['Calm the mind', 'Keep no doubt in mind'], ['Think of one question', 'Resolve on a single main question'], ['Mantra', 'Repeat “Om Ham Hanumate Namah” silently']],
    optional: 'If you wish, as the tradition suggests, first chant “Om Ram Ramaya Namah” and “Om Ham Hanumate Namah” 11 times each.',
    chakra: 'Shri Hanuman Prashnavali Chakra',
    chooseHint: 'Choose one number with faith (1 to 49).',
    viewTriangle: 'Triangle chakra',
    viewTable: 'Table',
    random: 'Choose a number for me',
    askedToday: 'Questions today',
    savedBanner: 'Today’s guidance is saved: number',
    viewAgain: 'View again',
    answerFor: 'Number',
    fal: 'The answer to your question',
    detail: 'Meaning in detail',
    verse: 'Related Hanuman Chalisa verse',
    guide: 'Guidance and suggestions',
    sourceUpay: 'Suggestion for this answer',
    japaTitle: 'Chant helper',
    japaBody: 'Chant 11 times to settle the mind',
    japaTap: 'Chant',
    japaDone: 'Your 11 chants are complete. May Hanuman ji protect you.',
    newQ: 'Ask a new question',
    save: 'Save today’s guidance',
    saved: 'Saved',
    share: 'Share on WhatsApp',
    copy: 'Copy answer',
    copied: 'Copied',
    limitTitle: 'Today’s three questions are done',
    limitBody: 'No more than three questions are asked in a day. Come back tomorrow, or recite the Hanuman Chalisa today.',
    dirTitle: 'All 49 answers by topic',
    dirBody: 'Read all the answers by the area of life they concern.',
    dirLink: 'See all 49 answers',
    all: 'All',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['What is the Hanuman Prashnavali?', 'It is a chakra of 49 numbers, each with a short answer. The seeker holds a question in mind, remembers Hanuman ji and chooses a number.'],
      ['How should I ask a question?', 'Sit calmly, remember Shri Ram and Hanuman ji, hold only one question in mind and then choose a number with faith. The answer comes with a verse and suggestions.'],
      ['Is the answer only a yes or a no?', 'No. Each answer is a favourable sign, a call for patience, a caution or guidance, and many carry a suggested practice.'],
      ['How many questions a day?', 'One main question is best. This page limits you to three a day, and asking the same question again and again is not considered right.'],
      ['Is this a prediction?', 'No. It is a devotional aid to reflection. For health, legal or financial decisions, take advice from a qualified professional.'],
    ],
    rulesTitle: 'Rules',
    rules: ['Ask with a clean body and a calm mind.', 'Do not ask the same question again and again.', 'Keep working hard even after a favourable answer.'],
    days: 'Tuesday and Saturday are regarded as Hanuman ji’s days.',
    disclaimer: 'Prashnavali is a devotional aid to reflection, not a prediction. For health, legal or financial decisions, take advice from a qualified professional.',
    lang: 'हिंदी',
    badgeTop: 'Om • Shri Hanumate Namah • Om',
    stats: [['49', 'Numbers & answers'], ['11', 'Chant helper'], ['108', 'Chant counter'], ['Free', 'No login']],
    viewYantra: 'Yantra style',
    counterTitle: 'Mantra chant counter',
    counterBody: 'Remember the mantra with focus and add one to the count after each chant.',
    counterAdd: 'Add one chant',
    counterReset: 'Reset',
    counterDone: '108 chants complete. Jai Bajrangbali!',
    searchPh: 'Search by answer, number or topic…',
    searchLabel: 'Search answers',
    shown: 'Showing',
    noMatch: 'No answer found. Try another word or number.',
    shareHead: 'Shri Hanuman Prashnavali',
    back: 'Back to the Prashnavali',
  },
};

const pad = (n) => String(n).padStart(2, '0');
export const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
function readJSON(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be unavailable (private mode): limits then last for this visit only */
  }
}
export const readUsed = () => {
  const v = readJSON(USED_KEY);
  return v && v.date === todayKey() ? Number(v.count) || 0 : 0;
};
export const writeUsed = (count) => writeJSON(USED_KEY, { date: todayKey(), count });
export const readSaved = () => {
  const v = readJSON(SAVED_KEY);
  return v && v.date === todayKey() && Number.isInteger(v.n) ? v.n : null;
};
export const writeSaved = (n) => writeJSON(SAVED_KEY, { date: todayKey(), n });

export const OUTCOME_COLOR = {
  shubh: 'var(--color-text-success, #3b6d11)',
  dhairya: 'var(--color-text-info, #185fa5)',
  savdhan: 'var(--color-text-warning, #854f0b)',
  margdarshan: 'var(--color-text-secondary, #5f5e5a)',
};

export const CSS = `
.hpv-root{--hpv-sindoor:#b8321a;--hpv-sindoor-ink:#ffffff;--hpv-gold:#b8862b;--hpv-line:var(--color-border-secondary,rgba(0,0,0,.15));--hpv-surface:var(--color-background-primary,#fff);--hpv-surface-2:var(--color-background-secondary,#f5f5f4);--hpv-text:var(--color-text-primary,#1a1a18);--hpv-muted:var(--color-text-secondary,#5f5e5a);
  max-width:720px;margin:0 auto;padding:1.25rem .875rem 3rem;color:var(--hpv-text);font-family:"Noto Sans Devanagari","Mukta",system-ui,-apple-system,sans-serif;line-height:1.6}
@media (prefers-color-scheme:dark){.hpv-root{--hpv-sindoor:#ee6a4f;--hpv-sindoor-ink:#1a0d09;--hpv-gold:#d9a94a}}
.hpv-root *{box-sizing:border-box}
.hpv-hero{position:relative;text-align:center;padding:1.6rem .75rem 1rem;border-radius:16px;margin-bottom:1rem;background:radial-gradient(ellipse at 50% 0,color-mix(in srgb,var(--hpv-gold) 28%,transparent) 0,transparent 72%)}
.hpv-hero .hpv-lang{position:absolute;top:10px;right:10px}
.hpv-topbadge{font-size:.78rem;letter-spacing:.14em;color:var(--hpv-gold);font-weight:600}
.hpv-hero .hpv-lead{margin-left:auto;margin-right:auto}
.hpv-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 1.1rem}
@media (max-width:520px){.hpv-stats{grid-template-columns:repeat(2,1fr)}}
.hpv-stat{border:1px solid var(--hpv-line);background:var(--hpv-surface);border-radius:12px;padding:10px 6px;text-align:center}
.hpv-stat b{display:block;font-size:1.15rem;color:var(--hpv-sindoor)}
.hpv-stat span{font-size:.78rem;color:var(--hpv-muted)}
.hpv-head-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hpv-title{font-family:"Tiro Devanagari Hindi","Noto Serif Devanagari",Georgia,serif;font-size:clamp(1.7rem,6vw,2.4rem);font-weight:700;margin:0;line-height:1.2}
.hpv-sub{margin:.25rem 0 0;color:var(--hpv-gold);font-weight:600;font-size:.95rem}
.hpv-lead{margin:.6rem 0 .9rem;color:var(--hpv-muted);max-width:56ch}
.hpv-lang{font-size:.85rem;padding:6px 12px;border-radius:999px;border:1px solid var(--hpv-line);background:var(--hpv-surface);color:var(--hpv-text);cursor:pointer}
.hpv-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 1.25rem;padding:0;list-style:none}
.hpv-chips li{font-size:.82rem;padding:3px 12px;border-radius:999px;border:1px solid var(--hpv-line);color:var(--hpv-muted)}
.hpv-card{background:var(--hpv-surface);border:1px solid var(--hpv-line);border-radius:14px;padding:1rem 1rem 1.1rem;margin-bottom:1rem}
.hpv-h2{font-size:1.05rem;font-weight:700;margin:0 0 .35rem}
.hpv-h3{font-size:.8rem;font-weight:700;margin:1rem 0 .3rem;color:var(--hpv-gold);letter-spacing:.02em}
.hpv-p{margin:0 0 .75rem;color:var(--hpv-muted);font-size:.92rem}
.hpv-mini{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:.5rem 0 .75rem}
@media (max-width:520px){.hpv-mini{grid-template-columns:1fr}}
.hpv-mini div{background:var(--hpv-surface-2);border-radius:10px;padding:8px 10px;font-size:.85rem}
.hpv-mini strong{display:block;font-size:.9rem}
.hpv-mantra-line{margin:.5rem 0 .25rem;padding:8px 12px;border-left:4px solid var(--hpv-sindoor);background:var(--hpv-surface-2);border-radius:0 10px 10px 0;font-weight:700}
.hpv-opt{font-size:.82rem;color:var(--hpv-muted);margin:.5rem 0 0}
.hpv-saved{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-radius:12px;border:1px solid var(--hpv-gold);margin-bottom:1rem;font-size:.92rem}
.hpv-choose-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.hpv-views{display:inline-flex;border:1px solid var(--hpv-line);border-radius:999px;overflow:hidden}
.hpv-views button{border:none;border-radius:0;background:transparent;color:var(--hpv-muted);padding:5px 12px;font-size:.82rem;cursor:pointer}
.hpv-views button[aria-pressed="true"]{background:var(--hpv-sindoor);color:var(--hpv-sindoor-ink)}
.hpv-grid{margin:.5rem 0 .75rem;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative}
.hpv-grid.hpv-tri{padding:10px 0}
.hpv-grid.hpv-tri::before{content:"";position:absolute;inset:0;clip-path:polygon(50% 0%,100% 100%,0% 100%);background:linear-gradient(to bottom,color-mix(in srgb,var(--hpv-sindoor) 14%,transparent),transparent);pointer-events:none}
.hpv-row{display:flex;justify-content:center;gap:4px;width:100%;position:relative}
.hpv-cell{--c:clamp(24px,calc((100vw - 76px)/13),44px);width:var(--c);height:var(--c);min-width:0;padding:0;border-radius:9px;border:1px solid var(--hpv-line);background:var(--hpv-surface);color:var(--hpv-text);font-size:clamp(.62rem,2.5vw,.92rem);font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
.hpv-cell:hover:not(:disabled){border-color:var(--hpv-sindoor)}
.hpv-cell:disabled{cursor:default;opacity:.55}
.hpv-cell.is-picked{background:var(--hpv-sindoor);color:var(--hpv-sindoor-ink);border-color:var(--hpv-sindoor);opacity:1}
.hpv-table{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;width:100%;max-width:420px}
.hpv-table .hpv-cell{--c:auto;width:100%;height:auto;aspect-ratio:1/1;min-height:40px;font-size:1rem}
.hpv-table.hpv-yantra{max-width:460px;padding:16px;gap:7px;border:2px solid var(--hpv-gold);border-radius:28px;background:radial-gradient(circle,transparent 0,color-mix(in srgb,var(--hpv-gold) 16%,transparent) 100%)}
.hpv-yantra .hpv-cell{border-radius:50%}
.hpv-counter{text-align:center}
.hpv-count{font-size:2.4rem;font-weight:700;color:var(--hpv-sindoor);font-variant-numeric:tabular-nums;line-height:1.2;margin:.3rem 0}
.hpv-progress{height:8px;border-radius:8px;background:var(--hpv-line);max-width:360px;margin:.5rem auto .9rem;overflow:hidden}
.hpv-progress span{display:block;height:100%;background:linear-gradient(90deg,var(--hpv-gold),var(--hpv-sindoor));transition:width .2s}
@media (prefers-reduced-motion:reduce){.hpv-progress span{transition:none}}
.hpv-search{display:block;width:min(100%,520px);margin:.25rem auto .9rem;padding:11px 16px;border:1px solid var(--hpv-line);border-radius:999px;background:var(--hpv-surface);color:var(--hpv-text);font:inherit;font-size:.95rem}
.hpv-search:focus-visible{outline:2px solid var(--hpv-sindoor);outline-offset:2px}
.hpv-shown{font-size:.85rem;color:var(--hpv-muted);margin:0 0 .75rem}
.hpv-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hpv-used{font-size:.85rem;color:var(--hpv-muted)}
.hpv-primary,.hpv-secondary{font-size:.9rem;padding:9px 14px;border-radius:10px;cursor:pointer;border:1px solid var(--hpv-line)}
.hpv-primary{background:var(--hpv-sindoor);color:var(--hpv-sindoor-ink);border-color:var(--hpv-sindoor);font-weight:600}
.hpv-secondary{background:var(--hpv-surface);color:var(--hpv-text)}
.hpv-secondary:disabled{opacity:.5;cursor:default}
.hpv-limit{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:12px;background:var(--color-background-warning,#faeeda);color:var(--color-text-warning,#854f0b);margin:.5rem 0 .75rem;font-size:.92rem}
.hpv-answer{background:var(--hpv-surface);border:1px solid var(--hpv-sindoor);border-left-width:6px;border-radius:14px;padding:1rem;margin-bottom:1rem;outline:none;animation:hpv-in .35s ease-out}
@keyframes hpv-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.hpv-answer{animation:none}}
.hpv-ans-top{display:flex;gap:16px;align-items:center}
.hpv-ans-num{font-family:"Tiro Devanagari Hindi","Noto Serif Devanagari",Georgia,serif;font-size:clamp(2.6rem,12vw,3.8rem);font-weight:700;line-height:1;color:var(--hpv-sindoor);min-width:2ch;text-align:center}
.hpv-ans-meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:.85rem;color:var(--hpv-muted)}
.hpv-badge{font-size:.78rem;border:1px solid;border-radius:999px;padding:1px 10px;font-weight:600}
.hpv-ans-title{font-family:"Tiro Devanagari Hindi","Noto Serif Devanagari",Georgia,serif;font-size:1.35rem;margin:.15rem 0 0;font-weight:700;line-height:1.3}
.hpv-ans-text{font-size:1.15rem;line-height:1.55;margin:0;font-weight:600}
.hpv-detail{margin:0;color:var(--hpv-muted);font-size:.95rem}
.hpv-verse{margin:0;padding:10px 14px;border-left:4px solid var(--hpv-gold);background:var(--hpv-surface-2);border-radius:0 10px 10px 0}
.hpv-verse b{display:block;font-weight:700;font-size:1.02rem}
.hpv-verse span{display:block;font-size:.88rem;color:var(--hpv-muted);margin-top:4px}
.hpv-list{margin:0;padding-left:1.2rem;color:var(--hpv-muted);font-size:.93rem}
.hpv-upay{margin:0 0 .4rem;font-size:.95rem}
.hpv-japa{margin-top:1rem;padding:12px 14px;border:1px dashed var(--hpv-gold);border-radius:12px}
.hpv-dots{display:flex;gap:5px;margin:.5rem 0}
.hpv-dots i{width:14px;height:14px;border-radius:50%;border:1px solid var(--hpv-line);background:var(--hpv-surface-2)}
.hpv-dots i.on{background:var(--hpv-sindoor);border-color:var(--hpv-sindoor)}
.hpv-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:1rem}
.hpv-cats{display:flex;gap:8px;flex-wrap:wrap;margin:.5rem 0 1rem}
.hpv-cat{font-size:.85rem;padding:5px 12px;border-radius:999px;border:1px solid var(--hpv-line);background:var(--hpv-surface);color:var(--hpv-text);cursor:pointer;text-decoration:none}
.hpv-cat[aria-pressed="true"]{background:var(--hpv-sindoor);color:var(--hpv-sindoor-ink);border-color:var(--hpv-sindoor)}
.hpv-dirlink{display:inline-block;margin-top:.25rem;color:var(--hpv-sindoor);font-weight:600}
.hpv-list-card{background:var(--hpv-surface);border:1px solid var(--hpv-line);border-radius:12px;padding:.85rem 1rem;margin-bottom:.6rem;display:flex;gap:14px}
.hpv-list-n{font-family:"Tiro Devanagari Hindi","Noto Serif Devanagari",Georgia,serif;font-size:1.7rem;font-weight:700;color:var(--hpv-sindoor);min-width:2ch;text-align:center;line-height:1.2}
.hpv-list-body{flex:1;min-width:0}
.hpv-list-body h3{margin:0;font-size:1rem}
.hpv-list-body p{margin:.2rem 0 0;font-size:.92rem;color:var(--hpv-muted)}
.hpv-faq details{border-top:1px solid var(--hpv-line);padding:.6rem 0}
.hpv-faq summary{cursor:pointer;font-weight:600}
.hpv-faq p{margin:.4rem 0 0;color:var(--hpv-muted);font-size:.92rem}
.hpv-rules{margin-top:1.5rem;font-size:.92rem}
.hpv-rules ul{margin:.25rem 0 .75rem;padding-left:1.2rem;color:var(--hpv-muted)}
.hpv-disclaimer{font-size:.82rem;color:var(--hpv-muted);border-top:1px solid var(--hpv-line);padding-top:.75rem}
.hpv-root button:focus-visible,.hpv-root a:focus-visible,.hpv-root summary:focus-visible{outline:2px solid var(--hpv-sindoor);outline-offset:2px}
.hpv-answer:focus-visible{outline:2px solid var(--hpv-sindoor);outline-offset:3px}
`;
