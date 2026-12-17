// app/kundli/page.jsx — the public Kundli page (v20.2). Until v20.1 /kundli was the signed-in list of saved kundlis; that is now /kundli/saved.
// Static page (no session read on the server); the buttons are in <KundliCtas/>, which looks at the browser's session.
import PublicShell from '@/components/PublicShell';
import PageHero from '@/components/PageHero';
import KundliCtas from '@/components/KundliCtas';
import KundliCompare from '@/components/KundliCompare';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';

export const metadata = {
  title: 'जन्म कुंडली बनाएँ और AI से समझें | Free Janam Kundli with AI',
  description: 'नाम, जन्म तिथि, समय और स्थान से जन्म कुंडली बनाएँ। ग्रहों की गणना सॉफ़्टवेयर करता है, AI उसे सरल हिंदी या English में समझाता है। कुंडली मिलान भी।',
  alternates: { canonical: '/kundli' },
};

const box = { background: 'var(--color-background-primary)', border: '1px solid var(--color-border-tertiary)', borderRadius: '14px', padding: '16px 18px' };
const h3 = { fontSize: '16px', margin: '0 0 6px', color: 'var(--color-text-primary)' };
const p = { margin: 0, fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' };

export default function KundliLanding() {
  return (
    <PublicShell>
      <PageHero glyph="🔮" title={<Bi hi="जन्म कुंडली" en="Your Janam Kundli" />}
        sub={<Bi hi="एक बार बनाएँ, फिर उसी पर सवाल पूछें।" en="Build it once, then ask questions about it." />} />

      <KundliCtas />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginTop: '22px' }}>
        <section style={box}>
          <h2 style={h3}><Bi hi="जन्म कुंडली" en="Birth chart" /></h2>
          <p style={p}><Bi hi="लग्न, ग्रहों की स्थिति, योग और दशा। गणना सॉफ़्टवेयर करता है, AI उसे सरल भाषा में समझाता है।" en="Lagna, planetary positions, yogas and dasha. Software does the calculation; the AI explains it in plain language." /></p>
        </section>
        <section style={box}>
          <h2 style={h3}><Bi hi="कुंडली मिलान" en="Kundli Milan" /></h2>
          <p style={p}><Bi hi="दो कुंडलियों का अष्टकूट गुण मिलान।" en="Ashtakoota guna matching of two kundlis." /> <Link href="/kundli/matching" style={{ color: 'var(--color-text-info)' }}><Bi hi="मिलान खोलें" en="Open matching" /> →</Link></p>
        </section>
        <section style={box}>
          <h2 style={h3}><Bi hi="AI ज्योतिषी" en="AI Astrologer" /></h2>
          <p style={p}><Bi hi="करियर, रिश्ते, दशा और उपाय पर अपनी कुंडली के हिसाब से सवाल पूछें, हिंदी या English में।" en="Ask about career, relationships, dasha and remedies, based on your own chart, in Hindi or English." /> <Link href="/ai-astrologer" style={{ color: 'var(--color-text-info)' }}><Bi hi="चैट खोलें" en="Open the chat" /> →</Link></p>
        </section>
      </div>

      <section style={{ marginTop: '12px' }}>
        <h2 style={h3}><Bi hi="जन्म कुंडली और प्रश्न कुंडली में फ़र्क" en="Janam Kundli and Prashna Kundli: the difference" /></h2>
        <KundliCompare />
        <p style={{ ...p, fontSize: '13px' }}><Link href="/kundli/prashna" style={{ color: 'var(--color-text-info)' }}><Bi hi="प्रश्न कुंडली देखें →" en="Read a Prashna Kundli →" /></Link></p>
      </section>
      <section style={{ ...box, marginTop: '12px' }}>
        <h2 style={h3}><Bi hi="कैसे बनती है" en="How it works" /></h2>
        <ol style={{ margin: 0, paddingLeft: '20px', ...p }}>
          <li><Bi hi="नाम, जन्म तिथि, जन्म का समय और जन्म स्थान भरें।" en="Enter your name, date, time and place of birth." /></li>
          <li><Bi hi="कुंडली बन जाती है और आपके अकाउंट में सेव होती है।" en="Your kundli is built and saved to your account." /></li>
          <li><Bi hi="उस पर सवाल पूछें, या किसी दूसरी कुंडली से मिलान करें।" en="Ask questions about it, or match it with another kundli." /></li>
        </ol>
        <p style={{ ...p, marginTop: '10px', fontSize: '13px' }}>
          <Bi hi="जन्म का समय जितना सटीक होगा, नतीजा उतना भरोसेमंद होगा। समय पक्का न हो तो भी कुंडली बन जाती है, और बाद में उसे सुधारा जा सकता है।" en="The more exact the birth time, the more reliable the result. If you are not sure of the time you can still build it and correct it later." />{' '}
          <Link href="/privacy" style={{ color: 'var(--color-text-info)' }}><Bi hi="प्राइवेसी पॉलिसी" en="Privacy policy" /></Link>
        </p>
      </section>

      <div style={{ marginTop: '18px' }}><KundliCtas compact /></div>
    </PublicShell>
  );
}
