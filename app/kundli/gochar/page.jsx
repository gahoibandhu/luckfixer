// app/kundli/gochar/page.jsx — needs sign-in (the component sends a signed-out visitor to /login?next=/kundli/gochar).
import KundliTimeline from '@/components/KundliTimeline';

export const metadata = { title: 'गोचर फल | Gochar (transits)', robots: { index: false } };

export default function Page() { return <KundliTimeline mode="gochar" />; }
