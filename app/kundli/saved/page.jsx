// app/kundli/saved/page.jsx — "मेरी कुंडलियाँ": the saved kundlis (was /kundli). Needs sign-in; the component sends a signed-out visitor to /login?next=/kundli/saved.
import KundliManager from '@/components/KundliManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'मेरी कुंडलियाँ | My Kundlis', robots: { index: false } };

export default function SavedKundlis() { return <KundliManager mode="saved" />; }
