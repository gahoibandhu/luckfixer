// app/not-found.jsx — a page that does not exist (v20.4): say so kindly, and give the way on (search, the main places).
import Link from '@/components/PLink';
import PublicShell, { card } from '@/components/PublicShell';
import PageHero from '@/components/PageHero';
import Bi from '@/components/Bi';

export const metadata = { title: 'पेज नहीं मिला | Page not found', robots: { index: false } };

const WAYS = [['/panchang', 'आज का पंचांग', "Today's Panchang"], ['/rashifal', 'आज का राशिफल', "Today's Horoscope"], ['/chalisa/hanuman-chalisa', 'हनुमान चालीसा', 'Hanuman Chalisa'],
  ['/ekadashi', 'एकादशी', 'Ekadashi'], ['/kundli', 'जन्म कुंडली', 'Janam Kundli'], ['/tools', 'सभी मुफ़्त टूल', 'All free tools']];

export default function NotFound() {
  return (
    <PublicShell>
      <PageHero glyph="🧭" title={<Bi hi="यह पेज नहीं मिला" en="We could not find this page" />} sub={<Bi hi="पता बदल गया हो सकता है या गलत लिखा गया हो।" en="The address may have changed or been mistyped." />} />
      <p style={{ ...card, fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}>
        <Bi hi="ऊपर 🔍 से खोजें (हिंदी या Roman में), या यहाँ से आगे बढ़ें:" en="Use the 🔍 search above (Hindi or Roman letters), or go on from here:" />
      </p>
      <div className="pub-tools">
        {WAYS.map(([h, hi, en]) => <Link key={h} href={h} className="pub-tool"><span><b><Bi hi={hi} en={en} /></b></span></Link>)}
      </div>
      <p style={{ marginTop: '16px', fontSize: '14px' }}><Link href="/" style={{ color: 'var(--color-text-info)' }}><Bi hi="← होम पेज" en="← Home" /></Link></p>
    </PublicShell>
  );
}
