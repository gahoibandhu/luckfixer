'use client';
// components/KundliTimeline.jsx — /kundli/dasha (mode="dasha") and /kundli/gochar (mode="gochar"), v20.3.
// Pick one of your saved kundlis; the numbers come from /api/kundli/timeline (calculated, not written by an AI).
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import { createClient } from '@/lib/supabase-browser';
import { useUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)', gold: '#b86a00' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '14px 16px', marginBottom: '12px' };
const PL = { Sun: 'सूर्य', Moon: 'चंद्र', Mars: 'मंगल', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु' };

export default function KundliTimeline({ mode }) {
  const router = useRouter();
  const en = useUiLang() === 'en';
  const [kundlis, setKundlis] = useState(null);
  const [sel, setSel] = useState(null);
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString(en ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const lord = (l, hi) => (en ? l : (hi || PL[l] || l));

  useEffect(() => {
    const supabase = createClient();
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push(loginUrlHere()); return; }
      const { data: rows, error } = await supabase.from('saved_kundlis').select('id, full_name, dob, birth_place, created_at').eq('user_id', session.user.id).order('created_at', { ascending: false });
      if (error) { setErr(error.message); setKundlis([]); return; }
      setKundlis(rows || []);
      const wanted = new URLSearchParams(window.location.search).get('k');
      setSel((rows || []).find(r => r.id === wanted)?.id || rows?.[0]?.id || null);
    })();
  }, [router]);

  useEffect(() => {
    if (!sel) return;
    let live = true;
    setBusy(true); setErr(''); setData(null);
    fetch(`/api/kundli/timeline?kundli_id=${encodeURIComponent(sel)}&view=${mode}`)
      .then(async r => { const j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.error || 'error'), { code: j.code }); return j; })
      .then(j => { if (live) setData(j); })
      .catch(e => { if (live) setErr(e.code === 'no_moon' ? 'no_moon' : (e.message || 'error')); })
      .finally(() => { if (live) setBusy(false); });
    return () => { live = false; };
  }, [sel, mode]);

  const today = data?.today || new Date().toISOString().slice(0, 10);
  const seg = useMemo(() => {
    if (mode !== 'gochar' || !data?.segments) return null;
    const cur = data.segments.filter(s => s.start <= today && s.end >= today);
    return { cur, next: data.segments.filter(s => s.start > today), past: data.segments.filter(s => s.end < today).reverse() };
  }, [data, mode, today]);

  const title = mode === 'dasha' ? { hi: 'विंशोत्तरी दशा', en: 'Vimshottari Dasha' } : { hi: 'गोचर फल', en: 'Gochar (transits)' };
  const sub = mode === 'dasha'
    ? { hi: 'आपकी कुंडली की महादशा, अंतर्दशा और प्रत्यंतर दशा — तारीखों के साथ।', en: 'The mahadasha, antardasha and pratyantar dasha of your kundli, with dates.' }
    : { hi: 'मंगल, गुरु और शनि आपकी चंद्र राशि से किस भाव में हैं — पिछले 2 से अगले 3 साल।', en: 'Where Mars, Jupiter and Saturn stand from your Moon sign: the last 2 to the next 3 years.' };

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: C.primary, margin: '0 0 4px' }}><Bi hi={title.hi} en={title.en} /></h1>
      <p style={{ margin: '0 0 14px', fontSize: '14px', color: C.secondary, lineHeight: 1.7 }}><Bi hi={sub.hi} en={sub.en} /></p>

      {kundlis && kundlis.length === 0 && (
        <div style={card}>
          <p style={{ margin: '0 0 10px', fontSize: '14px', color: C.secondary }}><Bi hi="पहले अपनी कुंडली बनाएँ।" en="Create your kundli first." /></p>
          <Link href="/kundli/create" className="pub-btn pub-btn-gold" style={{ minHeight: '44px' }}><Bi hi="कुंडली बनाएँ" en="Create a Kundli" /></Link>
        </div>
      )}

      {kundlis && kundlis.length > 0 && (
        <div style={{ ...card, display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <label style={{ fontSize: '12px', color: C.tertiary }}><Bi hi="कुंडली" en="Kundli" /><br />
            <select value={sel || ''} onChange={e => setSel(e.target.value)} style={{ minWidth: '210px', marginTop: '2px' }}>
              {kundlis.map(k => <option key={k.id} value={k.id}>{k.full_name} · {k.dob}</option>)}
            </select></label>
          <span style={{ marginLeft: 'auto', display: 'flex', gap: '12px', fontSize: '13px' }}>
            <Link href={mode === 'dasha' ? `/kundli/gochar?k=${sel || ''}` : `/kundli/dasha?k=${sel || ''}`} style={{ color: 'var(--color-text-info)' }}>{mode === 'dasha' ? <Bi hi="गोचर देखें →" en="See gochar →" /> : <Bi hi="दशा देखें →" en="See dasha →" />}</Link>
            <Link href={`/ai-astrologer?kundliId=${sel || ''}`} style={{ color: 'var(--color-text-info)' }}><Bi hi="AI से पूछें →" en="Ask the AI →" /></Link>
          </span>
        </div>
      )}

      {busy && <p style={{ fontSize: '14px', color: C.tertiary }}><Bi hi="गणना हो रही है…" en="Calculating…" /></p>}
      {err === 'no_moon' && <p style={{ ...card, fontSize: '14px', color: 'var(--color-text-warning)' }}><Bi hi="इस कुंडली में चंद्रमा की स्थिति सहेजी नहीं है। इसे ‘मेरी कुंडलियाँ’ से दोबारा बनाकर देखें।" en="This kundli has no stored Moon position. Please create it again from My Kundlis." /></p>}
      {err && err !== 'no_moon' && <p style={{ ...card, fontSize: '14px', color: 'var(--color-text-danger)' }}>{err}</p>}

      {data && mode === 'dasha' && (() => {
        const v = data.vimshottari, cur = v.current;
        return (
          <>
            <p style={{ margin: '0 0 10px', fontSize: '13px', color: C.secondary }}><Bi hi={`जन्म नक्षत्र का स्वामी: ${lord(v.moonNakshatra.lord, v.moonNakshatra.lordHi)}`} en={`Birth-nakshatra lord: ${v.moonNakshatra.lord}`} /> · <Bi hi={`चंद्र राशि: ${data.moon.sign}`} en={`Moon sign: ${data.moon.sign}`} /></p>
            <section style={{ ...card, borderColor: C.gold }}>
              <h2 style={{ fontSize: '15px', margin: '0 0 8px', color: C.primary }}><Bi hi="अभी चल रही दशा" en="Running now" /></h2>
              {[['महादशा', 'Mahadasha', cur.mahaDasha], ['अंतर्दशा', 'Antardasha', cur.antarDasha], ['प्रत्यंतर दशा', 'Pratyantar', cur.pratyantarDasha]].map(([hi, e, p]) => p && (
                <div key={e} style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap', padding: '8px 0', borderTop: `0.5px solid ${C.line}` }}>
                  <span style={{ color: C.tertiary, fontSize: '13px', minWidth: '96px' }}><Bi hi={hi} en={e} /></span>
                  <b style={{ color: C.primary, fontSize: '16px', minWidth: '64px' }}>{lord(p.lord, p.lordHi)}</b>
                  <span style={{ color: C.secondary, fontSize: '13px', marginLeft: 'auto' }}>{fmt(p.start)} → {fmt(p.end)} · <Bi hi={`${p.daysLeft} दिन बाकी`} en={`${p.daysLeft} days left`} /></span>
                </div>
              ))}
            </section>
            {cur.allPratyantar?.length > 0 && (
              <section style={card}>
                <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: C.primary }}><Bi hi={`${lord(cur.antarDasha.lord, cur.antarDasha.lordHi)} की अंतर्दशा में प्रत्यंतर`} en={`Pratyantar inside ${cur.antarDasha.lord} antardasha`} /></h2>
                {cur.allPratyantar.map((p, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '7px 0', borderTop: i ? `0.5px solid ${C.line}` : 'none', fontSize: '14px', fontWeight: p.isCurrent ? 700 : 400, color: p.isCurrent ? C.gold : C.primary }}>
                    <span>{lord(p.lord, p.lordHi)}{p.isCurrent && <small> ●</small>}</span><span style={{ color: p.isCurrent ? C.gold : C.secondary }}>{fmt(p.start)} → {fmt(p.end)}</span>
                  </div>
                ))}
              </section>
            )}
            <section style={card}>
              <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: C.primary }}><Bi hi="पूरे जीवन की महादशाएँ" en="Mahadashas of the whole life" /></h2>
              {v.mahadashas.map((md, i) => (
                <details key={i} open={md.isCurrent} style={{ borderTop: i ? `0.5px solid ${C.line}` : 'none', padding: '8px 0' }}>
                  <summary style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '15px', fontWeight: md.isCurrent ? 700 : 500, color: md.isCurrent ? C.gold : C.primary }}>
                    <span>{lord(md.lord, md.lordHi)} <small style={{ color: C.tertiary, fontWeight: 400 }}><Bi hi={`${md.years} वर्ष`} en={`${md.years} yrs`} /></small></span>
                    <span style={{ fontSize: '13px', color: C.secondary, fontWeight: 400 }}>{fmt(md.start)} → {fmt(md.end)}</span>
                  </summary>
                  <div style={{ padding: '6px 0 2px 14px' }}>
                    {md.antarDashas.map((ad, j) => (
                      <div key={j} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '4px 0', fontSize: '13.5px', fontWeight: ad.isCurrent ? 700 : 400, color: ad.isCurrent ? C.gold : C.secondary }}>
                        <span>{lord(ad.lord, ad.lordHi)}</span><span>{fmt(ad.start)} → {fmt(ad.end)}</span>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </section>
          </>
        );
      })()}

      {data && mode === 'gochar' && seg && (
        <>
          <p style={{ margin: '0 0 10px', fontSize: '13px', color: C.secondary }}><Bi hi={`चंद्र राशि: ${data.moon.sign} · भाव चंद्र राशि से गिने गए हैं`} en={`Moon sign: ${data.moon.sign} · houses are counted from the Moon`} /></p>
          <section style={{ ...card, borderColor: C.gold }}>
            <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: C.primary }}><Bi hi="अभी" en="Right now" /></h2>
            {seg.cur.map((s, i) => <Segment key={i} s={s} en={en} fmt={fmt} lord={lord} first={i === 0} />)}
          </section>
          <section style={card}>
            <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: C.primary }}><Bi hi="आगे के बदलाव" en="What changes next" /></h2>
            {seg.next.slice(0, 8).map((s, i) => <Segment key={i} s={s} en={en} fmt={fmt} lord={lord} first={i === 0} />)}
          </section>
          <details style={card}>
            <summary style={{ cursor: 'pointer', fontSize: '15px', fontWeight: 500, color: C.primary }}><Bi hi="पिछले 2 साल" en="The last 2 years" /></summary>
            {seg.past.map((s, i) => <Segment key={i} s={s} en={en} fmt={fmt} lord={lord} first={i === 0} />)}
          </details>
        </>
      )}

      <p style={{ ...card, fontSize: '12.5px', lineHeight: 1.75, color: C.secondary }}>
        {mode === 'dasha'
          ? <Bi hi="विंशोत्तरी दशा चंद्रमा के नक्षत्र और अंश से सीधी गणना है (लाहिड़ी अयनांश), कोई AI अनुमान नहीं। दशा का मतलब समझने के लिए AI ज्योतिषी से पूछ सकते हैं।" en="The Vimshottari dasha is direct arithmetic from the Moon’s nakshatra and degree (Lahiri ayanamsa), with no AI guesswork. To understand what a dasha means for you, ask the AI astrologer." />
          : <Bi hi="गोचर में केवल मंगल, गुरु और शनि लिए गए हैं, क्योंकि बाकी ग्रह बहुत जल्दी राशि बदलते हैं। फल का वर्णन परंपरागत है और सामान्य है; आपकी कुंडली के पूरे संदर्भ के लिए AI ज्योतिषी से पूछें। फल का पाठ हिंदी में है।" en="Only Mars, Jupiter and Saturn are shown, because the other planets change sign too quickly. The descriptions are traditional and general; for the full context of your own chart, ask the AI astrologer. The description text is in Hindi." />}
      </p>
    </div>
  );
}

function Segment({ s, en, fmt, lord, first }) {
  return (
    <div style={{ padding: '10px 0', borderTop: first ? 'none' : `0.5px solid ${C.line}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', fontSize: '14px' }}>
        <b style={{ color: C.primary }}>{lord(s.planet, s.planetHi)} · <Bi hi={`${s.house}वें भाव`} en={`house ${s.house}`} /> <small style={{ color: C.tertiary, fontWeight: 400 }}>({s.sign})</small></b>
        <span style={{ color: C.secondary, fontSize: '13px' }}>{fmt(s.start)} → {fmt(s.end)}</span>
      </div>
      {s.text && <p style={{ margin: '4px 0 0', fontSize: '13.5px', lineHeight: 1.75, color: C.secondary }}>{s.text}</p>}
    </div>
  );
}
