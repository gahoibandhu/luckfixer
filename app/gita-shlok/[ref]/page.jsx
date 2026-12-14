// app/gita-shlok/[ref]/page.jsx — one Gita verse with its meaning (v20.5). ref = chapter-verse, e.g. /gita-shlok/2-47.
import { notFound } from 'next/navigation';
import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import { GITA, gitaHref } from '@/lib/gita';
import { trail } from '@/lib/crumbs';
import { socialMeta } from '@/lib/share-meta';

export const dynamicParams = false;
export function generateStaticParams() { return GITA.map(v => ({ ref: v.ref.replace('.', '-') })); }
const find = (ref) => GITA.findIndex(v => v.ref.replace('.', '-') === ref);

export async function generateMetadata({ params }) {
  const { ref } = await params; const i = find(ref); if (i < 0) return {};
  const v = GITA[i];
  const title = `भगवद्गीता ${v.ref} — अर्थ सहित | Bhagavad Gita ${v.ref} with meaning`;
  const description = `${v.sa.split('\n')[0]} — ${v.hi} ${v.en}`.slice(0, 300);
  return { title, description, alternates: { canonical: gitaHref(v) }, ...socialMeta({ title: `भगवद्गीता ${v.ref} — Bhagavad Gita ${v.ref}`, description, path: gitaHref(v) }) };
}

export default async function GitaVerse({ params }) {
  const { ref } = await params; const i = find(ref); if (i < 0) notFound();
  const v = GITA[i], prev = GITA[(i + GITA.length - 1) % GITA.length], next = GITA[(i + 1) % GITA.length];
  return (
    <PublicShell>
      <PageHero crumbs={trail('/gita-shlok', { hi: `श्लोक ${v.ref}`, en: `Verse ${v.ref}` })} glyph="☸" title={<Bi hi={`भगवद्गीता ${v.ref}`} en={`Bhagavad Gita ${v.ref}`} />} sub={<Bi hi="श्लोक और सरल अर्थ" en="The verse and a simple meaning" />} />
      <section style={{ ...card, marginBottom: '12px' }}>
        <p style={{ margin: 0, fontSize: '19px', lineHeight: 2, whiteSpace: 'pre-line', color: 'var(--color-text-primary)', textAlign: 'center' }}>{v.sa}</p>
      </section>
      <section style={{ ...card, marginBottom: '12px' }}>
        <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: 'var(--color-text-primary)' }}><Bi hi="सरल अर्थ" en="Simple meaning" /></h2>
        <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}><Bi hi={v.hi} en={v.en} /></p>
      </section>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '14px', margin: '8px 0 12px' }}>
        <Link href={gitaHref(prev)} style={{ color: 'var(--color-text-info)' }}><Bi hi={`← ${prev.ref}`} en={`← ${prev.ref}`} /></Link>
        <Link href="/gita-shlok" style={{ color: 'var(--color-text-info)' }}><Bi hi="आज का श्लोक" en="Verse of the day" /></Link>
        <Link href={gitaHref(next)} style={{ color: 'var(--color-text-info)' }}><Bi hi={`${next.ref} →`} en={`${next.ref} →`} /></Link>
      </div>
      <p style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', lineHeight: 1.7 }}><Bi hi="संस्कृत पाठ भगवद्गीता का मूल पाठ है। अर्थ इस साइट के लिए सरल शब्दों में लिखे गए भाव हैं, किसी प्रकाशित टीका का अनुवाद नहीं।" en="The Sanskrit is the original text of the Gita. The meanings are plain-word reflections written for this site, not a translation of any published commentary." /></p>
    </PublicShell>
  );
}
