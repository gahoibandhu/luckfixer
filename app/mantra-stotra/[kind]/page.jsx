import MantraStotraView, { msMetadata } from '@/components/MantraStotraView';
import { msNodePaths } from '@/lib/devotional';
// /mantra-stotra/<kind>   (mantra | stotra-ashtakam)
export const dynamicParams = false;
export function generateStaticParams() { return msNodePaths().filter(p => p.split('/').length === 3).map(p => ({ kind: p.split('/')[2] })); }
export async function generateMetadata({ params }) { const { kind } = await params; return msMetadata(`/mantra-stotra/${kind}`); }
export default async function Page({ params }) { const { kind } = await params; return <MantraStotraView full={`/mantra-stotra/${kind}`} />; }
