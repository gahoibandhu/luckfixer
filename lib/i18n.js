// lib/i18n.js
//
// Lightweight UI-chrome translation system — NOT the same thing as
// `langPref` (which controls what language the AI replies in). This
// controls the app's own buttons/labels/placeholders. Kept as a plain
// dictionary + helper (no extra i18n library dependency) since the app
// only needs two languages right now and most text is short.
//
// Scope note: fully wired into the chat page (the primary, most-used
// screen). Extending this same pattern to admin/profile/login/milan is
// straightforward — add their strings to both dictionaries below and
// swap hardcoded text for t('key') calls — but hasn't been done yet
// for every page in the app.

export const UI_LANGUAGES = [
  { code: 'hi', label: 'हिंदी' },
  { code: 'en', label: 'English' },
];

const DICT = {
  hi: {
    changeKundli: 'बदलें',
    kundliDetails: '📊 जानकारी',
    selectKundliPrompt: 'बाईं तरफ से कुंडली select करें या नीचे click करें।',
    selectKundliFirst: 'पहले बाईं तरफ से कुंडली चुनें...',
    askQuestion: 'अपना सवाल पूछें...',
    listening: 'सुन रहा हूं...',
    send: 'भेजें',
    freeChatsLeft: 'Free chats',
    freeMinsLeft: 'Free mins',
    profile: '👤 मेरा अकाउंट',
    milan: '💍 मिलान',
    ramShalaka: '🕉️ राम शलाका',
    numerology: '🔢 अंक ज्योतिष',
    logout: 'Logout',
    listen: 'सुनें',
    stop: 'रोकें',
    menu: 'Menu',
    sessions: 'Chats',
    kundlis: 'कुंडलियां',
    // profile page
    editProfile: 'Edit',
    closeEdit: 'बंद करें',
    fullName: 'पूरा नाम',
    save: 'Save करें',
    saving: 'Save हो रहा है...',
    mobileLabel: 'Mobile',
    todaysChats: 'आज की chats',
    myRemedies: 'मेरे उपाय',
    remedyStart: 'शुरू करें, track करें',
    contactUs: 'Contact Us / Feedback',
    contactUsSub: 'सवाल पूछें या राय दें',
    adminPanel: 'Admin पैनल',
    // profile kundli card
    additionalInfo: 'Additional info',
    noName: 'नाम नहीं',
    confirmDeleteKundli: 'इस कुंडली को permanently delete करें? यह वापस नहीं आएगी।',
    deleteFailed: 'Delete नहीं हो पाया',
    maritalLabel: 'स्थिति',
    childrenLabel: 'संतान',
    childrenPrefix: 'संतान: ',
    infoNotAdded: 'अभी जोड़ा नहीं',
    removeDetails: 'ये जानकारी हटाएँ',
    activeNow: 'अभी चल रहे हैं',
    rateTitle: 'AstroBharat को Rate करें',
    addKundli: 'कुंडली जोड़ें',
    regenerateLang: 'विश्लेषण Hinglish में दोबारा बनाएं',
    regenerating: 'दोबारा लिखा जा रहा है...',
    regenConfirm: 'सिर्फ़ विश्लेषण का text नई भाषा में दोबारा लिखा जाएगा (ग्रह-गणना वही रहेगी)। इसमें 30-60 सेकंड लग सकते हैं। जारी रखें?',
    regenFailed: 'अभी नहीं हो पाया — थोड़ी देर बाद कोशिश करें',
    // kundli page
    kundliTitle: 'कुंडली',
    kundliMilan: 'कुंडली मिलान',
    myKundlis: 'मेरी कुंडलियाँ',
    addKundli: '+ नई कुंडली',
    noKundliMsg: 'अभी तक कोई कुंडली नहीं। ऊपर + बटन दबाएं।',
    chatBtn: 'Chat',
    deleteKundli: 'हटाएं',
    // login page
    welcomeHeading: 'स्वागत है',
    loginSubtitle: 'सभी के लिए खुला · Vedic ज्योतिष · Parashari · Lal Kitab · Jaimini',
    continueWithGoogle: 'Google से जारी रखें',
    loginWithEmail: 'Email से Login करें',
    footerTagline: 'सभी के लिए खुला',
    backBtn: '← वापस',
    enterEmailPrompt: 'अपना Email डालें — हम एक OTP भेजेंगे',
    sendingOtp: 'भेज रहे हैं...',
    sendOtpBtn: 'OTP भेजें',
    verifyingOtp: 'Verify हो रहा है...',
    verifyBtn: 'Verify करें →',
    anotherEmail: 'दूसरा Email डालें',
    emailRequired: 'Email डालें',
    otpRequired: 'OTP डालें',
    wrongOtp: 'गलत OTP। दोबारा कोशिश करें।',
    otpSentTo: 'OTP भेजा गया',
    // numerology page
    numerologyTitle: 'अंक ज्योतिष (Numerology)',
    numerologyIntro: 'कोई भी नाम जांचें — अपना नाम, कंपनी का नाम, या दुकान/ब्रांड का नाम। Chaldean अंक-पद्धति से नाम की ऊर्जा और ज़रूरत पड़ने पर सुधार सुझाव मिलेगा।',
    whoToCheck: 'किसकी नाम-जांच करनी है?',
    anyNameTypeIt: 'कोई भी नाम (खुद टाइप करें)',
    linkedNote: 'कुंडली से लिंक — नाम व जन्म तिथि अपने आप भर गई, पूरा birth data इस्तेमाल होगा।',
    removeLink: 'लिंक हटाएं',
    nameLabel: 'नाम',
    namePlaceholder: 'जैसे: Rohit Sharma / Sharma Traders',
    categoryLabel: 'श्रेणी',
    dobOptionalPerson: 'जन्म तिथि (ज़रूरी नहीं)',
    dobOptionalOwner: 'मालिक/संस्थापक की जन्म तिथि (ज़रूरी नहीं)',
    dobHint: 'दें तो Life Path, Soul Urge, Personality और Lo Shu ग्रिड सहित पूरी रिपोर्ट मिलेगी — नहीं तो सिर्फ नाम-अंक तक सीमित रहेगा',
    checking: 'जांच हो रही है...',
    checkNameBtn: 'नाम जांचें',
    chaldeanLabel: 'Chaldean Compound Number → अंक',
    analysisLabel: 'विश्लेषण',
    correctionSuggestion: '✏️ नाम सुधार सुझाव',
    suggestedSpelling: 'सुझाई गई स्पेलिंग',
    chatForDetail: 'विस्तृत चर्चा के लिए चैट करें →',
    ratingFeedbackLabel: 'Rating व फीडबैक',
    visibleToAll: 'सबको दिखती है',
    savingRating: 'सेव हो रहा है...',
    updateRating: 'Rating अपडेट करें',
    giveRating: 'Rating दें',
    catPerson: 'व्यक्ति', catCompany: 'कंपनी', catShop: 'दुकान / ब्रांड', catOther: 'अन्य',
    // milan page
    milanTitle: 'कुंडली मिलान',
    milanIntro: 'अष्टकूट गुण मिलान — 36 में से अंक देखें। 18+ = विवाह योग्य, 27+ = उत्तम।',
    boyKundliLabel: 'वर (लड़के) की कुंडली',
    girlKundliLabel: 'कन्या (लड़की) की कुंडली',
    selectPlaceholder: '— चुनें —',
    calculatingMilan: 'गणना हो रही है...',
    viewMilanBtn: 'मिलान देखें',
    compatibilityPct: 'अनुकूलता',
    boyMoonLabel: 'वर का चंद्र',
    girlMoonLabel: 'कन्या का चंद्र',
    doshaLabel: '⚠️ दोष',
    kootaBreakdown: 'अष्टकूट जानकारी',
    conclusionLabel: 'निष्कर्ष',
    shareWhatsapp: 'WhatsApp पर Share करें',
    needTwoKundlis: 'मिलान के लिए कम से कम 2 कुंडली चाहिए।',
    addKundliGoTo: 'कुंडली जोड़ें →',
    selectBothError: 'दोनों कुंडली चुनें',
    selectDifferentError: 'अलग-अलग कुंडली चुनें',
    genericError: 'कुछ गड़बड़ हुई',
    // ram shalaka page
    ramShalakaSubtitle: 'श्री राम शलाका प्रश्नावली',
    ramShalakaTitle: 'रामचरितमानस से मार्गदर्शन',
    ramShalakaInstrWheel: 'मन में अपना प्रश्न स्थिर करें, श्रीराम का स्मरण करें, और पहिया घुमाकर रोकें।',
    ramShalakaInstrGrid: 'मन में अपना प्रश्न स्थिर करें, श्रीराम का स्मरण करें, और आंखें बंद करके नीचे दी सारणी में किसी भी अक्षर पर उंगली रखें।',
    questionPlaceholder: 'अपना प्रश्न लिखें (ज़रूरी नहीं)',
    spinWheelTab: '🎡 स्पिन व्हील',
    traditionalGridTab: '📜 परंपरागत ग्रिड',
    bookOpening: 'ग्रंथ खुल रहा है...',
    gridCaption: '15×15 = 225 अक्षरों की पारंपरिक सारणी — जैसी रामचरितमानस के प्रचलित संस्करणों में छपती है।',
    showLess: 'कम दिखाएं',
    showFullChaupaiBtn: 'पूरी चौपाई देखें →',
    prasangLabel: 'प्रसंग',
    bhavarthLabel: 'भावार्थ',
    shalakaBhavLabel: 'शलाका उत्तर का भाव',
    askAgain: 'फिर से पूछें',
    discussFurther: 'इस पर और बात करें',
    ramShalakaDisclaimer: 'राम शलाका एक श्रद्धा-आधारित पारंपरिक अभ्यास है, भविष्यवाणी नहीं — एक ही प्रश्न बार-बार न पूछें।',
    // remedies page
    remediesTitle: 'मेरे उपाय',
    remediesLoading: 'लोड हो रहा है...',
    noRemediesYet: 'अभी तक कोई उपाय नहीं दिया गया। किसी कुंडली पर चैट में "उपाय बताओ" पूछें, या नई कुंडली बनाएं।',
    emailReminderLabel: 'रोज़ email से भी याद दिलाएं (जिस दिन जो उपाय है, उस दिन सुबह)',
    tabActive: 'अभी चल रहे',
    tabNotStarted: 'शुरू करने के लिए तैयार',
    tabDone: 'पूरे हुए',
    noneDoneYet: 'अभी तक कोई उपाय पूरा नहीं हुआ।',
    noneActiveNow: 'अभी कोई उपाय चालू नहीं है — "शुरू करने के लिए तैयार" टैब देखें।',
    allDoneOrActive: 'सब उपाय या तो चालू हैं या पूरे हो गए हैं 🎉',
    expiredBadge: 'अवधि पूरी हो गई — पूरा हुआ या फिर से शुरू करें?',
    doTodayBadge: 'आज करें',
    daysRemainingSuffix: 'दिन बाकी',
    howManyDays: 'कितने दिन:',
    startRemedyBtn: '▶ शुरू करें',
    markDoneBtn: '✓ पूरा किया',
    restartBtn: '↻ फिर से शुरू करें',
    skipBtn: 'छोड़ें',
    undoBtn: 'पूर्ववत करें',
    startedOnPrefix: 'शुरू:',
  },
  en: {
    changeKundli: 'Change',
    kundliDetails: '📊 Details',
    selectKundliPrompt: 'Select a kundli from the left, or tap below.',
    selectKundliFirst: 'Select a kundli from the left first...',
    askQuestion: 'Ask your question...',
    listening: 'Listening...',
    send: 'Send',
    freeChatsLeft: 'Free chats',
    freeMinsLeft: 'Free mins',
    profile: '👤 My account',
    milan: '💍 Match',
    ramShalaka: '🕉️ Ram Shalaka',
    numerology: '🔢 Numerology',
    logout: 'Logout',
    listen: 'Listen',
    stop: 'Stop',
    menu: 'Menu',
    sessions: 'Chats',
    kundlis: 'Kundlis',
    // profile page
    editProfile: 'Edit',
    closeEdit: 'Close',
    fullName: 'Full name',
    save: 'Save',
    saving: 'Saving...',
    mobileLabel: 'Mobile',
    todaysChats: "Today's chats",
    myRemedies: 'My Remedies',
    remedyStart: 'Start & track',
    contactUs: 'Contact Us / Feedback',
    contactUsSub: 'Ask a question or share feedback',
    adminPanel: 'Admin Panel',
    // profile kundli card
    additionalInfo: 'Additional info',
    noName: 'No name',
    confirmDeleteKundli: 'Permanently delete this kundli? This cannot be undone.',
    deleteFailed: 'Could not delete',
    maritalLabel: 'Status',
    childrenLabel: 'Children',
    childrenPrefix: 'Children: ',
    infoNotAdded: 'Not added yet',
    removeDetails: 'Remove these details',
    activeNow: 'active now',
    rateTitle: 'Rate AstroBharat',
    addKundli: 'Add kundli',
    regenerateLang: 'Regenerate analysis in English',
    regenerating: 'Re-writing the analysis...',
    regenConfirm: 'Only the written analysis will be re-written in English (the chart calculations stay the same). This can take 30-60 seconds. Continue?',
    regenFailed: 'Could not do it right now — please try again shortly',
    // kundli page
    kundliTitle: 'Kundli',
    kundliMilan: 'Kundli Matchmaking',
    myKundlis: 'My Kundlis',
    addKundli: '+ New Kundli',
    noKundliMsg: 'No kundli yet. Tap + above.',
    chatBtn: 'Chat',
    deleteKundli: 'Delete',
    // login page
    welcomeHeading: 'Welcome',
    loginSubtitle: 'Open to everyone · Vedic astrology · Parashari · Lal Kitab · Jaimini',
    continueWithGoogle: 'Continue with Google',
    loginWithEmail: 'Login with Email',
    footerTagline: 'Open to everyone',
    backBtn: '← Back',
    enterEmailPrompt: "Enter your email — we'll send an OTP",
    sendingOtp: 'Sending...',
    sendOtpBtn: 'Send OTP',
    verifyingOtp: 'Verifying...',
    verifyBtn: 'Verify →',
    anotherEmail: 'Use a different email',
    emailRequired: 'Enter your email',
    otpRequired: 'Enter the OTP',
    wrongOtp: 'Wrong OTP. Please try again.',
    otpSentTo: 'OTP sent to',
    // numerology page
    numerologyTitle: 'Numerology',
    numerologyIntro: 'Check any name — yours, a company, or a shop/brand. Uses the Chaldean number system for name energy and, if needed, a correction suggestion.',
    whoToCheck: 'Whose name to check?',
    anyNameTypeIt: 'Any name (type it myself)',
    linkedNote: 'Linked to a kundli — name & DOB auto-filled, full birth data will be used.',
    removeLink: 'Remove link',
    nameLabel: 'Name',
    namePlaceholder: 'e.g. Rohit Sharma / Sharma Traders',
    categoryLabel: 'Category',
    dobOptionalPerson: 'Date of birth (optional)',
    dobOptionalOwner: "Owner/founder's date of birth (optional)",
    dobHint: 'Add it for the full report — Life Path, Soul Urge, Personality and Lo Shu grid — otherwise just the name number.',
    checking: 'Checking...',
    checkNameBtn: 'Check Name',
    chaldeanLabel: 'Chaldean Compound Number → Number',
    analysisLabel: 'Analysis',
    correctionSuggestion: '✏️ Name Correction Suggestion',
    suggestedSpelling: 'Suggested spelling',
    chatForDetail: 'Chat for a detailed discussion →',
    ratingFeedbackLabel: 'Rating & Feedback',
    visibleToAll: 'visible to everyone',
    savingRating: 'Saving...',
    updateRating: 'Update Rating',
    giveRating: 'Give Rating',
    catPerson: 'Person', catCompany: 'Company', catShop: 'Shop / Brand', catOther: 'Other',
    // milan page
    milanTitle: 'Kundli Matchmaking',
    milanIntro: 'Ashtakoot Guna Milan — score out of 36. 18+ = marriageable, 27+ = excellent.',
    boyKundliLabel: "Groom's kundli",
    girlKundliLabel: "Bride's kundli",
    selectPlaceholder: '— Select —',
    calculatingMilan: 'Calculating...',
    viewMilanBtn: 'View Match',
    compatibilityPct: 'compatibility',
    boyMoonLabel: "Groom's Moon",
    girlMoonLabel: "Bride's Moon",
    doshaLabel: '⚠️ Dosha',
    kootaBreakdown: 'Ashtakoot Breakdown',
    conclusionLabel: 'Conclusion',
    shareWhatsapp: 'Share on WhatsApp',
    needTwoKundlis: 'You need at least 2 kundlis to match.',
    addKundliGoTo: 'Add a kundli →',
    selectBothError: 'Select both kundlis',
    selectDifferentError: 'Select two different kundlis',
    genericError: 'Something went wrong',
    // ram shalaka page
    ramShalakaSubtitle: 'Shri Ram Shalaka Prashnavali',
    ramShalakaTitle: 'Guidance from the Ramcharitmanas',
    ramShalakaInstrWheel: 'Hold your question in mind, remember Shri Ram, and spin the wheel to stop it.',
    ramShalakaInstrGrid: 'Hold your question in mind, remember Shri Ram, and with your eyes closed, place a finger on any letter in the table below.',
    questionPlaceholder: 'Write your question (optional)',
    spinWheelTab: '🎡 Spin Wheel',
    traditionalGridTab: '📜 Traditional Grid',
    bookOpening: 'Opening the scripture...',
    gridCaption: 'The traditional 15×15 = 225-letter table, as printed in popular editions of the Ramcharitmanas.',
    showLess: 'Show less',
    showFullChaupaiBtn: 'Show full chaupai →',
    prasangLabel: 'Context',
    bhavarthLabel: 'Meaning',
    shalakaBhavLabel: "The Shalaka answer's essence",
    askAgain: 'Ask again',
    discussFurther: 'Discuss this further',
    ramShalakaDisclaimer: "Ram Shalaka is a faith-based traditional practice, not a prediction — don't ask the same question repeatedly.",
    // remedies page
    remediesTitle: 'My Remedies',
    remediesLoading: 'Loading...',
    noRemediesYet: 'No remedies yet. Ask "suggest a remedy" in a chat on a kundli, or add a new kundli.',
    emailReminderLabel: 'Also remind me by email (the morning of the day the remedy falls on)',
    tabActive: 'Active now',
    tabNotStarted: 'Ready to start',
    tabDone: 'Completed',
    noneDoneYet: 'No remedy completed yet.',
    noneActiveNow: 'No remedy active right now — check the "Ready to start" tab.',
    allDoneOrActive: 'All remedies are either active or completed 🎉',
    expiredBadge: 'Duration over — mark done or restart?',
    doTodayBadge: 'Do today',
    daysRemainingSuffix: 'days left',
    howManyDays: 'How many days:',
    startRemedyBtn: '▶ Start',
    markDoneBtn: '✓ Mark done',
    restartBtn: '↻ Restart',
    skipBtn: 'Skip',
    undoBtn: 'Undo',
    startedOnPrefix: 'Started:',
  },
};

export function t(key, uiLang) {
  return DICT[uiLang]?.[key] ?? DICT.hi[key] ?? key;
}

// Reads the saved UI-language preference (same 'lf_ui_lang' key the
// chat page's language dropdown writes to) so any page can render in
// the language the person already chose, without needing its own
// separate toggle. Call once on mount; defaults to 'hi'.
export function getSavedUiLang() {
  if (typeof window === 'undefined') return 'hi';
  return window.localStorage.getItem('lf_ui_lang') === 'en' ? 'en' : 'hi';
}

export function setSavedUiLang(code) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('lf_ui_lang', code === 'en' ? 'en' : 'hi');
  // Keep in sync with the chat page's langPref too, so switching here
  // and later opening chat doesn't feel like it "forgot" the choice —
  // 'hi' UI maps to the 'hinglish' AI-reply default rather than forcing
  // strict Hindi replies, matching chat's own default.
  window.localStorage.setItem('lf_lang_pref', code === 'en' ? 'en' : 'hinglish');
  // Tell every mounted useUiLang()/<Bi/> on this page to re-read — so one toggle updates the whole screen.
  window.dispatchEvent(new Event('lf-ui-lang'));
}

// Hook for shared components that aren't handed a `uiLang` prop: reads the saved
// preference after mount (so server and first client render agree), defaults to 'hi'.
import { useState, useEffect } from 'react';
export function useUiLang() {
  const [lang, setLang] = useState('hi');
  useEffect(() => {
    setLang(getSavedUiLang());
    const onChange = () => setLang(getSavedUiLang());
    window.addEventListener('lf-ui-lang', onChange);
    return () => window.removeEventListener('lf-ui-lang', onChange);
  }, []);
  return lang;
}
