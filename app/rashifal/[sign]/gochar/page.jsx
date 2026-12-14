// app/rashifal/[sign]/gochar/page.jsx — v20.5. For each rashi (taken as the Moon sign): where Saturn, Jupiter and Mars stand from it over the last month and the next ~13 months,
// from the same gochar engine and the same (Hindi) texts the personal /kundli/gochar page uses. Slow planets only; this is NOT a full yearly horoscope and the page says so.
import { notFound } from 'next/navigation';
import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import { RASHIS } from '@/lib/public-content';
import { buildGocharPhalTimeline } from '@/lib/gochar-phal';
import { todayIST } from '@/lib/rashifal';
import { trail } from '@/lib/crumbs';
import { socialMeta } from '@/lib/share-meta';

export const revalidate = 86400;
export const dynamicParams = false;
export function generateStaticParams() { return RASHIS.map(r => ({ sign: r.slug })); }

export async function generateMetadata({ params }) {
  const { sign } = await params; const r = RASHIS.find(x => x.slug === sign); if (!r) return {};
  const title = `${r.hi} राशि गोचर — शनि, गुरु, मंगल | ${r.en} transit outlook`;
  const description = `${r.hi} राशि (चंद्र राशि) वालों के लिए शनि, गुरु और मंगल का गोचर: अभी किस भाव में हैं और आगे कब बदलेंगे। Where Saturn, Jupiter and Mars stand from ${r.en} and when they change.`;
  return { title, description, alternates: { canonical: `/rashifal/${r.slug}/gochar` }, ...socialMeta({ title, description, path: `/rashifal/${r.slug}/gochar` }) };
}

const PL_EN = { Saturn: 'Saturn', Jupiter: 'Jupiter', Mars: 'Mars' };
const d = (iso, lang) => new Date(iso + 'T00:00:00Z').toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const addDays = (iso, n) => { const x = new Date(iso + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

export default async function RashiGochar({ params }) {
  const { sign } = await params; const r = RASHIS.find(x => x.slug === sign); if (!r) notFound();
  const today = todayIST().iso;
  const from = addDays(today, -30), to = addDays(today, 400);
  const all = buildGocharPhalTimeline(r.en, 'lahiri').filter(s => s.end >= from && s.start <= to);
  const cur = all.filter(s => s.start <= today && s.end >= today);
  const next = all.filter(s => s.start > today);
  const Seg = ({ s, first }) => (
    <div style={{ padding: '10px 0', borderTop: first ? 'none' : '0.5px solid var(--color-border-tertiary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', fontSize: '14px' }}>
        <b style={{ color: 'var(--color-text-primary)' }}><Bi hi={`${s.planetHi} · ${s.house}वें भाव`} en={`${PL_EN[s.planet] || s.planet} · house ${s.house}`} /> <small style={{ color: 'var(--color-text-tertiary)', fontWeight: 400 }}>({s.sign})</small></b>
        <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}><Bi hi={`${d(s.start, 'hi')} → ${d(s.end, 'hi')}`} en={`${d(s.start, 'en')} → ${d(s.end, 'en')}`} /></span>
      </div>
      {s.text && <p style={{ margin: '4px 0 0', fontSize: '13.5px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>{s.text}</p>}
    </div>
  );
  return (
    <PublicShell>
      <PageHero crumbs={trail('/rashifal', { hi: `${r.hi} राशिफल`, en: `${r.en} horoscope`, href: `/rashifal/${r.slug}` }, { hi: 'गोचर', en: 'Gochar' })} glyph={r.sym}
        title={<Bi hi={`${r.hi} राशि — शनि, गुरु, मंगल का गोचर`} en={`${r.en}: Saturn, Jupiter and Mars transits`} />}
        sub={<Bi hi="आपकी चंद्र राशि से, पिछले 1 महीने से अगले 13 महीने तक" en="From your Moon sign: the last month to the next 13 months" />} />
      <section style={{ ...card, marginBottom: '12px', borderColor: '#b86a00' }}>
        <h2 style={{ fontSize: '15px', margin: '0 0 4px', color: 'var(--color-text-primary)' }}><Bi hi="अभी" en="Right now" /></h2>
        {cur.map((s, i) => <Seg key={i} s={s} first={i === 0} />)}
      </section>
      <section style={{ ...card, marginBottom: '12px' }}>
        <h2 style={{ fontSize: '15px', margin: '0 0 4px', color: 'var(--color-text-primary)' }}><Bi hi="आगे के बदलाव" en="What changes next" /></h2>
        {next.map((s, i) => <Seg key={i} s={s} first={i === 0} />)}
      </section>
      <p style={{ ...card, fontSize: '12.5px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <Bi hi="यह पूरा वार्षिक राशिफल नहीं है। इसमें केवल शनि, गुरु और मंगल का गोचर है, चंद्र राशि से गिना हुआ (लाहिड़ी अयनांश), और वर्णन परंपरागत व सामान्य है। फल का पाठ हिंदी में है। अपनी कुंडली के हिसाब से देखने के लिए नीचे का लिंक खोलें।"
            en="This is not a full yearly horoscope. It covers only the transits of Saturn, Jupiter and Mars, counted from the Moon sign (Lahiri ayanamsa); the descriptions are traditional and general, and the text is in Hindi. For your own chart, open the link below." />
      </p>
      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '14px' }}>
        <Link href={`/rashifal/${r.slug}`} style={{ color: 'var(--color-text-info)' }}><Bi hi={`← ${r.hi} का आज का राशिफल`} en={`← ${r.en} horoscope today`} /></Link>
        <Link href="/kundli/gochar" style={{ color: 'var(--color-text-info)' }}><Bi hi="मेरी कुंडली का गोचर →" en="Gochar of my own kundli →" /></Link>
      </div>
    </PublicShell>
  );
}
