'use client';
// components/PrashnaView.jsx — one saved Prashna Kundli reading (the row from prashna_charts). v20.4.
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import { useUiLang } from '@/lib/i18n';
import { categoryByKey, houseTable, SIGNS_HI, SIGNS, PLANET_HI } from '@/lib/prashna';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '14px 16px', marginBottom: '12px' };
const h2 = { fontSize: '15px', margin: '0 0 8px', color: C.primary };
const TONE = { good: ['var(--color-text-success)', '✓'], caution: ['var(--color-text-danger)', '!'], info: ['var(--color-text-secondary)', '•'] };
const RULES = [
  ['lagna_lord_house', 'प्रश्न-लग्न का स्वामी कहाँ है', 'Where the lord of the Prashna Lagna sits'],
  ['karya_lord_house', 'विषय के भाव का स्वामी कहाँ है', 'Where the lord of the matter’s house sits'],
  ['lords_link', 'दोनों स्वामियों का संबंध', 'The link between the two lords'],
  ['moon_house', 'चंद्रमा किस भाव में है', 'The house of the Moon'],
  ['moon_dignity', 'चंद्रमा की राशि का बल', 'The Moon’s sign strength'],
  ['moon_company', 'चंद्रमा के साथ कौन है', 'Who is with the Moon'],
  ['moon_phase', 'बढ़ता या घटता चंद्र', 'Waxing or waning Moon'],
  ['benefic_in_karya', 'विषय के भाव या लग्न में शुभ ग्रह', 'Benefics in the house of the matter or the lagna'],
  ['malefic_in_karya', 'विषय के भाव में पाप ग्रह', 'Malefics in the house of the matter'],
  ['karya_lord_state', 'विषय के स्वामी का वक्री/अस्त होना', 'The matter’s lord retrograde or combust'],
  ['lagna_nature', 'लग्न का स्वभाव (चर/स्थिर/द्विस्वभाव)', 'Nature of the lagna (movable / fixed / dual)'],
];

export function fmtWhen(iso, en) {
  return new Date(iso).toLocaleString(en ? 'en-IN' : 'hi-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
}

export default function PrashnaView({ row }) {
  const en = useUiLang() === 'en';
  const r = row.reading, cat = categoryByKey(row.category);
  const fs = { lagna: row.chart.lagna, planets: row.chart.planets };
  const houses = houseTable(fs);
  const flags = (p) => r.flags.filter(f => f.polarity === p);
  const planetName = (n) => (en ? n : PLANET_HI[n] || n);
  const sign = (s) => (en ? s : SIGNS_HI[SIGNS.indexOf(s)] || s);
  const n = row.narrative;

  return (
    <>
      <section style={card}>
        <p style={{ margin: '0 0 6px', fontSize: '12px', color: C.tertiary }}>{cat && <Bi hi={cat.hi} en={cat.en} />} · {fmtWhen(row.asked_at, en)} · {row.place_name}</p>
        <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: C.primary }}>“{row.question}”</p>
      </section>

      {n && (
        <section style={{ ...card, borderColor: '#b86a00' }}>
          <h2 style={h2}><Bi hi="सरल भाषा में" en="In plain words" /></h2>
          <p style={{ margin: '0 0 8px', fontSize: '15px', lineHeight: 1.85, color: C.primary }}>{n.summary}</p>
          {n.next_step && <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.8, color: C.secondary }}>{n.next_step}</p>}
          <p style={{ margin: '8px 0 0', fontSize: '11.5px', color: C.tertiary }}><Bi hi="नीचे के संकेतों को AI ने सरल शब्दों में समझाया है।" en="The AI has explained the signs below in simple words." /></p>
        </section>
      )}

      <section style={card}>
        <h2 style={h2}><Bi hi="कुंडली के मुख्य बिंदु" en="Key points of the chart" /></h2>
        <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px', lineHeight: 1.9, color: C.secondary }}>
          <li><Bi hi={`प्रश्न-लग्न: ${r.lagna.signHi}, स्वामी ${r.lagna.lordHi} (${r.lagna.lordHouse ?? '–'}वें भाव में)`} en={`Prashna Lagna: ${r.lagna.sign}, lord ${r.lagna.lord} (house ${r.lagna.lordHouse ?? '–'})`} /></li>
          {r.moon && <li><Bi hi={`चंद्रमा: ${r.moon.signHi}, ${r.moon.house}वें भाव में${r.moon.nakshatra ? `, ${r.moon.nakshatra} नक्षत्र` : ''}`} en={`Moon: ${r.moon.sign}, house ${r.moon.house}${r.moon.nakshatra ? `, ${r.moon.nakshatra} nakshatra` : ''}`} /></li>}
          <li><Bi hi={`विषय का भाव: ${r.karya.house}वाँ (${SIGNS_HI[SIGNS.indexOf(r.karya.sign)]}), स्वामी ${r.karya.lordHi} (${r.karya.lordHouse ?? '–'}वें भाव में)`} en={`House of the matter: ${r.karya.house} (${r.karya.sign}), lord ${r.karya.lord} (house ${r.karya.lordHouse ?? '–'})`} /></li>
        </ul>
      </section>

      <section style={card}>
        <h2 style={h2}><Bi hi={`संकेत: ${r.counts.good} अनुकूल · ${r.counts.caution} सावधानी`} en={`Signs: ${r.counts.good} supportive · ${r.counts.caution} cautions`} /></h2>
        {['good', 'caution', 'info'].map(p => flags(p).map(f => (
          <p key={f.id + p} style={{ margin: 0, padding: '8px 0', borderTop: `0.5px solid ${C.line}`, fontSize: '14px', lineHeight: 1.75, color: C.primary, display: 'flex', gap: '10px' }}>
            <b style={{ color: TONE[p][0], width: '14px', flex: '0 0 14px' }}>{TONE[p][1]}</b><span>{en ? f.en : f.hi}</span>
          </p>
        )))}
        <p style={{ margin: '8px 0 0', fontSize: '12px', color: C.tertiary }}><Bi hi="यह केवल गिनती है, कोई अंक या भविष्यवाणी नहीं; हर संकेत अपने आप में पढ़ें।" en="This is a plain count, not a score or a prediction; read each sign on its own." /></p>
      </section>

      <details style={card}>
        <summary style={{ cursor: 'pointer', fontSize: '15px', fontWeight: 500, color: C.primary }}><Bi hi="कुंडली के 12 भाव" en="The 12 houses of the chart" /></summary>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px', marginTop: '10px' }}>
          {houses.map(h => (
            <div key={h.house} style={{ border: `0.5px solid ${C.line}`, borderRadius: '10px', padding: '8px 10px', background: h.house === r.karya.house ? 'rgba(184,106,0,.08)' : 'transparent' }}>
              <div style={{ fontSize: '12px', color: C.tertiary }}><Bi hi={`भाव ${h.house}`} en={`House ${h.house}`} /> · {sign(h.sign)}</div>
              <div style={{ fontSize: '14px', color: C.primary, minHeight: '20px' }}>{h.planets.length ? h.planets.map(p => planetName(p.name) + (p.retro ? ' (R)' : '')).join(', ') : '–'}</div>
            </div>
          ))}
        </div>
      </details>

      <details style={card}>
        <summary style={{ cursor: 'pointer', fontSize: '15px', fontWeight: 500, color: C.primary }}><Bi hi="कौन-से नियम देखे गए" en="Which rules were checked" /></summary>
        <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '13.5px', lineHeight: 1.85, color: C.secondary }}>
          {RULES.map(([id, hi, e]) => <li key={id}><Bi hi={hi} en={e} /></li>)}
        </ul>
      </details>

      <p style={{ ...card, fontSize: '12.5px', lineHeight: 1.75, color: C.secondary }}>
        <Bi hi="प्रश्न कुंडली सामान्य मार्गदर्शन है, पक्की भविष्यवाणी नहीं। स्वास्थ्य, कानूनी या धन के निर्णय योग्य विशेषज्ञ की सलाह से लें। यह कुंडली प्रश्न पूछने के क्षण और चुने गए शहर से बनी है।"
            en="A Prashna Kundli is general guidance, not a certain prediction. For health, legal or money decisions please take a qualified professional’s advice. The chart was cast for the moment you asked and the city you chose." />
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '14px' }}>
        <Link href="/kundli/prashna" style={{ color: 'var(--color-text-info)' }}><Bi hi="नया प्रश्न" en="A new question" /></Link>
        <Link href="/kundli/prashna/history" style={{ color: 'var(--color-text-info)' }}><Bi hi="पुराने प्रश्न" en="Past questions" /></Link>
        <Link href="/ai-astrologer" style={{ color: 'var(--color-text-info)' }}><Bi hi="AI ज्योतिषी से पूछें" en="Ask the AI astrologer" /></Link>
      </div>
    </>
  );
}
