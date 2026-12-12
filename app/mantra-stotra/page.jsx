import MantraStotraView, { msMetadata } from '@/components/MantraStotraView';
// /mantra-stotra — hub
export const generateMetadata = () => msMetadata('/mantra-stotra');
export default function Page() { return <MantraStotraView full="/mantra-stotra" />; }
