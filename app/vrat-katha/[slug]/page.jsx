// app/vrat-katha/[slug]/page.jsx — one katha from the owner's Vrat Katha Sangrah (v20.8).
import ArticleLd from '@/components/ArticleLd';
import { notFound } from 'next/navigation';
import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import KathaReader from '@/components/KathaReader';
import ShareBar from '@/components/ShareBar';
import { KATHAS, kathaBySlug, kathaHref, parasOf, RELATED } from '@/lib/vrat-kathas';
import { itemByHref } from '@/lib/nav';
import { trail } from '@/lib/crumbs';
import { socialMeta } from '@/lib/share-meta';

export const dynamicParams = false;
export function generateStaticParams() { return KATHAS.map(k => ({ slug: k.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params; const k = kathaBySlug(slug); if (!k) return {};
  const intro = parasOf(k.sections.find(s => s.h === 'परिचय')?.text || k.sections[0]?.text)[0] || '';
  const title = `${k.title_hi} — पूजा विधि और पूरी कथा | ${k.title_en}`;
  const description = `${k.title_hi}: ${intro.replace(/\s+/g, ' ')}`.slice(0, 200);
  return { title, description, alternates: { canonical: kathaHref(k) }, ...socialMeta({ title: `${k.title_hi} — ${k.title_en}`, description, path: kathaHref(k) }) };
}

export default async function KathaPage({ params }) {
  const { slug } = await params; const k = kathaBySlug(slug); if (!k) notFound();
  const i = KATHAS.findIndex(x => x.slug === k.slug), prev = KATHAS[(i + KATHAS.length - 1) % KATHAS.length], next = KATHAS[(i + 1) % KATHAS.length];
  const related = RELATED[k.slug] ? itemByHref(RELATED[k.slug]) : null;
  const facts = Object.entries(k.facts);
  const shareText = parasOf(k.sections[0]?.text)[0] || '';
  return (
    <PublicShell>
      <ArticleLd title={`${k.title_hi} — ${k.title_en}`} path={kathaHref(k)} />
      <PageHero crumbs={trail('/vrat-katha', { hi: k.title_hi, en: k.title_en })} glyph="📖" title={<Bi hi={k.title_hi} en={k.title_en} />} sub={k.group_hi} />
      {facts.length > 0 && (
        <div style={{ ...card, marginBottom: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px 22px', fontSize: '14px', lineHeight: 1.7 }}>
          {facts.map(([key, val]) => <span key={key}><span style={{ color: 'var(--color-text-tertiary)' }}>{key}: </span><b style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>{val}</b></span>)}
        </div>
      )}
      <KathaReader sections={k.sections} />
      <div style={{ margin: '4px 0 14px' }}><ShareBar title={k.title_hi} path={kathaHref(k)} text={shareText} /></div>
      {related && <p style={{ fontSize: '14px', margin: '0 0 12px' }}><Link href={related.href} style={{ color: 'var(--color-text-info)' }}><Bi hi={`→ ${related.hi}: तिथियाँ और कैलेंडर`} en={`→ ${related.en}: dates and calendar`} /></Link></p>}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '14px', margin: '8px 0 12px', flexWrap: 'wrap' }}>
        <Link href={kathaHref(prev)} style={{ color: 'var(--color-text-info)' }}>← {prev.title_hi}</Link>
        <Link href="/vrat-katha" style={{ color: 'var(--color-text-info)' }}><Bi hi="सभी कथाएँ" en="All kathas" /></Link>
        <Link href={kathaHref(next)} style={{ color: 'var(--color-text-info)' }}>{next.title_hi} →</Link>
      </div>
      <p style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', lineHeight: 1.7 }}><Bi hi="व्रत और पूजा परिवार तथा क्षेत्र की परंपरा के अनुसार थोड़ी भिन्न हो सकती है; अपनी परंपरा के अनुसार करें।" en="Vrat and puja can differ a little by family and region; follow your own tradition." /></p>
    </PublicShell>
  );
}
