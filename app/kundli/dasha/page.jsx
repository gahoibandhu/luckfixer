// app/kundli/dasha/page.jsx — needs sign-in (the component sends a signed-out visitor to /login?next=/kundli/dasha).
import KundliTimeline from '@/components/KundliTimeline';

export const metadata = { title: 'विंशोत्तरी दशा | Vimshottari Dasha', robots: { index: false } };

export default function Page() { return <KundliTimeline mode="dasha" />; }
