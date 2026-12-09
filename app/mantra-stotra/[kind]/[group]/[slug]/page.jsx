import MantraStotraView, { msMetadata } from '@/components/MantraStotraView';
import { msItems, urlOf } from '@/lib/devotional';
// /mantra-stotra/<kind>/<group>/<slug>   (one mantra / stotra / ashtakam)
export const dynamicParams = false;
export function generateStaticParams() { return msItems().map(i => { const s = urlOf(i).split('/'); return { kind: s[2], group: s[3], slug: s[4] }; }); }
export async function generateMetadata({ params }) { const { kind, group, slug } = await params; return msMetadata(`/mantra-stotra/${kind}/${group}/${slug}`); }
export default async function Page({ params }) { const { kind, group, slug } = await params; return <MantraStotraView full={`/mantra-stotra/${kind}/${group}/${slug}`} />; }
