// components/KundliCompare.jsx — Janam Kundli vs Prashna Kundli in three rows (v20.7). Plain markup, used on /kundli and /kundli/prashna.
import Bi from '@/components/Bi';

const ROWS = [
  [{ hi: 'जीवन का व्यापक अध्ययन', en: 'A broad study of the whole life' }, { hi: 'एक विशेष प्रश्न का अध्ययन', en: 'A study of one particular question' }],
  [{ hi: 'जन्म की जानकारी जरूरी', en: 'Birth details are needed' }, { hi: 'जन्म की जानकारी जरूरी नहीं', en: 'Birth details are not needed' }],
  [{ hi: 'जीवन के अलग-अलग क्षेत्र', en: 'The different areas of life' }, { hi: 'प्रश्न से संबंधित भाव प्रमुख', en: 'The house tied to the question comes first' }],
];

export default function KundliCompare({ highlight = null }) {
  const cell = (hl) => ({ padding: '10px 12px', fontSize: '14px', lineHeight: 1.6, borderTop: '0.5px solid var(--color-border-tertiary)', background: hl ? 'rgba(184,106,0,.08)' : 'transparent', color: 'var(--color-text-primary)', verticalAlign: 'top' });
  const head = (hl) => ({ ...cell(hl), borderTop: 'none', fontWeight: 700, fontSize: '14px' });
  return (
    <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: '14px', overflow: 'hidden', marginBottom: '14px' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
        <thead><tr>
          <th scope="col" style={head(highlight === 'janam')}><Bi hi="जन्म कुंडली" en="Janam Kundli" /></th>
          <th scope="col" style={head(highlight === 'prashna')}><Bi hi="प्रश्न कुंडली" en="Prashna Kundli" /></th>
        </tr></thead>
        <tbody>
          {ROWS.map(([a, b], i) => (
            <tr key={i}><td style={cell(highlight === 'janam')}><Bi hi={a.hi} en={a.en} /></td><td style={cell(highlight === 'prashna')}><Bi hi={b.hi} en={b.en} /></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
