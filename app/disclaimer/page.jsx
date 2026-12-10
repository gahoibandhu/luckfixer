import LegalPage from '@/components/LegalPage';
import { BRAND } from '@/lib/brand';

export const metadata = {
  title: `Disclaimer | अस्वीकरण`,
  description: `${BRAND.name} gives general guidance based on Vedic astrology and traditional texts. It is not medical, legal, financial or relationship advice.`,
  alternates: { canonical: '/disclaimer' },
};

export default function Disclaimer() {
  return (
    <LegalPage titleHi="अस्वीकरण" titleEn="Disclaimer" updated="Updated December 2026"
      summaryHi={`${BRAND.name} पर सब कुछ सामान्य मार्गदर्शन है। यह चिकित्सा, कानूनी, वित्तीय या रिश्तों की सलाह नहीं है, और किसी घटना की पक्की भविष्यवाणी नहीं करता।`}
      sections={[
        { h: 'General guidance only', p: ['Astrology, panchang, horoscope and the AI chat on this site are for reflection and general guidance. They do not predict events with certainty. Please take important decisions about health, law, money, relationships or career with qualified professionals.'] },
        { h: 'Panchang and festival dates', p: ['Panchang timings are calculated for the city you choose. Almanacs differ by method and local tradition, so a minute or two, and sometimes a day for a fast or festival, can differ. For religious observances, please also check your local almanac or priest.'] },
        { h: 'The AI chat', p: ['Software calculates the chart first; the AI only explains those results in plain language. It can be wrong or incomplete and is not a replacement for a qualified astrologer or professional advice.'] },
        { h: 'Devotional texts', p: ['Aartis, chalisas, mantras, stotras and kathas are compiled from traditional sources. Spellings and verses differ between printed editions and regions. Where a text is marked as not fully proofread, please check it against a printed edition before relying on it for recitation.'] },
        { h: 'Beliefs and practices', p: ['Vrat, puja and remedies are matters of personal faith and family tradition. Nothing here asks you to stop any medical treatment or to spend money you cannot spare.'] },
      ]} />
  );
}
