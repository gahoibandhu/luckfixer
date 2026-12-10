// lib/faq.js — questions shown on the home page and on /faq (FAQPage data for search engines is built from the same list).
export const FAQ = [
  { q: { hi: 'पंचांग कितना सटीक है?', en: 'How accurate is the panchang?' },
    a: { hi: 'तिथि, नक्षत्र, योग और करण के समाप्ति-समय स्विस एफेमेरिस (लाहिड़ी अयनांश) से निकाले जाते हैं और अपने शहर के सूर्योदय के हिसाब से चुने जाते हैं। हमने इन्हें प्रकाशित दिल्ली पंचांग से मिलाकर देखा है; आम तौर पर फ़र्क़ एक-दो मिनट से ज़्यादा नहीं होता। व्रत-त्योहार के लिए स्थानीय पंचांग से भी मिलान कर लें।', en: 'Tithi, nakshatra, yoga and karana end-times come from the Swiss Ephemeris (Lahiri ayanamsa) and are picked by your city’s own sunrise. We checked them against a published Delhi panchang; the difference is normally a minute or two. For fasts and festivals, also confirm with your local almanac.' } },
  { q: { hi: 'राशिफल कैसे बनता है?', en: 'How is the horoscope made?' },
    a: { hi: 'हम रोज़ चंद्रमा की असली स्थिति निकालते हैं और देखते हैं कि वह आपकी राशि से कौन से भाव में है (चंद्र गोचर)। यह सभी एक राशि वालों के लिए सामान्य संकेत है — निजी फल पूरी कुंडली पर निर्भर करते हैं।', en: 'Every day we calculate the Moon’s real position and see which house it falls in from your rashi (Chandra gochar). It is a general pointer for everyone of a sign — personal results depend on your full kundli.' } },
  { q: { hi: 'क्या मेरा जन्म-विवरण सहेजा जाता है?', en: 'Is my birth data saved?' },
    a: { hi: 'इन मुफ़्त टूल में नहीं। जन्म तिथि, समय और स्थान सिर्फ़ गणना के लिए इस्तेमाल होते हैं और सहेजे नहीं जाते। कुंडली तभी सहेजी जाती है जब आप लॉगिन करके खुद बनाएँ।', en: 'Not in these free tools. Birth date, time and place are used only for the calculation and are not stored. A kundli is saved only when you log in and create one yourself.' } },
  { q: { hi: 'AI चैट क्या है?', en: 'What is the AI chat?' },
    a: { hi: 'आप अपनी कुंडली बनाकर उसी पर सवाल पूछ सकते हैं — करियर, रिश्ते, दशा, उपाय। ग्रहों की गणना सॉफ़्टवेयर करता है, AI केवल उसे सरल भाषा में समझाता है। यह मार्गदर्शन है, गारंटी नहीं।', en: 'You create your kundli and ask questions on it — career, relationships, dasha, remedies. Software does the planetary calculation; the AI only explains it in plain words. It is guidance, not a guarantee.' } },
  { q: { hi: 'क्या यह चिकित्सा या वित्तीय सलाह है?', en: 'Is this medical or financial advice?' },
    a: { hi: 'नहीं। ज्योतिष सामान्य मार्गदर्शन है। स्वास्थ्य, कानून और पैसों के फैसले योग्य विशेषज्ञ की सलाह से लें।', en: 'No. Astrology here is general guidance. Take health, legal and money decisions with a qualified professional.' } },
];

// Extra questions for /faq (the first five are also shown on the home page). Every answer restates what the site already says elsewhere (About, Privacy).
export const FAQ_MORE = [
  { q: { hi: 'कौन-सी गणना-पद्धति इस्तेमाल होती है?', en: 'Which calculation method is used?' },
    a: { hi: 'ग्रहों की स्थिति स्विस एफेमेरिस से, और सायन से निरयन के लिए लाहिड़ी (चित्रपक्ष) अयनांश। अलग-अलग पंचांगों में एक-दो मिनट का, और कभी-कभी व्रत-त्योहार में एक दिन का फ़र्क़ हो सकता है।', en: 'Planetary positions come from the Swiss Ephemeris, with the Lahiri (Chitrapaksha) ayanamsa for sidereal positions. Almanacs can differ by a minute or two, and sometimes by a day for a fast or festival.' } },
  { q: { hi: 'क्या साइट हिंदी और English दोनों में है?', en: 'Is the site in both Hindi and English?' },
    a: { hi: 'हाँ। ऊपर के हिंदी/EN बटन से भाषा बदलें; पसंद आपके ब्राउज़र में याद रखी जाती है।', en: 'Yes. Switch with the Hindi/EN button at the top; your choice is remembered in your browser.' } },
  { q: { hi: 'मदद या सुझाव के लिए किससे संपर्क करें?', en: 'How do I get help or send feedback?' },
    a: { hi: 'हमें ईमेल करें, पता संपर्क पेज पर है। लॉगिन के बाद ऐप के अंदर सहायता/फ़ीडबैक पेज भी है।', en: 'Email us, the address is on the Contact page. After you sign in there is also a Support / Feedback page inside the app.' } },
];
