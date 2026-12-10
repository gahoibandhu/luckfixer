// app/hanuman-prashnavali/page.jsx — public, no login. v20.2.1: drawn inside the site shell (header, footer), canonical + share tags, bilingual search words.
import PublicShell from '@/components/PublicShell';
import Caution from '@/app/hanuman-prashnavali/Caution';
import { socialMeta } from '@/lib/share-meta';
import HanumanPrashnavali from './HanumanPrashnavali';

const title = 'हनुमान प्रश्नावली — श्री हनुमान जी से मार्गदर्शन | Hanuman Prashnavali: Guidance from Hanuman Ji';
const description = 'हनुमान प्रश्नावली: मन में प्रश्न रखकर हनुमान जी का स्मरण करें और 49 अंकों के त्रिकोण में से एक अंक चुनें — हिंदी और English में उत्तर, बिना लॉगिन। Ask Hanuman Prashnavali online: hold a question in mind, pick a number from 1 to 49 and read the guidance, free and without login.';

export const metadata = {
  title, description,
  keywords: ['हनुमान प्रश्नावली', 'हनुमान प्रश्नावली चक्र', 'हनुमान जी से मार्गदर्शन', 'Hanuman Prashnavali', 'Hanuman Prashnawali', 'Hanuman Ji guidance', 'Hanuman Trikon Prashnavali', 'Hanuman Chalisa prashna'],
  alternates: { canonical: '/hanuman-prashnavali' },
  ...socialMeta({ title, description, path: '/hanuman-prashnavali' }),
};

export default function HanumanPrashnavaliPage() {
  return <PublicShell flush>
      <HanumanPrashnavali />
      <Caution />
    </PublicShell>;
}
