// components/SiteFooter.jsx — footer for the public shell: lockup, four link columns (Astrology / Panchang / Bhakti / AstroBharat), support e-mail, disclaimer.
// Server component. Labels come from lib/nav.js, so a link is named in one place only.
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import BrandMark from '@/components/BrandMark';
import { BRAND } from '@/lib/brand';
import { DISCLAIMER } from '@/lib/public-content';
import { FOOTER, itemByHref } from '@/lib/nav';

export default function SiteFooter() {
  return (
    <footer className="sf">
      <div className="sf-in">
        <div className="sf-top">
          <div className="sf-brand">
            <BrandMark variant="compact" tone="dark" className="sf-compact" />
            <p className="sf-tag"><Bi hi="अपने AI ज्योतिषी से बात करें" en="Chat with your AI Jyotishi" /></p>
            <p className="sf-mail">
              <Bi hi="सहायता:" en="Support:" /> <a href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a>
            </p>
          </div>
          <nav className="sf-cols" aria-label="Footer">
            {FOOTER.map(col => (
              <div key={col.en} className="sf-col">
                <h2><Bi hi={col.hi} en={col.en} /></h2>
                <ul>
                  {col.hrefs.map(h => { const it = itemByHref(h); return it ? <li key={h}><Link href={h}><Bi hi={it.hi} en={it.en} /></Link></li> : null; })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="sf-disc"><Bi hi={DISCLAIMER.hi} en={DISCLAIMER.en} /></p>
        <p className="sf-copy">© {new Date().getFullYear()} {BRAND.name}</p>
      </div>
    </footer>
  );
}
