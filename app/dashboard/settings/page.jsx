'use client';
// app/dashboard/settings/page.jsx — v20.8. The account's settings in one clear place:
// profile (name, mobile, e-mail), language, e-mail reminders, your data (download, deletion request), sign out.
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import AccountTabs from '@/components/AccountTabs';
import { createClient } from '@/lib/supabase-browser';
import { useUiLang, setSavedUiLang } from '@/lib/i18n';
import { loginUrlHere } from '@/lib/nav';
import { cleanName, cleanMobile } from '@/lib/account';
import { BRAND } from '@/lib/brand';

export const dynamic = 'force-dynamic';

const C = { primary: 'var(--color-text-primary)', secondary: 'var(--color-text-secondary)', tertiary: 'var(--color-text-tertiary)', card: 'var(--color-background-primary)', line: 'var(--color-border-tertiary)' };
const card = { background: C.card, border: `0.5px solid ${C.line}`, borderRadius: '14px', padding: '16px 18px', marginBottom: '14px' };
const h2 = { fontSize: '16px', fontWeight: 600, margin: '0 0 4px', color: C.primary };
const help = { margin: '0 0 12px', fontSize: '13px', lineHeight: 1.7, color: C.secondary };
const lab = { display: 'block', fontSize: '13px', color: C.secondary, marginBottom: '4px' };
const input = { width: '100%', boxSizing: 'border-box', padding: '10px 12px', fontSize: '16px', borderRadius: '10px', border: `0.5px solid ${C.line}`, background: 'var(--color-background-primary)', color: C.primary };

export default function Settings() {
  const supabase = createClient();
  const router = useRouter();
  const lang = useUiLang();
  const en = lang === 'en';
  const [state, setState] = useState('loading');       // loading | ready | failed
  const [uid, setUid] = useState(null);
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState({ full_name: '', mobile: '' });
  const [form, setForm] = useState({ full_name: '', mobile: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);           // { ok: bool, text: {hi,en} }
  const [saving, setSaving] = useState(false);
  const [sure, setSure] = useState(false);
  const [remind, setRemind] = useState(true);
  const [remindBusy, setRemindBusy] = useState(false);

  const load = useCallback(async () => {
    setState('loading');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push(loginUrlHere()); return; }
      setUid(session.user.id); setEmail(session.user.email || '');
      const { data, error } = await supabase.from('user_profiles').select('full_name, mobile, email_remedy_reminders').eq('id', session.user.id).maybeSingle();
      if (error) throw error;
      const v = { full_name: data?.full_name || '', mobile: data?.mobile || '' };
      setSaved(v); setForm(v);
      setRemind(data?.email_remedy_reminders !== false);
      setState('ready');
    } catch { setState('failed'); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { load(); }, [load]);

  const dirty = form.full_name !== saved.full_name || form.mobile !== saved.mobile;

  async function save(e) {
    e.preventDefault();
    const n = cleanName(form.full_name), m = cleanMobile(form.mobile);
    const errs = {}; if (n.error) errs.full_name = n.error; if (m.error) errs.mobile = m.error;
    setErrors(errs); setStatus(null);
    if (Object.keys(errs).length) return;
    setSaving(true);
    const { error } = await supabase.from('user_profiles').upsert({ id: uid, full_name: n.value, mobile: m.value });
    setSaving(false);
    if (error) { setStatus({ ok: false, text: { hi: 'सेव नहीं हो पाया। फिर से कोशिश करें।', en: 'Could not save. Please try again.' } }); return; }
    const v = { full_name: n.value, mobile: m.value };
    setSaved(v); setForm(v);
    setStatus({ ok: true, text: { hi: 'प्रोफ़ाइल सेव हो गई।', en: 'Profile saved.' } });
  }

  async function toggleRemind(next) {
    setRemind(next); setRemindBusy(true);
    const { error } = await supabase.from('user_profiles').update({ email_remedy_reminders: next }).eq('id', uid);
    setRemindBusy(false);
    if (error) { setRemind(!next); setStatus({ ok: false, text: { hi: 'बदलाव सेव नहीं हो पाया।', en: 'Could not save the change.' } }); }
  }

  async function signOut() { await supabase.auth.signOut(); router.push('/login'); }

  async function closeAccount() {
    if (!sure) return setSure(true);
    const res = await fetch('/api/account/delete', { method: 'POST' });
    if (!res.ok) return setStatus({ ok: false, text: { hi: 'अकाउंट बंद नहीं हो पाया। फिर कोशिश करें।', en: 'Could not close the account. Please try again.' } });
    await supabase.auth.signOut(); router.push('/');
  }

  return (
    <div className="lf-page" style={{ maxWidth: '680px', margin: '0 auto', padding: '1.25rem 1rem 3rem' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: C.primary, margin: '0 0 12px' }}><Bi hi="सेटिंग्स" en="Settings" /></h1>
      <AccountTabs />

      {state === 'loading' && <div className="lf-skeleton" style={{ height: '180px' }} />}
      {state === 'failed' && (
        <div style={{ ...card, borderColor: 'var(--color-text-danger)' }} role="alert">
          <p style={{ margin: '0 0 10px', fontSize: '14px', color: C.primary }}><Bi hi="आपकी जानकारी अभी लोड नहीं हो पाई।" en="Your details could not be loaded right now." /></p>
          <button type="button" onClick={load} className="pub-btn pub-btn-gold" style={{ minHeight: '42px', cursor: 'pointer' }}><Bi hi="फिर से कोशिश करें" en="Try again" /></button>
        </div>
      )}

      {state === 'ready' && (
        <>
          <p aria-live="polite" role="status" style={{ minHeight: status ? undefined : 0, margin: status ? '0 0 12px' : 0, padding: status ? '10px 14px' : 0, borderRadius: '10px', fontSize: '14px', color: status?.ok ? 'var(--color-text-success)' : 'var(--color-text-danger)', background: status ? (status.ok ? 'rgba(15,122,64,.08)' : 'rgba(180,30,30,.08)') : 'transparent' }}>
            {status && (en ? status.text.en : status.text.hi)}
          </p>

          <form onSubmit={save} style={card} noValidate>
            <h2 style={h2}><Bi hi="प्रोफ़ाइल" en="Profile" /></h2>
            <p style={help}><Bi hi="यह जानकारी केवल आपके अकाउंट के लिए है। नाम और मोबाइल देना ज़रूरी नहीं है।" en="This is only for your account. Name and mobile are optional." /></p>

            <label style={lab} htmlFor="acc-name"><Bi hi="पूरा नाम" en="Full name" /></label>
            <input id="acc-name" value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} maxLength={60} autoComplete="name" style={{ ...input, borderColor: errors.full_name ? 'var(--color-text-danger)' : C.line }} aria-invalid={!!errors.full_name} aria-describedby={errors.full_name ? 'acc-name-err' : undefined} />
            {errors.full_name && <p id="acc-name-err" style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--color-text-danger)' }}>{en ? errors.full_name.en : errors.full_name.hi}</p>}

            <label style={{ ...lab, marginTop: '14px' }} htmlFor="acc-mobile"><Bi hi="मोबाइल नंबर" en="Mobile number" /></label>
            <input id="acc-mobile" value={form.mobile} onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))} maxLength={16} inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" style={{ ...input, borderColor: errors.mobile ? 'var(--color-text-danger)' : C.line }} aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? 'acc-mobile-err' : undefined} />
            {errors.mobile && <p id="acc-mobile-err" style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--color-text-danger)' }}>{en ? errors.mobile.en : errors.mobile.hi}</p>}

            <label style={{ ...lab, marginTop: '14px' }} htmlFor="acc-email"><Bi hi="ईमेल (लॉगिन)" en="E-mail (your login)" /></label>
            <input id="acc-email" value={email} readOnly disabled style={{ ...input, background: 'var(--color-background-secondary)', color: C.secondary }} />
            <p style={{ margin: '4px 0 14px', fontSize: '12.5px', color: C.tertiary }}><Bi hi="लॉगिन ईमेल यहाँ से नहीं बदलता। बदलवाने के लिए हमें लिखें।" en="Your login e-mail cannot be changed here. Write to us to change it." /> <a href={`mailto:${BRAND.contactEmail}`} style={{ color: 'var(--color-text-info)' }}>{BRAND.contactEmail}</a></p>

            <button type="submit" disabled={!dirty || saving} className="pub-btn pub-btn-gold" style={{ minHeight: '44px', cursor: !dirty || saving ? 'default' : 'pointer', opacity: !dirty || saving ? 0.6 : 1 }}>
              {saving ? <Bi hi="सेव हो रहा है…" en="Saving…" /> : <Bi hi="सेव करें" en="Save" />}
            </button>
            {dirty && !saving && <span style={{ marginLeft: '10px', fontSize: '12.5px', color: C.tertiary }}><Bi hi="बदलाव सेव नहीं हुए हैं" en="Unsaved changes" /></span>}
          </form>

          <section style={card}>
            <h2 style={h2}><Bi hi="भाषा" en="Language" /></h2>
            <p style={help}><Bi hi="पूरी साइट इसी भाषा में दिखेगी। यह चुनाव इसी ब्राउज़र में याद रहता है।" en="The whole site follows this. Your choice is remembered in this browser." /></p>
            <div role="group" aria-label="Language" style={{ display: 'flex', gap: '8px' }}>
              {[['hi', 'हिंदी'], ['en', 'English']].map(([k, label]) => (
                <button key={k} type="button" onClick={() => setSavedUiLang(k)} aria-pressed={lang === k}
                  style={{ padding: '9px 18px', borderRadius: '999px', cursor: 'pointer', fontSize: '14px', border: `1px solid ${lang === k ? '#9a5800' : C.line}`, background: lang === k ? 'rgba(154,88,0,.1)' : 'transparent', color: C.primary, fontWeight: lang === k ? 700 : 500 }}>{label}</button>
              ))}
            </div>
          </section>

          <section style={card}>
            <h2 style={h2}><Bi hi="ईमेल रिमाइंडर" en="E-mail reminders" /></h2>
            <p style={help}><Bi hi="‘मेरे उपाय’ में जो उपाय आप शुरू करते हैं, उनके समय पर ईमेल से याद दिलाया जाए।" en="Get an e-mail at the right time for the remedies you start in ‘My remedies’." /></p>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: C.primary, cursor: 'pointer' }}>
              <input type="checkbox" checked={remind} disabled={remindBusy} onChange={e => toggleRemind(e.target.checked)} style={{ width: '20px', height: '20px' }} />
              <Bi hi="उपाय के रिमाइंडर ईमेल पर भेजें" en="Send remedy reminders by e-mail" />
            </label>
          </section>

          <section style={card}>
            <h2 style={h2}><Bi hi="आपका डेटा" en="Your data" /></h2>
            <p style={help}><Bi hi="आपकी कुंडलियाँ, बातचीत, उपाय और सवाल केवल आपके अकाउंट से जुड़े हैं। आप इन्हें कभी भी डाउनलोड कर सकते हैं।" en="Your kundlis, chats, remedies and questions belong to your account alone. You can download them at any time." /></p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="/api/account/export" className="pub-btn" style={{ minHeight: '44px', border: `1px solid var(--color-border-secondary)`, color: C.primary }}><Bi hi="मेरा डेटा डाउनलोड करें (JSON)" en="Download my data (JSON)" /></a>
              <Link href="/privacy" style={{ fontSize: '13.5px', color: 'var(--color-text-info)' }}><Bi hi="प्राइवेसी पॉलिसी" en="Privacy policy" /></Link>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: `0.5px solid ${C.line}` }}>
              <h3 style={{ fontSize: '14px', margin: '0 0 4px', color: C.primary }}><Bi hi="अकाउंट हटाना" en="Delete my account" /></h3>
              <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: 1.7, color: C.secondary }}><Bi hi="अकाउंट बंद होते ही आप इससे लॉगिन नहीं कर पाएँगे। आपका डेटा हमारे पास सुरक्षित रखा जाता है।" en="Once closed, you can no longer sign in to this account. Your data stays stored with us." /></p>
              <button type="button" onClick={closeAccount} style={{ fontSize: '14px', color: 'var(--color-text-danger)', background: 'none', border: '1px solid currentColor', borderRadius: '10px', padding: '10px 16px', cursor: 'pointer' }}>{sure ? <Bi hi="पक्का? दोबारा दबाएँ" en="Sure? Press again" /> : <Bi hi="मेरा अकाउंट हटाएँ" en="Delete my account" />}</button>
            </div>
          </section>

          <section style={card}>
            <h2 style={h2}><Bi hi="सुरक्षा" en="Security" /></h2>
            <p style={help}><Bi hi="आपका लॉगिन Google या ईमेल कोड से है, इसलिए कोई पासवर्ड संभालना नहीं पड़ता। दूसरों के कंप्यूटर पर काम के बाद साइन आउट कर लें।" en="You sign in with Google or an e-mail code, so there is no password to look after. On a shared computer, sign out when you are done." /></p>
            <button type="button" onClick={signOut} style={{ padding: '10px 18px', fontSize: '14px', cursor: 'pointer', color: C.primary, background: 'none', border: `1px solid var(--color-border-secondary)`, borderRadius: '10px' }}><Bi hi="साइन आउट" en="Sign out" /></button>
          </section>
        </>
      )}
    </div>
  );
}
