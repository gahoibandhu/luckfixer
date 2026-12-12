import TimingView from '@/components/TimingView';
import { socialMeta } from '@/lib/share-meta';

const title = 'आज का शुभ मुहूर्त — Shubh Muhurat Today';
const description = 'आज का अभिजित मुहूर्त और शुभ समय, राहुकाल को छोड़कर, अपने शहर के लिए। Today’s Abhijit Muhurta and good times outside Rahu Kaal for your city.';

export const metadata = { title, description, alternates: { canonical: '/muhurat' }, ...socialMeta({ title, description, path: '/muhurat' }) };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return <TimingView kind="muhurat" citySlug={typeof sp?.city === 'string' ? sp.city : undefined} />;
}
