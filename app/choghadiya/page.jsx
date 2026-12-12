import TimingView from '@/components/TimingView';
import { socialMeta } from '@/lib/share-meta';

const title = 'आज का चौघड़िया — Choghadiya Today';
const description = 'आज के दिन का चौघड़िया अपने शहर के लिए — शुभ, अमृत, लाभ, चल, रोग, काल, उद्वेग, समय के साथ। Today’s day choghadiya for your city with timings.';

export const metadata = { title, description, alternates: { canonical: '/choghadiya' }, ...socialMeta({ title, description, path: '/choghadiya' }) };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return <TimingView kind="cho" citySlug={typeof sp?.city === 'string' ? sp.city : undefined} />;
}
