// app/hanuman-prashnavali/all-guidance/page.jsx — all 49 answers, by topic, with search.
import PublicShell from '@/components/PublicShell';
import Caution from '@/app/hanuman-prashnavali/Caution';
import { socialMeta } from '@/lib/share-meta';
import AllGuidance from './AllGuidance';

const title = 'हनुमान प्रश्नावली के सभी 49 उत्तर | All 49 Hanuman Prashnavali answers';
const description = 'हनुमान प्रश्नावली के सभी 49 उत्तर विषय के अनुसार — कार्य, धन, परिवार, विरोध और आध्यात्मिक मार्गदर्शन। All 49 Hanuman Prashnavali answers by topic, in Hindi and English.';

export const metadata = {
  title, description,
  alternates: { canonical: '/hanuman-prashnavali/all-guidance' },
  ...socialMeta({ title, description, path: '/hanuman-prashnavali/all-guidance' }),
};

export default function AllGuidancePage() {
  return <PublicShell flush>
      <AllGuidance />
      <Caution />
    </PublicShell>;
}
