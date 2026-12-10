import PublicShell from '@/components/PublicShell';
import PageHero from '@/components/PageHero';
import Bi from '@/components/Bi';
import { BRAND } from '@/lib/brand';
import { FAQ, FAQ_MORE } from '@/lib/faq';

export const metadata = {
  title: 'अक्सर पूछे जाने वाले सवाल | FAQs',
  description: 'AstroBharat के पंचांग, राशिफल, AI चैट और कुंडली से जुड़े आम सवालों के जवाब — Frequently asked questions.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  const all = [...FAQ, ...FAQ_MORE];
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: all.map(f => ({ '@type': 'Question', name: f.q.en, acceptedAnswer: { '@type': 'Answer', text: f.a.en } })) };
  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero glyph="?" crumbs={[{ hi: 'अक्सर पूछे सवाल', en: 'FAQs' }]} title={<Bi hi="अक्सर पूछे जाने वाले सवाल" en="Frequently asked questions" />} sub={<Bi hi="पंचांग, राशिफल, AI चैट और आपके डेटा के बारे में आम सवाल।" en="Common questions about the panchang, horoscope, AI chat and your data." />} />
      <section className="pub-faq">
        {all.map((f, i) => <details key={i}><summary><Bi hi={f.q.hi} en={f.q.en} /></summary><p><Bi hi={f.a.hi} en={f.a.en} /></p></details>)}
      </section>
      <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginTop: '18px' }}>
        <Bi hi="जवाब नहीं मिला?" en="Did not find your answer?" /> <a href={`mailto:${BRAND.contactEmail}`} style={{ color: 'var(--color-text-info)' }}>{BRAND.contactEmail}</a>
      </p>
    </PublicShell>
  );
}
