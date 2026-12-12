import { notFound, permanentRedirect } from 'next/navigation';
import AartiItemView from '@/components/AartiItemView';
import { AARTIS, aartiBySlug, aartiHref } from '@/lib/aarti';
import { socialMeta } from '@/lib/share-meta';

export function generateStaticParams() { return AARTIS.map(a => ({ slug: a.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params; const a = aartiBySlug(slug); if (!a) return {};
  const title = `${a.hi} — पूरा पाठ | ${a.en} Lyrics`;
  const description = `${a.hi} का पूरा पाठ बड़े अक्षरों में। ${[a.deity.hi, a.days.hi].filter(Boolean).join(' — ')}. Full text of the ${a.en} in Hindi.`;
  return { title, description, alternates: { canonical: aartiHref(a) }, ...socialMeta({ title: `${a.hi} — ${a.en}`, description, path: aartiHref(a) }) };
}

export default async function AartiPage({ params }) {
  const { slug } = await params; const a = aartiBySlug(slug); if (!a) notFound();
  // v20.3: chalisas moved to /chalisa/<slug>; an old /aarti/<chalisa> link (shared on WhatsApp, bookmarked) arrives there with a 308
  if (a.kind === 'chalisa') permanentRedirect(aartiHref(a));
  return <AartiItemView a={a} />;
}
