// app/kundli/create/page.jsx — build a new kundli (the wizard that used to open inside /kundli?addKundli=1).
import KundliManager from '@/components/KundliManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'कुंडली बनाएँ | Create your Kundli', robots: { index: false } };

export default function CreateKundli() { return <KundliManager mode="create" />; }
