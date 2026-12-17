import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import MilanPublic from '@/components/MilanPublic';
import ArticleLd from '@/components/ArticleLd';
import { trail } from '@/lib/crumbs';
import { socialMeta } from '@/lib/share-meta';

const title = 'कुंडली मिलान — मुफ़्त 36 गुण मिलान | Kundli Milan by Date of Birth';
const description = 'जन्म तिथि, समय और स्थान से मुफ़्त कुंडली मिलान: अष्टकूट के 36 गुण, नाड़ी और भकूट दोष। Free Kundli matching (Gun Milan) for marriage, in Hindi and English.';
export const metadata = { title, description, alternates: { canonical: '/kundli-milan' }, ...socialMeta({ title, description, path: '/kundli-milan' }) };

const KOOTA = [['वर्ण', 1, 'काम करने का स्वभाव'], ['वश्य', 2, 'एक-दूसरे पर असर'], ['तारा', 3, 'भाग्य और सेहत का तालमेल'], ['योनि', 4, 'शारीरिक तालमेल'], ['ग्रह मैत्री', 5, 'सोच और दोस्ती'], ['गण', 6, 'मिज़ाज'], ['भकूट', 7, 'परिवार और पैसा'], ['नाड़ी', 8, 'सेहत और संतान']];
const FAQ = [
  ['शादी के लिए कितने गुण मिलने चाहिए?', 'परंपरा में 36 में से कम से कम 18 गुण ठीक माने जाते हैं। 24 से ऊपर को अच्छा माना जाता है।'],
  ['क्या 18 से कम गुण होने पर शादी नहीं हो सकती?', 'गुण मिलान सिर्फ़ चंद्रमा की राशि और नक्षत्र देखता है। पूरी कुंडली, आपसी समझ और परिवार की बातें भी उतनी ही ज़रूरी हैं।'],
  ['क्या जन्म समय ज़रूरी है?', 'सही नतीजे के लिए हाँ। समय न होने पर चंद्रमा का नक्षत्र बदल सकता है।'],
];

export default function KundliMilanPage() {
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <PublicShell>
      <ArticleLd title={title} path="/kundli-milan" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero crumbs={trail('/kundli', { hi: 'कुंडली मिलान', en: 'Kundli Milan' })} glyph="💍" title={<Bi hi="कुंडली मिलान" en="Kundli Milan" />} sub={<Bi hi="मुफ़्त 36 गुण मिलान, बिना लॉगिन" en="Free 36 Guna matching, no sign-in" />} />
      <MilanPublic />
      <section style={{ ...card, marginBottom: 12 }}>
        <h2 style={{ fontSize: 17, margin: '0 0 8px' }}>अष्टकूट के 8 कूट और उनके गुण</h2>
        {KOOTA.map(([n, p, t]) => <p key={n} style={{ margin: '4px 0', fontSize: 14 }}><b>{n}</b> ({p} गुण): {t}</p>)}
      </section>
      <section style={card}>
        <h2 style={{ fontSize: 17, margin: '0 0 8px' }}>आम सवाल</h2>
        {FAQ.map(([q, a]) => <div key={q}><h3 style={{ fontSize: 15, margin: '10px 0 4px' }}>{q}</h3><p style={{ margin: 0, fontSize: 14, lineHeight: 1.8 }}>{a}</p></div>)}
      </section>
    </PublicShell>
  );
}
