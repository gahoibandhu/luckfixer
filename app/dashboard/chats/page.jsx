'use client';
// app/dashboard/chats/page.jsx — all the signed-in person's AI chats (newest first). Opening one continues it in /ai-astrologer?session=<id>. v20.4.
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import { createClient } from '@/lib/supabase-browser';
import { useUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';

export const dynamic = 'force-dynamic';

export default function ChatHistory() {
  const router = useRouter();
  const en = useUiLang() === 'en';
  const [rows, setRows] = useState(null);

  useEffect(() => {
    const supabase = createClient();
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push(loginUrlHere()); return; }
      const { data } = await supabase.from('chat_sessions').select('id,title,updated_at').eq('user_id', session.user.id).or('deleted_by_user.is.null,deleted_by_user.eq.false').order('updated_at', { ascending: false }).limit(100);
      setRows(data || []);
    })();
  }, [router]);

  const when = (iso) => new Date(iso).toLocaleDateString(en ? 'en-IN' : 'hi-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' });
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: 'var(--color-text-primary)', margin: '0 0 12px' }}><Bi hi="मेरी बातचीत" en="My chats" /></h1>
      {rows === null && <div className="lf-skeleton" style={{ height: '64px' }} />}
      {rows && rows.length === 0 && (
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: '14px', padding: '14px 16px' }}>
          <p style={{ margin: '0 0 10px', fontSize: '14px', color: 'var(--color-text-secondary)' }}><Bi hi="अभी कोई बातचीत नहीं।" en="No chats yet." /></p>
          <Link href="/ai-astrologer" className="pub-btn pub-btn-gold" style={{ minHeight: '44px' }}><Bi hi="AI ज्योतिषी से पूछें" en="Ask the AI Astrologer" /></Link>
        </div>
      )}
      {rows && rows.map(s => (
        <Link key={s.id} href={`/ai-astrologer?session=${s.id}`} style={{ display: 'block', textDecoration: 'none', background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: '14px', padding: '12px 16px', marginBottom: '8px' }}>
          <div style={{ fontSize: '15px', color: 'var(--color-text-primary)', lineHeight: 1.5 }}>{s.title || (en ? 'Chat' : 'बातचीत')}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{when(s.updated_at)}</div>
        </Link>
      ))}
      <p style={{ fontSize: '14px', marginTop: '14px' }}><Link href="/dashboard" style={{ color: 'var(--color-text-info)' }}><Bi hi="← डैशबोर्ड" en="← Dashboard" /></Link></p>
    </div>
  );
}
