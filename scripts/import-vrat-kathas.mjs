// scripts/import-vrat-kathas.mjs — turns the owner's file data/source/vrat_katha_sangrah.txt into data/vrat_katha_library.json (v20.8).
// The WORDS are never changed: the script only finds the structure (title, group, the small facts such as देवता / तिथि, and the section headings) and keeps each section's text exactly as supplied.
// Run: npm run import:kathas   (then npm run validate:kathas, which checks that nothing was lost or altered)
import fs from 'node:fs';

const SRC = 'data/source/vrat_katha_sangrah.txt';
const OUT = 'data/vrat_katha_library.json';
const SLUGS = {
  1: ['vaibhav-lakshmi-vrat', 'Vaibhav Lakshmi Vrat Katha'], 2: ['santoshi-mata-vrat', 'Santoshi Mata Vrat Katha'], 3: ['satyanarayan-vrat', 'Satyanarayan Vrat Katha'],
  4: ['guruvar-brihaspativar-vrat', 'Guruvar (Brihaspativar) Vrat Katha'], 5: ['somvar-vrat', 'Somvar Vrat Katha'], 6: ['mangalvar-vrat', 'Mangalvar Vrat Katha'],
  7: ['budhvar-vrat', 'Budhvar Vrat Katha'], 8: ['shanivar-vrat', 'Shanivar Vrat Katha'], 9: ['ravivar-vrat', 'Ravivar Vrat Katha'], 10: ['pradosh-vrat', 'Pradosh Vrat Katha'],
  11: ['utpanna-ekadashi', 'Utpanna Ekadashi Vrat Katha'], 12: ['govardhan-puja', 'Govardhan Puja Katha'], 13: ['bhai-dooj', 'Bhai Dooj Katha'], 14: ['chitragupt-puja', 'Shri Chitragupt Puja Katha'],
  15: ['amla-navami', 'Amla Navami Katha'], 16: ['chhath-puja', 'Chhathi Maiya (Chhath) Katha'], 17: ['tulsi-vivah', 'Tulsi Vivah Katha'], 18: ['baikunth-chaturdashi', 'Baikunth Chaturdashi Katha'],
  19: ['kartik-purnima', 'Kartik Purnima Katha'], 20: ['karwa-chauth', 'Karwa Chauth Vrat Katha'], 21: ['ahoi-ashtami', 'Ahoi Ashtami Vrat Katha'], 22: ['dhanteras', 'Dhanteras Katha'],
  23: ['narak-chaturdashi', 'Narak Chaturdashi Katha'], 24: ['diwali-lakshmi-ganesh-pujan', 'Diwali (Lakshmi-Ganesh Pujan) Katha'], 25: ['sankashti-chaturthi', 'Sankashti Chaturthi Vrat Katha'],
  26: ['ganesh-chaturthi', 'Ganesh Chaturthi Katha'], 27: ['hanuman-jayanti', 'Hanuman Jayanti Katha'], 28: ['ganesh-ji-ki-katha', 'Ganesh Ji Ki Katha'], 29: ['vat-savitri', 'Vat Savitri Vrat Katha'],
  30: ['hartalika-teej', 'Hartalika Teej Vrat Katha'], 31: ['hariyali-teej', 'Hariyali Teej Katha'], 32: ['santan-saptami', 'Santan Saptami Vrat Katha'], 33: ['jivitputrika-jitiya', 'Jivitputrika (Jitiya) Vrat Katha'],
  34: ['mahashivratri', 'Mahashivratri Vrat Katha'], 35: ['sawan-somvar-solah-somvar', 'Shravan Somvar / Solah Somvar Vrat Katha'], 36: ['navratri-maa-durga', 'Navratri and Maa Durga Katha'],
  37: ['ram-navami', 'Ram Navami Katha'], 38: ['janmashtami', 'Janmashtami Katha'], 39: ['raksha-bandhan', 'Raksha Bandhan Katha'], 40: ['nag-panchami', 'Nag Panchami Katha'],
  41: ['holika-dahan', 'Holika Dahan Katha'], 42: ['sharad-purnima', 'Sharad Purnima Vrat Katha'], 43: ['anant-chaturdashi', 'Anant Chaturdashi Vrat Katha'], 44: ['nirjala-ekadashi', 'Nirjala Ekadashi Vrat Katha'],
  45: ['devshayani-ekadashi', 'Devshayani Ekadashi Vrat Katha'], 46: ['papmochani-ekadashi', 'Papmochani Ekadashi Vrat Katha'], 47: ['mohini-ekadashi', 'Mohini Ekadashi Vrat Katha'],
  48: ['putrada-ekadashi', 'Putrada Ekadashi Vrat Katha'], 49: ['purnima-vrat', 'Purnima Vrat Katha'], 50: ['somvati-amavasya', 'Somvati Amavasya Vrat Katha'], 51: ['mauni-amavasya', 'Mauni Amavasya Vrat Katha'],
};

const text = fs.readFileSync(SRC, 'utf8').replace(/\r/g, '');
const SEP = '═'.repeat(60);
const titleRe = new RegExp(`\\n${SEP}\\n(\\d+)\\. ([^\\n]+)\\n${SEP}\\n`, 'g');
const marks = [...text.matchAll(titleRe)].map(m => ({ no: +m[1], title: m[2].trim(), start: m.index, end: m.index + m[0].length }));

// groups from the index at the top of the file
const index = text.slice(0, marks[0].start).split('\n');
const groupOf = {}; let group = null;
for (const raw of index.slice(2)) {
  const l = raw.trim(); if (!l || l.startsWith('कथाएँ इस संग्रह में')) continue;
  const m = l.match(/^(\d+)\. /); if (m) groupOf[+m[1]] = group; else group = l;
}

const HEAD = /^(परिचय|कथा.*|फल.*|उद्यापन.*|नियम.*|.*विधि.*|.*सामग्री.*|.*आरती.*|.*सीख.*|.*सार|नौ स्वरूप|मुख्य .*|.*अध्याय.*|.*लाभ.*)$/;
const isHeading = (s, prevBlank) => prevBlank && s.length >= 2 && s.length <= 60 && !/[।॥]/.test(s) && !/^[\d•\-–·\u0966-\u096F]/.test(s) && HEAD.test(s);

const items = marks.map((mk, k) => {
  const body = text.slice(mk.end, k + 1 < marks.length ? marks[k + 1].start : text.length).replace(/^\n+|\n+$/g, '');
  const lines = body.split('\n');
  const facts = {}; let i = 0;
  for (; i < lines.length; i++) {                                   // the small facts at the top: "देवता: …", "तिथि: …"
    const m = lines[i].match(/^([^\s:：]{1,18}):\s*(.+)$/);
    if (!m) break; facts[m[1]] = m[2].trim();
  }
  const sections = []; let cur = { h: null, lines: [] };
  for (; i < lines.length; i++) {
    const s = lines[i].trim(), prevBlank = i === 0 || lines[i - 1].trim() === '';
    if (isHeading(s, prevBlank)) { if (cur.h || cur.lines.some(x => x.trim())) sections.push(cur); cur = { h: s, lines: [] }; }
    else cur.lines.push(lines[i]);
  }
  if (cur.h || cur.lines.some(x => x.trim())) sections.push(cur);
  const [slug, en] = SLUGS[mk.no];
  return {
    id: `vk-${String(mk.no).padStart(2, '0')}`, no: mk.no, slug, title_hi: mk.title, title_en: en, group_hi: groupOf[mk.no] || '', facts,
    sections: sections.map(s => ({ h: s.h, text: s.lines.join('\n').replace(/^\n+|\n+$/g, '') })),
    text_status: 'user_supplied_cleaned',
  };
});

const out = { _meta: { source: 'vrat_katha_sangrah.txt (supplied by the site owner)', imported_by: 'scripts/import-vrat-kathas.mjs', note: 'The wording is exactly as supplied; only the structure was found by the script.', count: items.length }, items };
fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
const heads = {}; for (const it of items) for (const s of it.sections) heads[s.h || '(no heading)'] = (heads[s.h || '(no heading)'] || 0) + 1;
console.log(`${items.length} kathas -> ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KB)`);
console.log('section headings:', JSON.stringify(heads));
