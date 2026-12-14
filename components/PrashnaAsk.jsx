'use client';
// components/PrashnaAsk.jsx — /kundli/prashna: the question form. v20.4.
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import KundliCompare from '@/components/KundliCompare';
import { createClient } from '@/lib/supabase-browser';
import { useUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';
import { CATEGORIES } from '@/lib/prashna';
import { CITIES } from '@/lib/panchang';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '14px 16px', marginBottom: '12px' };

export default function PrashnaAsk() {
  const router = useRouter();
  const en = useUiLang() === 'en';
  const [ready, setReady] = useState(false);
  const [question, setQuestion] = useState('');
  const [category, setCategory] = useState('career');
  const [city, setCity] = useState(CITIES[0].slug);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    createClient().auth.getSession().then(({ data: { session } }) => { if (!session) router.push(loginUrlHere()); else setReady(true); });
  }, [router]);

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr('');
    try {
      const res = await fetch('/api/prashna', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, category, city, lang: en ? 'en' : 'hi' }) });
      const j = await res.json();
      if (!res.ok) { setErr(j.message || (en ? 'Something went wrong. Please try again.' : 'कुछ गड़बड़ हुई। कृपया पुनः प्रयास करें।')); setBusy(false); return; }
      router.push(`/kundli/prashna/${j.id}`);
    } catch { setErr(en ? 'Network problem. Please try again.' : 'नेटवर्क की समस्या। कृपया पुनः प्रयास करें।'); setBusy(false); }
  }

  if (!ready) return null;
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: C.primary, margin: '0 0 4px' }}><Bi hi="प्रश्न कुंडली" en="Prashna Kundli" /></h1>
      <p style={{ margin: '0 0 14px', fontSize: '14px', color: C.secondary, lineHeight: 1.75 }}>
        <Bi hi="जब जन्म-समय पक्का न हो या किसी एक बात का जवाब चाहिए, तब प्रश्न कुंडली देखी जाती है। यह उस क्षण और स्थान की कुंडली है जब आप प्रश्न पूछते हैं। मन में एक ही स्पष्ट प्रश्न रखें।"
            en="A Prashna Kundli is read when you want an answer to one matter. It is the chart of the moment and place you ask. Keep one clear question in mind." />
      </p>
      <KundliCompare highlight="prashna" />
      <form onSubmit={submit} style={card}>
        <label style={{ display: 'block', fontSize: '13px', color: C.tertiary, marginBottom: '4px' }}><Bi hi="आपका प्रश्न" en="Your question" /></label>
        <textarea value={question} onChange={e => setQuestion(e.target.value)} maxLength={200} rows={3} required
          placeholder={en ? 'e.g. Will I get the new job I interviewed for?' : 'जैसे: क्या मुझे उस नौकरी में चयन मिलेगा जिसका इंटरव्यू दिया है?'}
          style={{ width: '100%', boxSizing: 'border-box', fontSize: '16px', padding: '10px', borderRadius: '10px', border: `0.5px solid ${C.line}`, resize: 'vertical' }} />
        <p style={{ margin: '2px 0 12px', fontSize: '12px', color: C.tertiary, textAlign: 'right' }}>{question.length}/200</p>

        <div style={{ fontSize: '13px', color: C.tertiary, marginBottom: '6px' }}><Bi hi="विषय" en="Matter" /></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          {CATEGORIES.map(c => (
            <button type="button" key={c.key} onClick={() => setCategory(c.key)} aria-pressed={category === c.key}
              style={{ padding: '8px 13px', borderRadius: '999px', cursor: 'pointer', fontSize: '14px', border: `1px solid ${category === c.key ? '#b86a00' : C.line}`, background: category === c.key ? 'rgba(184,106,0,.12)' : 'transparent', color: C.primary }}>
              {en ? c.en : c.hi}
            </button>
          ))}
        </div>

        <label style={{ display: 'block', fontSize: '13px', color: C.tertiary, marginBottom: '4px' }}><Bi hi="आप किस शहर से पूछ रहे हैं" en="The city you are asking from" /></label>
        <select value={city} onChange={e => setCity(e.target.value)} style={{ minWidth: '200px', marginBottom: '14px' }}>
          {CITIES.map(c => <option key={c.slug} value={c.slug}>{c.hi} / {c.en}</option>)}
        </select>

        {err && <p style={{ margin: '0 0 10px', fontSize: '14px', color: 'var(--color-text-danger)' }}>{err}</p>}
        <button type="submit" disabled={busy || question.trim().length < 3} className="pub-btn pub-btn-gold" style={{ minHeight: '46px', width: '100%', cursor: busy ? 'wait' : 'pointer', opacity: busy || question.trim().length < 3 ? 0.6 : 1 }}>
          {busy ? <Bi hi="कुंडली बन रही है…" en="Casting the chart…" /> : <Bi hi="प्रश्न कुंडली देखें" en="Read the Prashna Kundli" />}
        </button>
        <p style={{ margin: '10px 0 0', fontSize: '12px', color: C.tertiary, lineHeight: 1.7 }}><Bi hi="प्रश्न का समय हमारा सर्वर तय करता है (भारतीय समय)। एक ही प्रश्न बार-बार न पूछें; 24 घंटे में 4 प्रश्न तक।" en="The time of the question is set by our server (Indian time). Please do not repeat the same question; up to 4 questions in 24 hours." /></p>
      </form>
      <p style={{ fontSize: '14px' }}><Link href="/kundli/prashna/history" style={{ color: 'var(--color-text-info)' }}><Bi hi="पुराने प्रश्न देखें →" en="See past questions →" /></Link></p>
    </div>
  );
}
