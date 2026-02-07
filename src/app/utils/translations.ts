export type Language = "en" | "hi";

export const translations = {
  en: {
    // Header
    appName: "FinLit",
    
    // Home Screen
    homeTitle: "What documents do you need?",
    homeSubtitle: "Get instant clarity on required documents for any task",
    searchPlaceholder: "What do you want to apply for?",
    popularSearches: "Popular searches:",
    getDocuments: "Get Required Documents",
    useVoice: "Use Voice Instead",
    trustIndicator: "🔒 Verified information from official sources",
    
    // Examples
    educationLoan: "Education Loan",
    bankAccount: "Bank Account",
    scholarship: "Scholarship",
    
    // Checklist Screen
    verifiedBy: "Verified by Banks & Government Sources",
    trusted: "Trusted",
    lastUpdated: "Information last updated: February 2026",
    requiredDocuments: "Required Documents",
    whyNeeded: "Why needed?",
    listen: "Listen",
    playing: "Playing...",
    
    // Documents
    aadhaarCard: "Aadhaar Card",
    markSheets: "Mark Sheets (10th, 12th)",
    admissionLetter: "Admission Letter",
    incomeProof: "Income Proof (Parents/Guardian)",
    addressProof: "Address Proof",
    panCard: "PAN Card (if available)",
    
    // Document Explanations
    aadhaarExplanation: "Aadhaar is required for identity verification and to link with your education loan application. It ensures the loan is processed under the correct identity.",
    markSheetsExplanation: "Your academic records prove your educational qualification and eligibility for the course you're applying for.",
    admissionLetterExplanation: "The admission letter confirms your acceptance into the educational institution and the course details required by the bank.",
    incomeProofExplanation: "Income proof helps the bank assess repayment capacity. This can be salary slips, ITR, or bank statements for the last 6 months.",
    addressProofExplanation: "Address proof verifies your residential address. Accepted documents include utility bills, rent agreement, or passport.",
    panCardExplanation: "PAN card is required for loan amounts above ₹5 lakhs for tax purposes and financial verification.",
    
    // Safety Section
    youDoNotNeed: "You DO NOT need:",
    fraudAwareness: "Be aware of fraudulent requests",
    cashPayment: "Cash payment upfront",
    cashPaymentDesc: "No legitimate institution asks for cash before processing",
    aadhaarOTP: "Aadhaar OTP to strangers",
    aadhaarOTPDesc: "Never share OTPs with anyone",
    originalDocs: "Original documents to agents",
    originalDocsDesc: "Submit only attested photocopies",
    
    // AI Assistant
    aiAssistant: "AI Assistant",
    aiHelp: "Here to help you",
    aiPrompt1: "Why is this document required?",
    aiPrompt2: "What if I don't have this document?",
    aiPrompt3: "Is Aadhaar enough?",
    aiPlaceholder: "Or type your question...",
    aiResponse: "Let me help you understand this better. Each document serves a specific purpose for verification and compliance...",
    
    // Voice Modal
    listening: "Listening...",
    speakClearly: "Speak clearly: \"I want to apply for education loan\"",
    cancel: "Cancel",
    
    // Voice Recognition
    voiceError: "Voice recognition not supported in your browser",
    voicePermission: "Please allow microphone access",
    speakNow: "Speak now...",
  },
  hi: {
    // Header
    appName: "फिनलिट",
    
    // Home Screen
    homeTitle: "आपको कौन से दस्तावेज़ चाहिए?",
    homeSubtitle: "किसी भी कार्य के लिए आवश्यक दस्तावेज़ों की तुरंत जानकारी पाएं",
    searchPlaceholder: "आप किसके लिए आवेदन करना चाहते हैं?",
    popularSearches: "लोकप्रिय खोजें:",
    getDocuments: "आवश्यक दस्तावेज़ प्राप्त करें",
    useVoice: "आवाज़ का उपयोग करें",
    trustIndicator: "🔒 आधिकारिक स्रोतों से सत्यापित जानकारी",
    
    // Examples
    educationLoan: "शिक्षा ऋण",
    bankAccount: "बैंक खाता",
    scholarship: "छात्रवृत्ति",
    
    // Checklist Screen
    verifiedBy: "बैंकों और सरकारी स्रोतों द्वारा सत्यापित",
    trusted: "विश्वसनीय",
    lastUpdated: "जानकारी अंतिम बार अपडेट की गई: फरवरी 2026",
    requiredDocuments: "आवश्यक दस्तावेज़",
    whyNeeded: "क्यों ज़रूरी है?",
    listen: "सुनें",
    playing: "चल रहा है...",
    
    // Documents
    aadhaarCard: "आधार कार्ड",
    markSheets: "मार्कशीट (10वीं, 12वीं)",
    admissionLetter: "प्रवेश पत्र",
    incomeProof: "आय प्रमाण (माता-पिता/अभिभावक)",
    addressProof: "पता प्रमाण",
    panCard: "पैन कार्ड (यदि उपलब्ध हो)",
    
    // Document Explanations
    aadhaarExplanation: "आधार पहचान सत्यापन के लिए आवश्यक है और आपके शिक्षा ऋण आवेदन से जुड़ा होता है। यह सुनिश्चित करता है कि ऋण सही पहचान के तहत संसाधित हो।",
    markSheetsExplanation: "आपके शैक्षणिक रिकॉर्ड आपकी शैक्षिक योग्यता और पाठ्यक्रम के लिए पात्रता साबित करते हैं।",
    admissionLetterExplanation: "प्रवेश पत्र बैंक द्वारा आवश्यक शैक्षणिक संस्थान और पाठ्यक्रम विवरण में आपकी स्वीकृति की पुष्टि करता है।",
    incomeProofExplanation: "आय प्रमाण बैंक को पुनर्भुगतान क्षमता का आकलन करने में मदद करता है। यह वेतन पर्ची, आईटीआर, या पिछले 6 महीनों के बैंक स्टेटमेंट हो सकते हैं।",
    addressProofExplanation: "पता प्रमाण आपके आवासीय पते को सत्यापित करता है। स्वीकृत दस्तावेज़ों में उपयोगिता बिल, किराया समझौता, या पासपोर्ट शामिल हैं।",
    panCardExplanation: "कर उद्देश्यों और वित्तीय सत्यापन के लिए ₹5 लाख से अधिक के ऋण राशि के लिए पैन कार्ड आवश्यक है।",
    
    // Safety Section
    youDoNotNeed: "आपको इनकी आवश्यकता नहीं है:",
    fraudAwareness: "धोखाधड़ी के अनुरोधों से सावधान रहें",
    cashPayment: "अग्रिम नकद भुगतान",
    cashPaymentDesc: "कोई भी वैध संस्था प्रसंस्करण से पहले नकद नहीं मांगती",
    aadhaarOTP: "अजनबियों को आधार OTP",
    aadhaarOTPDesc: "कभी भी किसी के साथ OTP साझा न करें",
    originalDocs: "एजेंटों को मूल दस्तावेज़",
    originalDocsDesc: "केवल सत्यापित फोटोकॉपी जमा करें",
    
    // AI Assistant
    aiAssistant: "AI सहायक",
    aiHelp: "आपकी मदद के लिए यहाँ हूँ",
    aiPrompt1: "यह दस्तावेज़ क्यों आवश्यक है?",
    aiPrompt2: "अगर मेरे पास यह दस्तावेज़ नहीं है तो?",
    aiPrompt3: "क्या आधार काफी है?",
    aiPlaceholder: "या अपना सवाल टाइप करें...",
    aiResponse: "मैं आपको इसे बेहतर ढंग से समझने में मदद करता हूं। प्रत्येक दस्तावेज़ सत्यापन और अनुपालन के लिए एक विशिष्ट उद्देश्य की पूर्ति करता है...",
    
    // Voice Modal
    listening: "सुन रहा हूँ...",
    speakClearly: "स्पष्ट रूप से बोलें: \"मुझे शिक्षा ऋण के लिए आवेदन करना है\"",
    cancel: "रद्द करें",
    
    // Voice Recognition
    voiceError: "आपके ब्राउज़र में आवाज़ पहचान समर्थित नहीं है",
    voicePermission: "कृपया माइक्रोफ़ोन एक्सेस की अनुमति दें",
    speakNow: "अब बोलें...",
  },
};

export function getTranslation(language: Language, key: keyof typeof translations.en): string {
  return translations[language][key];
}
