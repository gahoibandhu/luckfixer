import Link from '@/components/PLink';
import ChatLink from '@/components/ChatLink';
import PageHero from '@/components/PageHero';
import PublicShell from '@/components/PublicShell';
import Bi from '@/components/Bi';

export const metadata = {
  title: 'सभी मुफ़्त ज्योतिष टूल | Free Vedic Astrology Tools',
  description: 'पंचांग, राशिफल, मेरी राशि, मूलांक, साढ़ेसाती, मांगलिक जाँच, व्रत कैलेंडर, राम शलाका, हनुमान प्रश्नावली और गीता श्लोक — सब बिना लॉगिन।',
  alternates: { canonical: '/tools' },
};

const GROUPS = [
  { hi: 'आज के लिए', en: 'For today', items: [
    { href: '/panchang', g: '☽', hi: 'आज का पंचांग', en: 'Daily panchang', dh: 'तिथि, नक्षत्र, योग, राहुकाल, चौघड़िया', de: 'Tithi, nakshatra, yoga, Rahu Kaal, choghadiya' },
    { href: '/rashifal', g: '♈', hi: 'आज का राशिफल', en: 'Daily horoscope', dh: 'चंद्र गोचर पर आधारित, 12 राशियाँ', de: 'Based on the Moon’s transit, all 12 signs' },
    { href: '/search', g: '🔍', hi: 'चालीसा · कथा · विधि खोजें', en: 'Search chalisa, katha, vidhi', dh: 'हर पाठ एक कार्ड में — पढ़ें और WhatsApp पर शेयर करें', de: 'Every text in one card — read and share on WhatsApp' },
    { href: '/calendar', g: '📅', hi: 'हिंदू कैलेंडर', en: 'Hindu calendar', dh: 'साल, महीना, सूची — व्रत और त्योहार, ICS के साथ', de: 'Year, month and list views with ICS export' },
    { href: '/ekadashi', g: '☊', hi: 'एकादशी — तिथि, कथा, पारण', en: 'Ekadashi dates, katha, pāraṇa', dh: 'सभी 24 एकादशी के नाम, तिथि और संक्षिप्त कथा', de: 'All 24 Ekadashis with dates and a short katha' },
    { href: '/tyohar', g: '🎆', hi: 'त्योहार कैलेंडर', en: 'Festival calendar', dh: 'दीपावली, होली, नवरात्रि और 57 पर्व — तिथि सहित', de: 'Diwali, Holi, Navratri and 57 festivals — with tithi' },
    { href: '/aaj-ka-upay', g: '🪔', hi: 'आज का उपाय', en: 'Today’s practice', dh: 'वार के हिसाब से सरल उपाय', de: 'A simple practice for the weekday' },
    { href: '/gita-shlok', g: '☸', hi: 'आज का गीता श्लोक', en: 'Gita verse of the day', dh: 'सरल अर्थ के साथ', de: 'With a simple meaning' } ] },
  { hi: 'अपने बारे में जानें', en: 'Know yourself', items: [
    { href: '/meri-rashi', g: '♎', hi: 'मेरी राशि और नामाक्षर', en: 'My rashi & name letter', dh: 'जन्म की जानकारी से चंद्र राशि, नक्षत्र, चरण', de: 'Moon sign, nakshatra, pada from birth details' },
    { href: '/moolank', g: '☉', hi: 'मूलांक, भाग्यांक, लो शू ग्रिड', en: 'Moolank, Bhagyank, Lo Shu', dh: 'जन्म तिथि से अंक और उनका स्वभाव', de: 'Your numbers and their temperament' },
    { href: '/rashi', g: '♌', hi: 'राशि गाइड', en: 'Rashi guide', dh: '12 राशियों का स्वभाव, करियर, रिश्ते', de: 'Temperament, career and relationships of 12 signs' } ] },
  { hi: 'समय और दोष', en: 'Timing & doshas', items: [
    { href: '/sade-sati', g: '♄', hi: 'साढ़ेसाती / ढैया', en: 'Sade Sati / Dhaiya', dh: 'शनि के असली गोचर से तारीखें', de: 'Dates from Saturn’s actual transit' },
    { href: '/kundli-milan', g: '💍', hi: 'मुफ़्त गुण मिलान', en: 'Free Gun Milan', dh: 'शादी के लिए 36 गुण', de: '36 Gunas for marriage' },
    { href: '/manglik', g: '♂', hi: 'मांगलिक जाँच', en: 'Manglik check', dh: 'लग्न और चंद्रमा से मंगल का भाव', de: 'Mars house from Lagna and Moon' },
    { href: '/vrat-calendar', g: '☊', hi: 'व्रत कैलेंडर', en: 'Vrat calendar', dh: 'एकादशी, पूर्णिमा, अमावस्या, प्रदोष, संक्रांति', de: 'Ekadashi, Purnima, Amavasya, Pradosh, Sankranti' } ] },
  { hi: 'श्रद्धा', en: 'Devotion', items: [
    { href: '/vrat-katha', g: '📖', hi: 'व्रत कथा संग्रह', en: 'Vrat Katha Sangrah', dh: '51 व्रत-पर्व की कथाएँ, पूजा विधि सहित', de: '51 vrat and festival kathas with puja vidhi' },
  { href: '/vrat', g: '☊', hi: 'व्रत की पूजा विधि और कथा', en: 'Vrat puja vidhi & katha', dh: 'एकादशी, पूर्णिमा, अमावस्या, प्रदोष, श्राद्ध', de: 'Ekadashi, Purnima, Amavasya, Pradosh, Shraddh' },
    { href: '/chalisa', g: '🕉', hi: 'चालीसा', en: 'Chalisa', dh: 'हनुमान चालीसा सहित सभी चालीसा, बड़े अक्षरों में।', de: 'Hanuman Chalisa and every other chalisa, in large type.' },
    { href: '/aarti', g: '🪔', hi: 'आरती', en: 'Aarti', dh: 'प्रमुख आरतियाँ, पूरे पाठ के साथ।', de: 'Major aartis with full text.' },
  { href: '/ram-shalaka', g: '🕉', hi: 'राम शलाका', en: 'Ram Shalaka', dh: 'रामचरितमानस से मार्गदर्शन: मन में प्रश्न रखकर उत्तर', de: 'Guidance from Ramcharitmanas: hold a question in mind, receive an answer' },
  { href: '/hanuman-prashnavali', g: '🔱', hi: 'हनुमान प्रश्नावली', en: 'Hanuman Prashnavali', dh: 'हनुमान जी से मार्गदर्शन: 49 अंकों का चक्र', de: 'Guidance from Hanuman Ji: the 49-number chakra' } ] },
];

export default function Tools() {
  return (
    <PublicShell>
      <PageHero glyph="✦"
        title={<><Bi hi="मुफ़्त ज्योतिष टूल" en="Free astrology tools" /></>}
        sub={<><Bi hi="सब बिना लॉगिन। आपकी जन्म की जानकारी सेव नहीं की जाती।" en="All without login. Your birth details are not saved." /></>} />
      {GROUPS.map(g => (
        <section key={g.en} className="pub-section">
          <h2 className="display"><Bi hi={g.hi} en={g.en} /></h2>
          <div className="pub-tools" style={{ marginTop: '10px' }}>
            {g.items.map(t => (
              <Link key={t.href} href={t.href} className="pub-tool">
                <span className="pub-glyph" aria-hidden="true">{t.g}</span>
                <span><b><Bi hi={t.hi} en={t.en} /></b><span className="d"><Bi hi={t.dh} en={t.de} /></span></span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <section className="pub-section">
        <div style={{ background: 'var(--color-background-primary)', border: '1px solid var(--color-border-tertiary)', borderRadius: '16px', padding: '20px' }}>
          <h2 className="display" style={{ margin: '0 0 6px' }}><Bi hi="अपनी कुंडली पर सीधे पूछें" en="Ask about your own kundli" /></h2>
          <p style={{ margin: '0 0 12px', color: 'var(--color-text-secondary)', fontSize: '15px' }}><Bi hi="कुंडली, दशा, उपाय और कुंडली मिलान — लॉगिन करके, AI के साथ।" en="Kundli, dasha, remedies and matching — after login, with the AI." /></p>
          <ChatLink className="pub-btn pub-btn-gold"><Bi hi="AI चैट खोलें" en="Open the AI chat" /></ChatLink>
        </div>
      </section>
    </PublicShell>
  );
}
