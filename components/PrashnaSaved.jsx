'use client';
// components/PrashnaSaved.jsx — /kundli/prashna/[id] (mode="one") and /kundli/prashna/history (mode="list"). v20.4.
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import PrashnaView, { fmtWhen } from '@/components/PrashnaView';
import PrashnaFollowUps from '@/components/PrashnaFollowUps';
import { createClient } from '@/lib/supabase-browser';
import { useUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';
import { categoryByKey } from '@/lib/prashna';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '14px 16px', marginBottom: '10px' };

export default function PrashnaSaved({ mode, id }) {
  const router = useRouter();
  const en = useUiLang() === 'en';
  const [rows, setRows] = useState(null);
  const [row, setRow] = useState(undefined);

  useEffect(() => {
    const supabase = createClient();
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push(loginUrlHere()); return; }
      if (mode === 'one') {
        const { data } = await supabase.from('prashna_charts').select('*').eq('id', id).is('deleted_at', null).maybeSingle();
        setRow(data || null);
      } else {
        const { data } = await supabase.from('prashna_charts').select('id, question, category, asked_at, place_name, reading').eq('user_id', session.user.id).is('deleted_at', null).order('created_at', { ascending: false }).limit(100);
        setRows(data || []);
      }
    })();
  }, [router, mode, id]);

  async function remove(rid) {
    if (!window.confirm(en ? 'Delete this question?' : 'यह प्रश्न हटाएँ?')) return;
    const { error } = await createClient().from('prashna_charts').update({ deleted_at: new Date().toISOString() }).eq('id', rid);
    if (error) return;
    if (mode === 'one') router.push('/kundli/prashna/history'); else setRows(r => r.filter(x => x.id !== rid));
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: C.primary, margin: '0 0 12px' }}>{mode === 'one' ? <Bi hi="प्रश्न कुंडली" en="Prashna Kundli" /> : <Bi hi="पुराने प्रश्न" en="Past questions" />}</h1>

      {mode === 'one' && row === null && <p style={{ ...card, fontSize: '14px', color: C.secondary }}><Bi hi="यह प्रश्न नहीं मिला।" en="This question was not found." /> <Link href="/kundli/prashna/history" style={{ color: 'var(--color-text-info)' }}><Bi hi="पुराने प्रश्न" en="Past questions" /></Link></p>}
      {mode === 'one' && row && (<><PrashnaView row={row} /><PrashnaFollowUps id={row.id} initial={row.followups} /><p style={{ marginTop: '12px' }}><button type="button" onClick={() => remove(row.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-danger)', fontSize: '13px', padding: 0 }}><Bi hi="यह प्रश्न हटाएँ" en="Delete this question" /></button></p></>)}

      {mode === 'list' && rows && rows.length === 0 && (
        <div style={card}>
          <p style={{ margin: '0 0 10px', fontSize: '14px', color: C.secondary }}><Bi hi="अभी कोई प्रश्न नहीं पूछा।" en="You have not asked a question yet." /></p>
          <Link href="/kundli/prashna" className="pub-btn pub-btn-gold" style={{ minHeight: '44px' }}><Bi hi="प्रश्न पूछें" en="Ask a question" /></Link>
        </div>
      )}
      {mode === 'list' && rows && rows.map(x => {
        const cat = categoryByKey(x.category);
        return (
          <div key={x.id} style={{ ...card, display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <Link href={`/kundli/prashna/${x.id}`} style={{ flex: 1, textDecoration: 'none', color: 'inherit' }}>
              <div style={{ fontSize: '12px', color: C.tertiary }}>{cat && (en ? cat.en : cat.hi)} · {fmtWhen(x.asked_at, en)}</div>
              <div style={{ fontSize: '15px', color: C.primary, lineHeight: 1.55, margin: '2px 0' }}>“{x.question}”</div>
              <div style={{ fontSize: '12.5px', color: C.secondary }}><Bi hi={`${x.reading?.counts?.good ?? 0} अनुकूल · ${x.reading?.counts?.caution ?? 0} सावधानी`} en={`${x.reading?.counts?.good ?? 0} supportive · ${x.reading?.counts?.caution ?? 0} cautions`} /></div>
            </Link>
            <button type="button" onClick={() => remove(x.id)} aria-label="Delete" title={en ? 'Delete' : 'हटाएँ'} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.tertiary, fontSize: '16px' }}>✕</button>
          </div>
        );
      })}
      {mode === 'list' && <p style={{ fontSize: '14px' }}><Link href="/kundli/prashna" style={{ color: 'var(--color-text-info)' }}><Bi hi="नया प्रश्न पूछें →" en="Ask a new question →" /></Link></p>}
    </div>
  );
}
