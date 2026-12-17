import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import Link from '@/components/PLink';
import ArticleLd from '@/components/ArticleLd';
import { socialMeta } from '@/lib/share-meta';
import Track from '@/components/Track';
import { RASHIS, CHANDRA_GOCHAR } from '@/lib/public-content';
import { DOMAINS, DOMAIN_TEXT } from '@/lib/rashifal-content';
import { civilMoonSegments } from '@/lib/panchang-engine';
import { buildGocharPhalTimeline } from '@/lib/gochar-phal';
import { todayIST } from '@/lib/rashifal';
import { trail } from '@/lib/crumbs';

export const revalidate = 3600;
const P = { saptahik: { hi: 'साप्ताहिक', en: 'Weekly', ev: 'rashifal_week' }, masik: { hi: 'मासिक', en: 'Monthly', ev: 'rashifal_month' } };

export async function generateMetadata({ params }) {
  const { sign, period } = await params; const r = RASHIS.find(x => x.slug === sign), p = P[period]; if (!r || !p) return {};
  const days = range(period), m = new Date(days[0] + 'T00:00:00Z').toLocaleDateString('hi-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const title = `${r.hi} ${p.hi} राशिफल, ${m} | ${r.en} ${p.en} Horoscope`;
  const description = `${r.hi} राशि का ${p.hi} राशिफल: चंद्र और बड़े ग्रहों के गोचर से करियर, धन, रिश्ते और सेहत के सुझाव। ${p.en} Vedic rashifal for ${r.en} moon sign.`;
  const path = `/rashifal/${sign}/${period}`;
  return { title, description, alternates: { canonical: path }, ...socialMeta({ title, description, path }) };
}

function range(period) {
  const t = new Date(todayIST().iso + 'T00:00:00Z');
  const start = new Date(t);
  if (period === 'masik') start.setUTCDate(1); else start.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7));
  const n = period === 'masik' ? new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate() : 7;
  return Array.from({ length: n }, (_, i) => new Date(start.getTime() + i * 864e5).toISOString().slice(0, 10));
}

export default async function PeriodRashifal({ params }) {
  const { sign, period } = await params; const r = RASHIS.find(x => x.slug === sign), p = P[period]; if (!r || !p) notFound();
  const days = range(period), spans = [];
  for (const iso of days) for (const s of civilMoonSegments(...iso.split('-').map(Number)) || []) {
    const last = spans[spans.length - 1];
    if (last && last.idx === s.idx) last.to = iso; else spans.push({ idx: s.idx, from: iso, to: iso });
  }
  const first = days[0], end = days[days.length - 1];
  const slow = buildGocharPhalTimeline(r.en, 'lahiri').filter(s => s.end >= first && s.start <= end);
  const d = (iso, l) => new Date(iso + 'T00:00:00Z').toLocaleDateString(l, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const dates = (a, b) => <Bi hi={a === b ? d(a, 'hi-IN') : `${d(a, 'hi-IN')} – ${d(b, 'hi-IN')}`} en={a === b ? d(a, 'en-IN') : `${d(a, 'en-IN')} – ${d(b, 'en-IN')}`} />;
  return (
    <PublicShell>
      <Track name={p.ev} />
      <ArticleLd title={`${r.hi} ${p.hi} राशिफल | ${r.en} ${p.en} Horoscope`} path={`/rashifal/${r.slug}/${period}`} date={first} />
      <PageHero crumbs={trail('/rashifal', { hi: `${r.hi} राशिफल`, en: `${r.en} horoscope`, href: `/rashifal/${r.slug}` }, { hi: p.hi, en: p.en })} glyph={r.sym}
        title={<Bi hi={`${r.hi} ${p.hi} राशिफल`} en={`${r.en} ${p.en} Horoscope`} />} sub={dates(first, end)} />
      {slow.length > 0 && <section style={{ ...card, marginBottom: 12 }}>
        <h2 style={{ fontSize: 17, margin: '0 0 8px' }}><Bi hi="बड़े ग्रहों का असर" en="Major transits" /></h2>
        {slow.map((s, i) => <p key={i} style={{ fontSize: 14, lineHeight: 1.8 }}><b>{s.planetHi} · {s.house}वें भाव</b> — {s.text}</p>)}
      </section>}
      {spans.map((s, i) => {
        const house = ((s.idx - r.idx + 12) % 12) + 1, g = CHANDRA_GOCHAR[house];
        return (<section key={i} style={{ ...card, marginBottom: 12 }}>
          <h2 style={{ fontSize: 16, margin: '0 0 6px' }}>{dates(s.from, s.to)} · <Bi hi={g.head.hi} en={g.head.en} /></h2>
          <p style={{ fontSize: 14, lineHeight: 1.8 }}><Bi hi={g.body.hi} en={g.body.en} /></p>
          {period === 'saptahik' && DOMAINS.map(x => <p key={x.key} style={{ fontSize: 14, margin: '4px 0' }}><b><Bi hi={x.t.hi} en={x.t.en} />:</b> <Bi hi={DOMAIN_TEXT[house][x.key].hi} en={DOMAIN_TEXT[house][x.key].en} /></p>)}
        </section>);
      })}
      <nav aria-label="अन्य राशिफल" style={{ ...card, fontSize: 14, lineHeight: 2.2 }}>
        <Link href={`/rashifal/${r.slug}`} style={{ marginRight: 14 }}><Bi hi={`${r.hi} — आज का राशिफल`} en={`${r.en} today`} /></Link>
        {RASHIS.filter(x => x.slug !== r.slug).map(x => <Link key={x.slug} href={`/rashifal/${x.slug}/${period}`} style={{ marginRight: 14 }}><Bi hi={x.hi} en={x.en} /></Link>)}
      </nav>
    </PublicShell>
  );
}
