'use client';
// app/dashboard/page.jsx — v20.4 (was /profile until v20.2, then the old profile page). The signed-in person's home:
// profile, quick actions, the dasha running now, recent chats and Prashna questions, remedies, support, rating.
// Kundli management (add, edit, rectify, delete, additional info) lives in /kundli/saved; chats in /dashboard/chats.
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import SiteRatingWidget from '@/components/SiteRatingWidget';
import { createClient } from '@/lib/supabase-browser';
import { getRemedyTimeStatus } from '@/lib/date-format';
import { t, useUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';
import { categoryByKey } from '@/lib/prashna';

export const dynamic = 'force-dynamic';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)', gold: '#b86a00' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-lg)', padding: '1.1rem 1.25rem', marginBottom: '1rem' };
const label = { margin: '0 0 8px', fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: C.tertiary };
const input = { width: '100%', boxSizing: 'border-box', padding: '8px 10px', fontSize: '14px', borderRadius: 'var(--border-radius-md)', border: `0.5px solid ${C.line}` };
const ACTIONS = [
  ['/ai-astrologer', '✨', 'AI ज्योतिषी', 'AI Astrologer'], ['/kundli/saved', '🔮', 'मेरी कुंडलियाँ', 'My Kundlis'], ['/kundli/create', '➕', 'कुंडली बनाएँ', 'Create a Kundli'],
  ['/kundli/prashna', '❓', 'प्रश्न कुंडली', 'Prashna Kundli'], ['/kundli/matching', '💍', 'कुंडली मिलान', 'Kundli Milan'], ['/kundli/dasha', '⏳', 'दशा', 'Dasha'],
];

export default function Dashboard() {
  const supabase = createClient();
  const router = useRouter();
  const lang = useUiLang();
  const en = lang === 'en';
  const [profile, setProfile] = useState(null);
  const [usage, setUsage] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ full_name: '', mobile: '' });
  const [saving, setSaving] = useState(false);
  const [remedies, setRemedies] = useState([]);
  const [kundli, setKundli] = useState(undefined);       // the latest kundli, or null
  const [kundliCount, setKundliCount] = useState(0);
  const [dasha, setDasha] = useState(null);
  const [chats, setChats] = useState([]);
  const [prashnas, setPrashnas] = useState([]);

  useEffect(() => {
    loadAll();
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => { if (event === 'SIGNED_IN' && session) loadAll(); });
    return () => listener?.subscription?.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadAll() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { router.push(loginUrlHere()); return; }
    const uid = session.user.id;
    const today = new Date().toISOString().split('T')[0];
    const [prof, use, ks, cnt, ch, pr] = await Promise.all([
      supabase.from('user_profiles').select('*').eq('id', uid).maybeSingle(),
      supabase.from('usage_log').select('*').eq('user_id', uid).eq('log_date', today).maybeSingle(),
      supabase.from('saved_kundlis').select('id, full_name, dob').eq('user_id', uid).order('created_at', { ascending: false }).limit(1),
      supabase.from('saved_kundlis').select('id', { count: 'exact', head: true }).eq('user_id', uid),
      supabase.from('chat_sessions').select('id,title,updated_at').eq('user_id', uid).or('deleted_by_user.is.null,deleted_by_user.eq.false').order('updated_at', { ascending: false }).limit(5),
      supabase.from('prashna_charts').select('id, question, category, asked_at').eq('user_id', uid).is('deleted_at', null).order('created_at', { ascending: false }).limit(3),
    ]);
    setProfile(prof.data || { id: uid, email: session.user.email });
    setForm({ full_name: prof.data?.full_name || '', mobile: prof.data?.mobile || '' });
    setUsage(use.data || { chat_count: 0 });
    setKundli(ks.data?.[0] || null);
    setKundliCount(cnt.count || 0);
    setChats(ch.data || []);
    setPrashnas(pr.error ? [] : (pr.data || []));   // no table yet (migration 031 not run) = no list, not an error
    fetch('/api/remedies').then(r => r.json()).then(d => setRemedies(d.remedies || [])).catch(() => {});
    if (ks.data?.[0]) {
      fetch(`/api/kundli/timeline?kundli_id=${ks.data[0].id}&view=dasha`).then(r => (r.ok ? r.json() : null)).then(d => setDasha(d?.vimshottari?.current || null)).catch(() => {});
    }
  }

  async function saveProfile(e) {
    e.preventDefault();
    setSaving(true);
    await supabase.from('user_profiles').upsert({ id: profile.id, ...form });
    setProfile(p => ({ ...p, ...form }));
    setEditing(false); setSaving(false);
  }
  async function signOut() { await supabase.auth.signOut(); router.push('/login'); }

  const when = (iso) => new Date(iso).toLocaleDateString(en ? 'en-IN' : 'hi-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' });
  const pending = remedies.filter(r => r.status === 'pending');
  const activeNow = pending.filter(r => getRemedyTimeStatus(r).phase === 'active').length;

  if (!profile) return (
    <div className="lf-page" style={{ maxWidth: '720px', margin: '0 auto', padding: '1.5rem 1rem' }}>
      <div className="lf-skeleton" style={{ height: '100px', marginBottom: '12px' }} /><div className="lf-skeleton" style={{ height: '64px', marginBottom: '8px' }} /><div className="lf-skeleton" style={{ height: '64px' }} />
    </div>
  );
  const initials = (profile.full_name || profile.email || 'U').slice(0, 2).toUpperCase();
  const cur = dasha;

  return (
    <div className="lf-page" style={{ maxWidth: '720px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: C.primary, margin: '0 0 14px' }}><Bi hi="डैशबोर्ड" en="Dashboard" /></h1>

      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: editing || usage ? '1rem' : 0 }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-background-info)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, fontSize: '15px', color: 'var(--color-text-info)', flexShrink: 0 }}>{initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: 500, fontSize: '16px', margin: 0, color: C.primary }}>{profile.full_name || t('noName', lang)}</p>
            <p style={{ fontSize: '13px', color: C.secondary, margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profile.email}</p>
          </div>
          <button type="button" onClick={() => setEditing(e => !e)} style={{ fontSize: '13px', color: C.secondary, background: 'var(--color-background-secondary)', border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-md)', padding: '6px 12px', cursor: 'pointer' }}>{editing ? t('closeEdit', lang) : t('editProfile', lang)}</button>
        </div>
        {editing ? (
          <form onSubmit={saveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div><label style={{ fontSize: '12px', color: C.secondary, display: 'block', marginBottom: '4px' }}>{t('fullName', lang)}</label><input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} style={input} /></div>
              <div><label style={{ fontSize: '12px', color: C.secondary, display: 'block', marginBottom: '4px' }}>{t('mobileLabel', lang)}</label><input value={form.mobile} onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))} style={input} /></div>
            </div>
            <button type="submit" disabled={saving} style={{ padding: '9px', background: C.primary, color: C.card, border: 'none', borderRadius: 'var(--border-radius-md)', cursor: 'pointer', fontSize: '14px' }}>{saving ? t('saving', lang) : t('save', lang)}</button>
          </form>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '13px' }}>
            <div><span style={{ color: C.tertiary }}>{t('mobileLabel', lang)}: </span><span style={{ color: C.primary }}>{profile.mobile || '—'}</span></div>
            {usage && <div><span style={{ color: C.tertiary }}>{t('todaysChats', lang)}: </span><span style={{ color: C.primary }}>{usage.chat_count}</span></div>}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '1rem' }}>
        {ACTIONS.map(([href, glyph, hi, e]) => (
          <Link key={href} href={href} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', textDecoration: 'none', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-lg)', color: C.primary, fontSize: '14px', fontWeight: 500 }}>
            <span style={{ fontSize: '20px' }} aria-hidden="true">{glyph}</span><Bi hi={hi} en={e} />
          </Link>
        ))}
      </div>

      <div style={card}>
        <p style={label}><Bi hi="अभी चल रही दशा" en="Dasha running now" /></p>
        {kundli === undefined && <div className="lf-skeleton" style={{ height: '48px' }} />}
        {kundli === null && <p style={{ margin: 0, fontSize: '14px', color: C.secondary }}><Bi hi="कुंडली बनाते ही यहाँ आपकी चल रही दशा दिखेगी।" en="Once you create a kundli, your running dasha shows here." /> <Link href="/kundli/create" style={{ color: 'var(--color-text-info)' }}><Bi hi="कुंडली बनाएँ →" en="Create a Kundli →" /></Link></p>}
        {kundli && !cur && <p style={{ margin: 0, fontSize: '13px', color: C.tertiary }}>{kundli.full_name}</p>}
        {kundli && cur && (
          <>
            <p style={{ margin: '0 0 4px', fontSize: '13px', color: C.tertiary }}>{kundli.full_name} · {kundli.dob}</p>
            <p style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: C.primary }}>
              {en ? cur.mahaDasha.lord : cur.mahaDasha.lordHi} › {en ? cur.antarDasha.lord : cur.antarDasha.lordHi}{cur.pratyantarDasha ? ` › ${en ? cur.pratyantarDasha.lord : cur.pratyantarDasha.lordHi}` : ''}
            </p>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: C.secondary }}><Bi hi={`अंतर्दशा ${cur.antarDasha.daysLeft} दिन और चलेगी`} en={`The antardasha runs ${cur.antarDasha.daysLeft} more days`} /> · <Link href={`/kundli/dasha?k=${kundli.id}`} style={{ color: 'var(--color-text-info)' }}><Bi hi="पूरी दशा →" en="Full dasha →" /></Link></p>
          </>
        )}
        {kundliCount > 1 && <p style={{ margin: '8px 0 0', fontSize: '12px', color: C.tertiary }}><Bi hi={`आपकी ${kundliCount} कुंडलियाँ हैं; यहाँ सबसे नई दिख रही है।`} en={`You have ${kundliCount} kundlis; the newest is shown.`} /></p>}
      </div>

      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><p style={label}><Bi hi="हाल की बातचीत" en="Recent chats" /></p><Link href="/dashboard/chats" style={{ fontSize: '12px', color: 'var(--color-text-info)' }}><Bi hi="सभी →" en="All →" /></Link></div>
        {chats.length === 0 && <p style={{ margin: 0, fontSize: '14px', color: C.secondary }}><Bi hi="अभी कोई बातचीत नहीं।" en="No chats yet." /></p>}
        {chats.map((s, i) => (
          <Link key={s.id} href={`/ai-astrologer?session=${s.id}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '8px 0', textDecoration: 'none', borderTop: i ? `0.5px solid ${C.line}` : 'none', fontSize: '14px', color: C.primary }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title || (en ? 'Chat' : 'बातचीत')}</span><span style={{ color: C.tertiary, fontSize: '12px', flexShrink: 0 }}>{when(s.updated_at)}</span>
          </Link>
        ))}
      </div>

      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><p style={label}><Bi hi="प्रश्न कुंडली" en="Prashna Kundli" /></p><Link href="/kundli/prashna/history" style={{ fontSize: '12px', color: 'var(--color-text-info)' }}><Bi hi="सभी →" en="All →" /></Link></div>
        {prashnas.length === 0 && <p style={{ margin: 0, fontSize: '14px', color: C.secondary }}><Bi hi="कोई एक प्रश्न, उसी क्षण की कुंडली से।" en="One question, read from the chart of that moment." /> <Link href="/kundli/prashna" style={{ color: 'var(--color-text-info)' }}><Bi hi="प्रश्न पूछें →" en="Ask →" /></Link></p>}
        {prashnas.map((x, i) => (
          <Link key={x.id} href={`/kundli/prashna/${x.id}`} style={{ display: 'block', padding: '8px 0', textDecoration: 'none', borderTop: i ? `0.5px solid ${C.line}` : 'none' }}>
            <div style={{ fontSize: '12px', color: C.tertiary }}>{(() => { const c = categoryByKey(x.category); return c ? (en ? c.en : c.hi) : ''; })()} · {when(x.asked_at)}</div>
            <div style={{ fontSize: '14px', color: C.primary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>“{x.question}”</div>
          </Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', marginBottom: '1.25rem' }}>
        <Link href="/remedies" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '14px', textDecoration: 'none', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-lg)' }}>
          <span style={{ fontSize: '22px' }}>🪔</span><span style={{ fontSize: '13px', fontWeight: 500, color: C.primary }}>{t('myRemedies', lang)}</span>
          <span style={{ fontSize: '11px', color: C.tertiary }}>{activeNow > 0 ? `${activeNow} ${t('activeNow', lang)}` : t('remedyStart', lang)}</span>
        </Link>
        <Link href="/support" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '14px', textDecoration: 'none', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-lg)' }}>
          <span style={{ fontSize: '22px' }}>💬</span><span style={{ fontSize: '13px', fontWeight: 500, color: C.primary }}>{t('contactUs', lang)}</span>
          <span style={{ fontSize: '11px', color: C.tertiary }}>{t('contactUsSub', lang)}</span>
        </Link>
      </div>

      {profile.email === 'dendthdel@gmail.com' && (
        <Link href="/admin" style={{ display: 'block', textAlign: 'center', marginBottom: '8px', padding: '10px', fontSize: '14px', color: C.primary, background: 'var(--color-background-secondary)', border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-md)', textDecoration: 'none' }}>{t('adminPanel', lang)}</Link>
      )}
      <button type="button" onClick={signOut} style={{ width: '100%', padding: '10px', fontSize: '14px', color: C.secondary, background: 'none', border: `0.5px solid ${C.line}`, borderRadius: 'var(--border-radius-md)', cursor: 'pointer' }}>{t('logout', lang)}</button>

      <div style={{ marginTop: '2rem' }}><SiteRatingWidget feature="overall" lang={lang} title={t('rateTitle', lang)} /></div>
    </div>
  );
}
