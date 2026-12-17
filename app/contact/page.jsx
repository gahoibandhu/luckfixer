import PublicShell from '@/components/PublicShell';
import PageHero from '@/components/PageHero';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import { BRAND } from '@/lib/brand';

export const metadata = {
  title: 'संपर्क करें | Contact',
  description: 'AstroBharat से संपर्क करें: सहायता, सुझाव या किसी गड़बड़ी की जानकारी के लिए ईमेल।',
  alternates: { canonical: '/contact' },
};

const box = { background: 'var(--color-background-primary)', border: '1px solid var(--color-border-tertiary)', borderRadius: '14px', padding: '16px 18px' };

export default function ContactPage() {
  const mail = BRAND.contactEmail;
  const ld = { '@context': 'https://schema.org', '@type': 'ContactPage', name: `${BRAND.name} — Contact`, url: `${BRAND.site}/contact`, mainEntity: { '@type': 'Organization', name: BRAND.name, url: BRAND.site, email: mail, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: mail, availableLanguage: ['hi', 'en'] } } };
  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero glyph="✉" crumbs={[{ hi: 'संपर्क', en: 'Contact' }]} title={<Bi hi="संपर्क करें" en="Contact us" />} sub={<Bi hi="सहायता, सुझाव या कोई गड़बड़ी — हमें लिखें।" en="Help, a suggestion or a problem: write to us." />} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
        <section style={box}>
          <h2 style={{ fontSize: '17px', margin: '0 0 6px' }}><Bi hi="ईमेल" en="Email" /></h2>
          <p style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}><Bi hi="सहायता के लिए इस पते पर लिखें:" en="For help, write to:" /></p>
          <a href={`mailto:${mail}?subject=${encodeURIComponent('AstroBharat — support')}`} className="pub-btn pub-btn-gold" style={{ minHeight: '44px' }}>{mail}</a>
        </section>
        <section style={box}>
          <h2 style={{ fontSize: '17px', margin: '0 0 6px' }}><Bi hi="ऐप के अंदर" en="Inside the app" /></h2>
          <p style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}><Bi hi="लॉगिन करने के बाद सहायता / फ़ीडबैक पेज से सीधे संदेश भेज सकते हैं।" en="After you sign in you can send a message from the Support / Feedback page." /></p>
          <Link href="/support" className="pub-btn" style={{ minHeight: '44px', border: '1px solid var(--color-border-secondary)', color: 'var(--color-text-primary)' }}><Bi hi="सहायता पेज खोलें" en="Open Support" /></Link>
        </section>
      </div>
      <section style={{ ...box, marginTop: '12px' }}>
        <h2 style={{ fontSize: '17px', margin: '0 0 6px' }}><Bi hi="लिखते समय" en="When you write" /></h2>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: 1.9, color: 'var(--color-text-secondary)' }}>
          <li><Bi hi="किस पेज पर समस्या आई, और आप फ़ोन पर थे या कंप्यूटर पर, यह बताएँ।" en="Tell us which page it happened on, and whether you were on a phone or a computer." /></li>
          <li><Bi hi="अपनी जन्म की जानकारी या पासवर्ड ईमेल में न भेजें।" en="Please do not email your birth details or any password." /></li>
          <li><Bi hi="सामान्य सवालों के जवाब पहले से FAQs में हो सकते हैं।" en="Common questions may already be answered in the FAQs." /> <Link href="/faq" style={{ color: 'var(--color-text-info)' }}>FAQs →</Link></li>
        </ul>
      </section>
    </PublicShell>
  );
}
