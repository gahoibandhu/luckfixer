import PrashnaSaved from '@/components/PrashnaSaved';

export const metadata = { title: 'प्रश्न कुंडली | Prashna Kundli', robots: { index: false } };

export default async function Page({ params }) { const { id } = await params; return <PrashnaSaved mode="one" id={id} />; }
