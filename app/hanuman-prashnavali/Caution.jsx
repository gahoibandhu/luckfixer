// app/hanuman-prashnavali/Caution.jsx — shown under both pages until the owner has proofread the content (data/hanuman-prashnavali.json meta.status).
import Bi from '@/components/Bi';

export default function Caution() {
  return (
    <p style={{ maxWidth: '720px', margin: '0 auto', padding: '0 14px 28px', fontSize: '13px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}>
      <Bi hi="यह श्रद्धा और आत्म-चिंतन का साधन है। उत्तर एक पारंपरिक सूची के हैं, हमारे शब्दों में; विषय, चौपाई की जोड़ी और व्याख्या हमारी संपादकीय है और अभी पूरी तरह प्रूफ़रीड नहीं हुई। चौपाई का पाठ मुद्रित संस्करण से मिला लें।"
          en="This is a tool for faith and reflection. The answers follow a traditional list, in our own words; the topics, verse pairing and explanations are editorial and not yet fully proofread. Please check verse text against a printed edition." />
    </p>
  );
}
