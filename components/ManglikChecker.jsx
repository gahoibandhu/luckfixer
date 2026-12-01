'use client';
import { useState } from 'react';
import Link from '@/components/PLink';
import BirthForm from '@/components/BirthForm';
import { useUiLang } from '@/lib/i18n';

const card = { background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', padding: '16px' };
const MANGLIK_HOUSES = [1, 2, 4, 7, 8, 12];   // the common rule; some traditions leave out the 2nd house

export default function ManglikChecker() {
  const en = useUiLang() === 'en';
  const [busy, setBusy] = useState(false), [res, setRes] = useState(null), [err, setErr] = useState('');
  async function run(v) {
    setBusy(true); setErr(''); setRes(null);
    try {
      const r = await fetch('/api/public/sky', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
      const d = await r.json();
      if (!r.ok) setErr(d.error || 'Error'); else setRes(d);
    } catch { setErr(en ? 'Could not reach the server' : 'सर्वर से संपर्क नहीं हो पाया'); }
    setBusy(false);
  }
  const hl = res?.marsHouseFromLagna, hm = res?.marsHouseFromMoon;
  const mg = res?.manglik;                       // v19.2: verdict + parihar come from the server (lib/manglik.js)
  const st = mg?.status;                          // none | full | reduced | cancelled
  const byLagna = mg ? mg.raw : (hl ? MANGLIK_HOUSES.includes(hl) : null), byMoon = MANGLIK_HOUSES.includes(hm);
  const byVenus = mg?.fromVenus;
  const verdictColor = st === 'full' ? 'var(--color-text-warning)' : st === 'reduced' ? 'var(--color-text-warning)' : 'var(--color-text-success)';
  const verdictHi = { none: 'मांगलिक संकेत नहीं', full: 'मांगलिक संकेत', reduced: 'हल्का मांगलिक प्रभाव (परिहार सहित)', cancelled: 'मांगलिक दोष भंग — परिहार मिला' }[st];
  const verdictEn = { none: 'no Manglik indication', full: 'Manglik indication', reduced: 'mild Manglik effect (with a parihar)', cancelled: 'Manglik dosha cancelled — parihar found' }[st];
  return (
    <div>
      <div style={{ ...card, marginBottom: '14px' }}>
        <BirthForm onSubmit={run} busy={busy} timeRequired submitLabel={en ? 'Check Manglik' : 'मांगलिक जाँचें'} />
      </div>
      {err && <p style={{ ...card, color: 'var(--color-text-danger)', fontSize: '14px' }}>{err}</p>}
      {res && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={card}>
            <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{en ? 'Mars from the Lagna (main method)' : 'लग्न से मंगल (मुख्य विधि)'}</div>
            <div style={{ fontSize: '20px', fontWeight: 600, margin: '4px 0', color: verdictColor }}>
              {en ? `Mars is in house ${hl} — ${verdictEn || (byLagna ? 'Manglik indication' : 'no Manglik indication')}` : `मंगल ${hl}वें भाव में — ${verdictHi || (byLagna ? 'मांगलिक संकेत' : 'मांगलिक संकेत नहीं')}`}
            </div>
            {mg && mg.parihar.length > 0 && (
              <div style={{ margin: '8px 0', padding: '10px 12px', borderRadius: 'var(--border-radius-md)', background: 'var(--color-background-secondary)' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-tertiary)', marginBottom: '4px' }}>{en ? 'Parihar (cancellation) found' : 'मिले परिहार'}</div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  {mg.parihar.map(p => <li key={p.key}>{en ? p.en : p.hi}</li>)}
                </ul>
              </div>
            )}
            {mg && mg.cautions.length > 0 && (
              <p style={{ margin: '6px 0', fontSize: '12.5px', color: 'var(--color-text-warning)', lineHeight: 1.6 }}>{en ? mg.cautions[0].en : mg.cautions[0].hi}</p>
            )}
            <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{en ? `From the Moon: house ${hm} — ${byMoon ? 'indicates' : 'does not indicate'} Manglik.${mg?.houseFromVenus ? ` From Venus: house ${mg.houseFromVenus} — ${byVenus ? 'indicates' : 'does not indicate'}.` : ''}` : `चंद्रमा से: ${hm}वाँ भाव — ${byMoon ? 'संकेत है' : 'संकेत नहीं'}।${mg?.houseFromVenus ? ` शुक्र से: ${mg.houseFromVenus}वाँ भाव — ${byVenus ? 'संकेत है' : 'संकेत नहीं'}।` : ''}`}</div>
          </div>
          <p style={{ ...card, margin: 0, fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.75 }}>
            {en
              ? 'Common rule used: Mars in the 1st, 2nd, 4th, 7th, 8th or 12th house from the Lagna. Traditions differ (some omit the 2nd house) and schools differ on the list of cancellations (parihar). This page checks: Mars in its own or exalted sign, Jupiter or the Moon with Mars (or Jupiter aspecting Mars), and a few other conjunctions. A Manglik partner, age beyond 28 and the like can only be judged from a full chart or a match. This is a basic indication, not a verdict, and should never be the sole basis of a marriage decision.'
              : 'प्रयुक्त सामान्य नियम: मंगल लग्न से 1, 2, 4, 7, 8 या 12वें भाव में। परंपराओं में अंतर है (कुछ 2रा भाव नहीं गिनते) और परिहार की सूची भी सब जगह एक-सी नहीं है। यह पेज जाँचता है: मंगल का स्वराशि/उच्च होना, मंगल के साथ गुरु या चंद्र की युति (या गुरु की दृष्टि) और कुछ अन्य युतियाँ। जीवनसाथी का मांगलिक होना, 28 वर्ष के बाद आदि को केवल पूरी कुंडली या मिलान से परखा जा सकता है। यह एक बुनियादी संकेत है, अंतिम निर्णय नहीं, और इसे विवाह के निर्णय का एकमात्र आधार न बनाएँ।'}
          </p>
          <div style={{ ...card, background: 'var(--color-background-info)' }}>
            <Link href="/login" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-info)' }}>{en ? '→ Get the full chart with cancellation checks' : '→ परिहार सहित पूरी कुंडली देखें'}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
