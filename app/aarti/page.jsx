import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import { ONLY_AARTIS, aartiHref } from '@/lib/aarti';

export const metadata = {
  title: 'आरती — ॐ जय जगदीश हरे, शिव, गणेश, लक्ष्मी, दुर्गा, हनुमान | Aarti with full text',
  description: 'प्रमुख आरतियाँ पूरे पाठ के साथ — गणेश, जगदीश (विष्णु), शिव, हनुमान, लक्ष्मी, दुर्गा, सन्तोषी माता। बड़े अक्षरों में, पूजा के समय पढ़ने के लिए। Aartis in Hindi with full text.',
  alternates: { canonical: '/aarti' },
};

export default function AartiIndex() {
  return (
    <PublicShell>
      <PageHero glyph="🪔" title={<Bi hi="आरती" en="Aarti" />}
        sub={<Bi hi="पूरा पाठ, बड़े अक्षरों में — पूजा के समय आसानी से पढ़ने के लिए। अक्षर का आकार अपने हिसाब से बढ़ा-घटा सकते हैं।" en="Full text in large type, easy to read during puja. You can enlarge or reduce the text size." />} />
      <div className="pub-tools">
        {ONLY_AARTIS.map(a => (
          <Link key={a.slug} href={aartiHref(a)} className="pub-tool">
            <span className="pub-glyph" aria-hidden="true">🪔</span>
            <span><b><Bi hi={a.hi} en={a.en} /></b>
              <span className="d"><Bi hi={[a.deity.hi, a.days.hi].filter(Boolean).join(' · ')} en={[a.deity.en, a.days.en].filter(Boolean).join(' · ')} /></span></span>
          </Link>
        ))}
      </div>
      <p style={{ ...card, marginTop: '16px', fontSize: '13px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <Bi hi="ये सदियों पुराने पारंपरिक पाठ हैं। लोक-आरतियों के शब्दों में अलग-अलग क्षेत्रों में थोड़ा अंतर मिलता है; यहाँ सबसे प्रचलित रूप दिया गया है। अपने परिवार या गुरु की परंपरा का पाठ भिन्न हो तो उसे ही अपनाएँ।"
            en="These are centuries-old traditional texts. The wording of folk aartis varies slightly from region to region; this is the commonly printed form. If your family or guru follows a different version, use that one." />
      </p>
      <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href="/chalisa" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ चालीसा" en="→ Chalisas" /></Link></p>
      <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href="/mantra-stotra" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ मंत्र एवं स्तोत्र" en="→ Mantras & Stotras" /></Link></p>
      <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href="/vrat" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ व्रत की पूजा विधि और कथा" en="→ Vrat puja vidhi and katha" /></Link></p>
    </PublicShell>
  );
}
