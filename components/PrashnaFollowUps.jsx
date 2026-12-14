'use client';
// components/PrashnaFollowUps.jsx — "ask more about this reading" under a saved Prashna (v20.5). Up to 5; answers use only the reading's own flags.
import { useState } from 'react';
import Bi from '@/components/Bi';
import { useUiLang } from '@/lib/i18n';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)' };
const LIMIT = 5;

export default function PrashnaFollowUps({ id, initial }) {
  const en = useUiLang() === 'en';
  const [items, setItems] = useState(Array.isArray(initial) ? initial : []);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function ask(e) {
    e.preventDefault();
    if (busy || q.trim().length < 3) return;
    setBusy(true); setErr('');
    try {
      const res = await fetch(`/api/prashna/${id}/followup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, lang: en ? 'en' : 'hi' }) });
      const j = await res.json();
      if (!res.ok) setErr(j.message || (en ? 'Something went wrong.' : 'कुछ गड़बड़ हुई।')); else { setItems(j.followups); setQ(''); }
    } catch { setErr(en ? 'Network problem. Please try again.' : 'नेटवर्क की समस्या। कृपया पुनः प्रयास करें।'); }
    setBusy(false);
  }

  return (
    <section style={{ background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '14px 16px', margin: '12px 0' }}>
      <h2 style={{ fontSize: '15px', margin: '0 0 8px', color: C.primary }}><Bi hi="इसी कुंडली पर आगे पूछें" en="Ask more about this reading" /></h2>
      {items.map((f, i) => (
        <div key={i} style={{ padding: '8px 0', borderTop: i ? `0.5px solid ${C.line}` : 'none' }}>
          <p style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 600, color: C.primary }}>“{f.q}”</p>
          <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.8, color: C.secondary }}>{f.a}</p>
        </div>
      ))}
      {items.length < LIMIT ? (
        <form onSubmit={ask} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: items.length ? '10px' : 0 }}>
          <input value={q} onChange={e => setQ(e.target.value)} maxLength={200} placeholder={en ? 'e.g. Is it better to wait a month?' : 'जैसे: क्या एक महीना रुकना बेहतर है?'}
            style={{ flex: '1 1 240px', minWidth: 0, fontSize: '16px', padding: '9px 10px', borderRadius: '10px', border: `0.5px solid ${C.line}` }} aria-label={en ? 'Your follow-up question' : 'आपका आगे का प्रश्न'} />
          <button type="submit" disabled={busy || q.trim().length < 3} className="pub-btn pub-btn-gold" style={{ minHeight: '42px', cursor: busy ? 'wait' : 'pointer', opacity: busy || q.trim().length < 3 ? 0.6 : 1 }}>
            {busy ? <Bi hi="सोच रहे हैं…" en="Thinking…" /> : <Bi hi="पूछें" en="Ask" />}
          </button>
        </form>
      ) : <p style={{ margin: '8px 0 0', fontSize: '13px', color: C.tertiary }}><Bi hi="इस कुंडली पर 5 आगे के प्रश्न पूरे हुए। नई बात के लिए नया प्रश्न पूछें।" en="The 5 follow-up questions on this reading are used. Ask a new question for something new." /></p>}
      {err && <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--color-text-danger)' }}>{err}</p>}
      <p style={{ margin: '8px 0 0', fontSize: '11.5px', color: C.tertiary }}><Bi hi="उत्तर केवल इसी कुंडली के संकेतों से दिए जाते हैं; पक्की भविष्यवाणी नहीं।" en="Answers use only this reading's own signs; they are not firm predictions." /> {items.length}/{LIMIT}</p>
    </section>
  );
}
