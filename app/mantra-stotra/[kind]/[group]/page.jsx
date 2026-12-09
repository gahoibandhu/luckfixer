import MantraStotraView, { msMetadata } from '@/components/MantraStotraView';
import { msNodePaths } from '@/lib/devotional';
// /mantra-stotra/<kind>/<group>
export const dynamicParams = false;
export function generateStaticParams() { return msNodePaths().filter(p => p.split('/').length === 4).map(p => { const s = p.split('/'); return { kind: s[2], group: s[3] }; }); }
export async function generateMetadata({ params }) { const { kind, group } = await params; return msMetadata(`/mantra-stotra/${kind}/${group}`); }
export default async function Page({ params }) { const { kind, group } = await params; return <MantraStotraView full={`/mantra-stotra/${kind}/${group}`} />; }
