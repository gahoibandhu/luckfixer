'use client';
// app/dashboard/page.jsx — "My account" (v20.8). The signed-in person's home, made to be read at a glance:
// who you are, your numbers, quick actions, the dasha running now, recent chats and Prashna questions, remedies, support.
// Editing the profile, language, reminders, data download and deletion are in /dashboard/settings; chats in /dashboard/chats; kundlis in /kundli/saved.
// Each block loads on its own: if one query fails the rest still show (a failed block says so and can be retried).
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import AccountTabs from '@/components/AccountTabs';
import SiteRatingWidget from '@/components/SiteRatingWidget';
import { createClient } from '@/lib/supabase-browser';
import { getRemedyTimeStatus } from '@/lib/date-format';
import { t, useUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';
import { categoryByKey } from '@/lib/prashna';

export const dynamic = 'force-dynamic';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '14px 18px', marginBottom: '14px' };
const label = { margin: 0, fontSize: '12px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: C.tertiary };
const ACTIONS = [
  ['/ai-astrologer', '✨', 'AI ज्योतिषी', 'AI Astrologer'], ['/kundli/saved', '🔮', 'मेरी कुंडलियाँ', 'My Kundlis'], ['/kundli/create', '➕', 'कुंडली बनाएँ', 'Create a Kundli'],
  ['/kundli/prashna', '❓', 'प्रश्न कुंडली', 'Prashna Kundli'], ['/kundli/matching', '💍', 'कुंडली मिलान', 'Kundli Milan'], ['/kundli/dasha', '⏳', 'दशा', 'Dasha'],
];

function BlockError({ onRetry }) {
  return (
    <p role="alert" style={{ margin: '8px 0 0', fontSize: '13.5px', color: 'var(--color-text-danger)' }}>
      <Bi hi="यह हिस्सा अभी लोड नहीं हो पाया।" en="This part could not be loaded." />{' '}
      <button type="button" onClick={onRetry} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline', color: 'var(--color-text-info)', fontSize: '13.5px' }}><Bi hi="फिर से कोशिश करें" en="Try again" /></button>
    </p>
  );
}

export default function Dashboard() {
  const supabase = createClient();
  const router = useRouter();
  const lang = useUiLang();
  const en = lang === 'en';
  const [uid, setUid] = useState(null);
  const [profile, setProfile] = useState(undefined);     // undefined = loading, null = failed
  const [usage, setUsage] = useState(null);
  const [counts, setCounts] = useState({ kundlis: null, chats: null, prashna: null });
  const [kundli, setKundli] = useState(undefined);
  const [dasha, setDasha] = useState(undefined);         // undefined loading, null unavailable
  const [chats, setChats] = useState(undefined);         // undefined loading, null failed
  const [prashnas, setPrashnas] = useState(undefined);
  const [remedies, setRemedies] = useState(null);

  const loadAll = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { router.push(loginUrlHere()); return; }
    const id = session.user.id;
    setUid(id);
    const today = new Date().toISOString().split('T')[0];
    const q = {
      prof: supabase.from('user_profiles').select('*').eq('id', id).maybeSingle(),
      use: supabase.from('usage_log').select('*').eq('user_id', id).eq('log_date', today).maybeSingle(),
      ks: supabase.from('saved_kundlis').select('id, full_name, dob').eq('user_id', id).order('created_at', { ascending: false }).limit(1),
      kc: supabase.from('saved_kundlis').select('id', { count: 'exact', head: true }).eq('user_id', id),
      cc: supabase.from('chat_sessions').select('id', { count: 'exact', head: true }).eq('user_id', id).or('deleted_by_user.is.null,deleted_by_user.eq.false'),
      ch: supabase.from('chat_sessions').select('id,title,updated_at').eq('user_id', id).or('deleted_by_user.is.null,deleted_by_user.eq.false').order('updated_at', { ascending: false }).limit(5),
      pc: supabase.from('prashna_charts').select('id', { count: 'exact', head: true }).eq('user_id', id).is('deleted_at', null),
      pr: supabase.from('prashna_charts').select('id, question, category, asked_at').eq('user_id', id).is('deleted_at', null).order('created_at', { ascending: false }).limit(3),
    };
    const r = await Promise.allSettled(Object.values(q));
    const ok = (i) => (r[i].status === 'fulfilled' && !r[i].value.error ? r[i].value : null);
    const [prof, use, ks, kc, cc, ch, pc, pr] = [0, 1, 2, 3, 4, 5, 6, 7].map(ok);
    setProfile(prof ? (prof.data || { id, email: session.user.email }) : null);
    setUsage(use?.data || { chat_count: 0 });
    setKundli(ks ? (ks.data?.[0] || null) : null);
    setChats(ch ? (ch.data || []) : null);
    setPrashnas(pr ? (pr.data || []) : []);     // no table yet (migration 031 not run) simply means no list
    setCounts({ kundlis: kc?.count ?? null, chats: cc?.count ?? null, prashna: pc?.count ?? null });
    fetch('/api/remedies').then(x => x.json()).then(d => setRemedies(d.remedies || [])).catch(() => {});
    const k = ks?.data?.[0];
    if (k) fetch(`/api/kundli/timeline?kundli_id=${k.id}&view=dasha`).then(x => (x.ok ? x.json() : null)).then(d => setDasha(d?.vimshottari?.current || null)).catch(() => setDasha(null));
    else setDasha(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadAll();
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => { if (event === 'SIGNED_IN' && session) loadAll(); });
    return () => listener?.subscription?.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const when = (iso) => new Date(iso).toLocaleDateString(en ? 'en-IN' : 'hi-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' });
  const activeNow = (remedies || []).filter(r => r.status === 'pending' && getRemedyTimeStatus(r).phase === 'active').length;
  const name = profile?.full_name;
  const initials = (name || profile?.email || 'U').trim().slice(0, 2).toUpperCase();
  const cur = dasha;
  const stat = (n, hi, e, href) => (
    <Link href={href} style={{ flex: '1 1 0', minWidth: '96px', textDecoration: 'none', textAlign: 'center', padding: '12px 8px', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px' }}>
      <div style={{ fontSize: '24px', fontWeight: 700, color: C.primary }}>{n ?? '–'}</div>
      <div style={{ fontSize: '12.5px', color: C.secondary }}><Bi hi={hi} en={e} /></div>
    </Link>
  );

  return (
    <div className="lf-page" style={{ maxWidth: '720px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: C.primary, margin: '0 0 12px' }}><Bi hi="मेरा खाता" en="My account" /></h1>
      <AccountTabs />

      {profile === undefined && <div className="lf-skeleton" style={{ height: '88px', marginBottom: '14px' }} />}
      {profile === null && (
        <div style={{ ...card, borderColor: 'var(--color-text-danger)' }} role="alert">
          <p style={{ margin: '0 0 10px', fontSize: '14px', color: C.primary }}><Bi hi="आपकी प्रोफ़ाइल अभी लोड नहीं हो पाई।" en="Your profile could not be loaded right now." /></p>
          <button type="button" onClick={loadAll} className="pub-btn pub-btn-gold" style={{ minHeight: '42px', cursor: 'pointer' }}><Bi hi="फिर से कोशिश करें" en="Try again" /></button>
        </div>
      )}
      {profile && (
        <>
          <section style={{ ...card, display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <div aria-hidden="true" style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'var(--color-background-info)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '16px', color: 'var(--color-text-info)', flexShrink: 0 }}>{initials}</div>
            <div style={{ flex: '1 1 160px', minWidth: 0 }}>
              <p style={{ fontWeight: 600, fontSize: '17px', margin: 0, color: C.primary }}>{name || <Bi hi="नाम जोड़ें" en="Add your name" />}</p>
              <p style={{ fontSize: '13px', color: C.secondary, margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profile.email}</p>
              {usage && <p style={{ fontSize: '12.5px', color: C.tertiary, margin: '4px 0 0' }}><Bi hi={`आज की बातचीत: ${usage.chat_count}`} en={`Chats today: ${usage.chat_count}`} /></p>}
            </div>
            <Link href="/dashboard/settings" className="pub-btn" style={{ minHeight: '40px', fontSize: '13.5px', border: '1px solid var(--color-border-secondary)', color: C.primary }}><Bi hi="प्रोफ़ाइल बदलें" en="Edit profile" /></Link>
          </section>

          {!name && (
            <p style={{ ...card, fontSize: '14px', lineHeight: 1.7, color: C.primary, borderColor: '#b86a00' }}>
              <Bi hi="अपना नाम जोड़ दें, ताकि सहायता और ईमेल में आपका नाम आए।" en="Add your name so support and e-mails can address you." /> <Link href="/dashboard/settings" style={{ color: 'var(--color-text-info)' }}><Bi hi="जोड़ें →" en="Add it →" /></Link>
            </p>
          )}

          <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
            {stat(counts.kundlis, 'कुंडलियाँ', 'Kundlis', '/kundli/saved')}
            {stat(counts.chats, 'बातचीत', 'Chats', '/dashboard/chats')}
            {stat(counts.prashna, 'प्रश्न', 'Questions', '/kundli/prashna/history')}
          </div>
        </>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '14px' }}>
        {ACTIONS.map(([href, glyph, hi, e]) => (
          <Link key={href} href={href} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', textDecoration: 'none', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', color: C.primary, fontSize: '14px', fontWeight: 500 }}>
            <span style={{ fontSize: '20px' }} aria-hidden="true">{glyph}</span><Bi hi={hi} en={e} />
          </Link>
        ))}
      </div>

      <section style={card}>
        <p style={label}><Bi hi="अभी चल रही दशा" en="Dasha running now" /></p>
        {kundli === undefined && <div className="lf-skeleton" style={{ height: '48px', marginTop: '8px' }} />}
        {kundli === null && <p style={{ margin: '8px 0 0', fontSize: '14px', color: C.secondary }}><Bi hi="कुंडली बनाते ही यहाँ आपकी चल रही दशा दिखेगी।" en="Once you create a kundli, your running dasha shows here." /> <Link href="/kundli/create" style={{ color: 'var(--color-text-info)' }}><Bi hi="कुंडली बनाएँ →" en="Create a Kundli →" /></Link></p>}
        {kundli && dasha === undefined && <div className="lf-skeleton" style={{ height: '48px', marginTop: '8px' }} />}
        {kundli && dasha === null && <p style={{ margin: '8px 0 0', fontSize: '13.5px', color: C.secondary }}>{kundli.full_name} · <Link href={`/kundli/dasha?k=${kundli.id}`} style={{ color: 'var(--color-text-info)' }}><Bi hi="दशा देखें →" en="See the dasha →" /></Link></p>}
        {kundli && cur && (
          <>
            <p style={{ margin: '8px 0 4px', fontSize: '13px', color: C.tertiary }}>{kundli.full_name} · {kundli.dob}</p>
            <p style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: C.primary }}>{en ? cur.mahaDasha.lord : cur.mahaDasha.lordHi} › {en ? cur.antarDasha.lord : cur.antarDasha.lordHi}{cur.pratyantarDasha ? ` › ${en ? cur.pratyantarDasha.lord : cur.pratyantarDasha.lordHi}` : ''}</p>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: C.secondary }}><Bi hi={`अंतर्दशा ${cur.antarDasha.daysLeft} दिन और चलेगी`} en={`The antardasha runs ${cur.antarDasha.daysLeft} more days`} /> · <Link href={`/kundli/dasha?k=${kundli.id}`} style={{ color: 'var(--color-text-info)' }}><Bi hi="पूरी दशा →" en="Full dasha →" /></Link></p>
          </>
        )}
        {counts.kundlis > 1 && <p style={{ margin: '8px 0 0', fontSize: '12px', color: C.tertiary }}><Bi hi="सबसे नई कुंडली दिख रही है।" en="Showing your newest kundli." /></p>}
      </section>

      <section style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><p style={label}><Bi hi="हाल की बातचीत" en="Recent chats" /></p><Link href="/dashboard/chats" style={{ fontSize: '12.5px', color: 'var(--color-text-info)' }}><Bi hi="सभी →" en="All →" /></Link></div>
        {chats === undefined && <div className="lf-skeleton" style={{ height: '40px', marginTop: '8px' }} />}
        {chats === null && <BlockError onRetry={loadAll} />}
        {chats && chats.length === 0 && <p style={{ margin: '8px 0 0', fontSize: '14px', color: C.secondary }}><Bi hi="अभी कोई बातचीत नहीं।" en="No chats yet." /> <Link href="/ai-astrologer" style={{ color: 'var(--color-text-info)' }}><Bi hi="शुरू करें →" en="Start one →" /></Link></p>}
        {chats && chats.map((s, i) => (
          <Link key={s.id} href={`/ai-astrologer?session=${s.id}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '9px 0', textDecoration: 'none', borderTop: i ? `0.5px solid ${C.line}` : 'none', fontSize: '14px', color: C.primary, marginTop: i ? 0 : '6px' }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title || (en ? 'Chat' : 'बातचीत')}</span><span style={{ color: C.tertiary, fontSize: '12px', flexShrink: 0 }}>{when(s.updated_at)}</span>
          </Link>
        ))}
      </section>

      <section style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><p style={label}><Bi hi="प्रश्न कुंडली" en="Prashna Kundli" /></p><Link href="/kundli/prashna/history" style={{ fontSize: '12.5px', color: 'var(--color-text-info)' }}><Bi hi="सभी →" en="All →" /></Link></div>
        {prashnas === undefined && <div className="lf-skeleton" style={{ height: '40px', marginTop: '8px' }} />}
        {prashnas && prashnas.length === 0 && <p style={{ margin: '8px 0 0', fontSize: '14px', color: C.secondary }}><Bi hi="कोई एक प्रश्न, उसी क्षण की कुंडली से।" en="One question, read from the chart of that moment." /> <Link href="/kundli/prashna" style={{ color: 'var(--color-text-info)' }}><Bi hi="प्रश्न पूछें →" en="Ask →" /></Link></p>}
        {prashnas && prashnas.map((x, i) => {
          const c = categoryByKey(x.category);
          return (
            <Link key={x.id} href={`/kundli/prashna/${x.id}`} style={{ display: 'block', padding: '9px 0', textDecoration: 'none', borderTop: i ? `0.5px solid ${C.line}` : 'none', marginTop: i ? 0 : '6px' }}>
              <div style={{ fontSize: '12px', color: C.tertiary }}>{c ? (en ? c.en : c.hi) : ''} · {when(x.asked_at)}</div>
              <div style={{ fontSize: '14px', color: C.primary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>“{x.question}”</div>
            </Link>
          );
        })}
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', marginBottom: '14px' }}>
        <Link href="/remedies" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '14px', textDecoration: 'none', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px' }}>
          <span style={{ fontSize: '22px' }}>🪔</span><span style={{ fontSize: '14px', fontWeight: 600, color: C.primary }}>{t('myRemedies', lang)}</span>
          <span style={{ fontSize: '12px', color: C.tertiary }}>{activeNow > 0 ? `${activeNow} ${t('activeNow', lang)}` : t('remedyStart', lang)}</span>
        </Link>
        <Link href="/support" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '14px', textDecoration: 'none', background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px' }}>
          <span style={{ fontSize: '22px' }}>💬</span><span style={{ fontSize: '14px', fontWeight: 600, color: C.primary }}>{t('contactUs', lang)}</span>
          <span style={{ fontSize: '12px', color: C.tertiary }}>{t('contactUsSub', lang)}</span>
        </Link>
      </div>

      {profile?.email === 'dendthdel@gmail.com' && (
        <Link href="/admin" style={{ display: 'block', textAlign: 'center', marginBottom: '8px', padding: '10px', fontSize: '14px', color: C.primary, background: 'var(--color-background-secondary)', border: `0.5px solid ${C.line}`, borderRadius: '10px', textDecoration: 'none' }}>{t('adminPanel', lang)}</Link>
      )}

      <div style={{ marginTop: '1.5rem' }}><SiteRatingWidget feature="overall" lang={lang} title={t('rateTitle', lang)} /></div>
    </div>
  );
}
