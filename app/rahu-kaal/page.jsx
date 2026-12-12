import TimingView from '@/components/TimingView';
import { socialMeta } from '@/lib/share-meta';

const title = 'राहुकाल आज — Rahu Kaal Today';
const description = 'आज का राहुकाल अपने शहर के लिए: राहुकाल, यमगण्ड और गुलिक काल, और अगले 7 दिनों का राहुकाल। Rahu Kaal today for your city, with Yamaganda, Gulika Kaal and the next 7 days.';

export const metadata = { title, description, alternates: { canonical: '/rahu-kaal' }, ...socialMeta({ title, description, path: '/rahu-kaal' }) };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return <TimingView kind="rahu" citySlug={typeof sp?.city === 'string' ? sp.city : undefined} />;
}
