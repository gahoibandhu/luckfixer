'use client';
import { useState } from 'react';
import BirthForm from '@/components/BirthForm';
import Bi from '@/components/Bi';
import Link from '@/components/PLink';

const box = { border: '0.5px solid var(--color-border-secondary)', borderRadius: 12, padding: 14, marginBottom: 12 };
export default function MilanPublic() {
  const [boy, setBoy] = useState(null), [girl, setGirl] = useState(null), [res, setRes] = useState(null), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true); setErr(''); setRes(null);
    try {
      const r = await fetch('/api/public/milan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ boy, girl }) });
      const d = await r.json(); if (r.ok) setRes(d); else setErr(d.error);
    } catch { setErr('सर्वर से कनेक्ट नहीं हो पाया।'); }
    setBusy(false);
  }
  return (
    <div>
      {[['लड़के की जानकारी', 'Boy’s details', setBoy], ['लड़की की जानकारी', 'Girl’s details', setGirl]].map(([hi, en, set]) => (
        <div key={en} style={box}><h2 style={{ fontSize: 16, margin: '0 0 10px' }}><Bi hi={hi} en={en} /></h2><BirthForm hideSubmit compact onChange={v => { set(v); setRes(null); }} /></div>
      ))}
      <button type="button" onClick={run} disabled={busy} className="pub-btn pub-btn-gold" style={{ width: '100%', minHeight: 46, cursor: 'pointer', marginBottom: 12 }}>
        {busy ? <Bi hi="गणना हो रही है…" en="Calculating…" /> : <Bi hi="गुण मिलान करें" en="Match the Gunas" />}
      </button>
      {err && <p role="alert" style={{ color: 'var(--color-text-danger)' }}>{err}</p>}
      {res && <div style={box} aria-live="polite">
        <p style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>{res.total} / 36 <Bi hi="गुण" en="Gunas" /></p>
        <table style={{ width: '100%', fontSize: 14, lineHeight: 2 }}><tbody>{res.kootas.map(k => <tr key={k.en}><td><Bi hi={k.hi} en={k.en} /></td><td style={{ textAlign: 'right' }}>{k.score} / {k.max}</td></tr>)}</tbody></table>
        {res.doshas.length > 0 && <p style={{ fontSize: 14 }}><Bi hi={`ध्यान दें: ${res.doshas.join(', ')}। कई मामलों में इनका परिहार (काट) होता है, इसलिए पूरी कुंडली देखें।`} en="A dosha is indicated. Many cases have cancellations, so check the full charts." /></p>}
        {res.approx && <p style={{ fontSize: 13 }}><Bi hi="जन्म समय के बिना दोपहर 12 बजे माना गया है, इसलिए नतीजा बदल सकता है।" en="Without a birth time, noon is assumed, so the result may differ." /></p>}
        <p style={{ fontSize: 14, marginBottom: 0 }}><Link href="/manglik"><Bi hi="मांगलिक जाँच करें →" en="Check Manglik →" /></Link> · <Link href="/kundli/matching"><Bi hi="लॉगिन करके पूरी रिपोर्ट और AI से सवाल →" en="Sign in for the full report and AI chat →" /></Link></p>
      </div>}
    </div>
  );
}
