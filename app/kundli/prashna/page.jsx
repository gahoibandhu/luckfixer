// app/kundli/prashna/page.jsx — Prashna Kundli: ask a question (needs sign-in; the component sends a signed-out visitor to /login?next=/kundli/prashna).
import PrashnaAsk from '@/components/PrashnaAsk';

export const metadata = { title: 'प्रश्न कुंडली | Prashna Kundli', robots: { index: false } };

export default function Page() { return <PrashnaAsk />; }
