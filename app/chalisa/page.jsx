import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import { CHALISAS, aartiHref } from '@/lib/aarti';

export const metadata = {
  title: 'चालीसा — हनुमान चालीसा, शिव, दुर्गा, गणेश, लक्ष्मी और अन्य | All Chalisas with full text',
  description: 'हनुमान चालीसा, शिव चालीसा, दुर्गा चालीसा सहित सभी चालीसा पूरे पाठ के साथ, बड़े अक्षरों में। All chalisas in Hindi with full text, in large type for puja.',
  alternates: { canonical: '/chalisa' },
};

export default function ChalisaIndex() {
  // Hanuman Chalisa first, the rest in the order of the library
  const list = [...CHALISAS].sort((a, b) => (b.slug === 'hanuman-chalisa') - (a.slug === 'hanuman-chalisa'));
  return (
    <PublicShell>
      <PageHero glyph="🕉" title={<Bi hi="चालीसा" en="Chalisas" />}
        sub={<Bi hi="हनुमान चालीसा और अन्य चालीसा, पूरे पाठ के साथ — बड़े अक्षरों में, पूजा के समय पढ़ने के लिए।" en="Hanuman Chalisa and other chalisas with full text, in large type for reading during puja." />} />
      <div className="pub-tools">
        {list.map(a => (
          <Link key={a.slug} href={aartiHref(a)} className="pub-tool">
            <span className="pub-glyph" aria-hidden="true">🕉</span>
            <span><b><Bi hi={a.hi} en={a.en} /></b>
              <span className="d"><Bi hi={[a.deity.hi, a.days.hi].filter(Boolean).join(' · ')} en={[a.deity.en, a.days.en].filter(Boolean).join(' · ')} /></span></span>
          </Link>
        ))}
      </div>
      <p style={{ ...card, marginTop: '16px', fontSize: '13px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <Bi hi="ये पारंपरिक पाठ हैं। अलग-अलग छपे संस्करणों में कहीं-कहीं वर्तनी या पंक्तियों का थोड़ा अंतर मिलता है; यहाँ प्रचलित रूप दिया गया है। अपने परिवार या गुरु की परंपरा का पाठ भिन्न हो तो उसे ही अपनाएँ।"
            en="These are traditional texts. Printed editions differ slightly in spelling or lines; this is the commonly printed form. If your family or guru follows a different version, use that one." />
      </p>
      <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href="/aarti" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ आरती" en="→ Aartis" /></Link></p>
      <p style={{ marginTop: '10px', fontSize: '14px' }}><Link href="/mantra-stotra" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ मंत्र एवं स्तोत्र" en="→ Mantras & Stotras" /></Link></p>
    </PublicShell>
  );
}
