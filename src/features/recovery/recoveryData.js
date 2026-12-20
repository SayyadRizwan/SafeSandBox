export const INCIDENT_OPTIONS = [
  {
    id: 'otp_pin',
    label: {
      en: 'I shared an OTP or UPI PIN.',
      hi: 'मैंने OTP या UPI PIN बता दिया।',
    },
    guidance: {
      en: 'Act right away to protect your account. End all contact with the caller, contact your bank immediately to block or freeze unauthorized transactions, and change your UPI PIN and banking passwords from a safe device.',
      hi: 'अपने खाते की सुरक्षा के लिए तुरंत कदम उठाएँ। कॉल करने वाले से संपर्क तुरंत बंद करें, अनधिकृत लेनदेन रोकने के लिए अपने बैंक से तुरंत बात करें, और किसी सुरक्षित फ़ोन से अपना UPI PIN व पासवर्ड बदलें।',
    },
    urgentBankNotice: true,
    stepOrder: ['secure', 'bank', 'report', 'stop', 'evidence'],
  },
  {
    id: 'sent_money',
    label: {
      en: 'I sent money.',
      hi: 'मैंने पैसे भेज दिए।',
    },
    guidance: {
      en: 'Time matters most right now. Contact your bank or payment provider immediately, call India’s cybercrime helpline 1930, and file a report at https://cybercrime.gov.in with your transaction reference number.',
      hi: 'इस समय हर मिनट कीमती है। तुरंत अपने बैंक या पेमेंट ऐप से संपर्क करें, भारत की साइबर हेल्पलाइन 1930 पर कॉल करें, और अपने ट्रांज़ैक्शन रेफ़रेंस नंबर के साथ https://cybercrime.gov.in पर शिकायत दर्ज करें।',
    },
    urgentBankNotice: true,
    stepOrder: ['bank', 'report', 'stop', 'evidence', 'secure'],
  },
  {
    id: 'clicked_link',
    label: {
      en: 'I clicked a suspicious link.',
      hi: 'मैंने किसी संदिग्ध लिंक पर क्लिक कर दिया।',
    },
    guidance: {
      en: 'Close the webpage immediately and do not enter any details or install any app. If an unknown app (like screen-sharing or APK) was installed, turn off mobile data/Wi-Fi, uninstall it, and check your bank alerts.',
      hi: 'उस वेबपेज को तुरंत बंद करें और वहाँ कोई भी जानकारी न डालें, न ही कोई ऐप इंस्टॉल करें। यदि कोई अनजान ऐप डाउनलोड हो गया हो, तो इंटरनेट बंद करके उसे हटाएँ और अपने बैंक अलर्ट जाँचें।',
    },
    urgentBankNotice: false,
    stepOrder: ['stop', 'secure', 'evidence', 'bank', 'report'],
  },
  {
    id: 'personal_info',
    label: {
      en: 'I shared personal information.',
      hi: 'मैंने अपनी निजी जानकारी साझा कर दी।',
    },
    guidance: {
      en: 'Stop communicating with the person immediately. Keep screenshots of what was shared, watch your bank and SMS alerts closely, and report the incident through official cybercrime channels if you suspect misuse.',
      hi: 'उस व्यक्ति से बात करना तुरंत बंद करें। आपने जो जानकारी साझा की उसके स्क्रीनशॉट संभाल कर रखें, बैंक और SMS अलर्ट पर नज़र रखें, और दुरुपयोग के संदेह पर आधिकारिक पोर्टल पर रिपोर्ट करें।',
    },
    urgentBankNotice: false,
    stepOrder: ['stop', 'evidence', 'secure', 'bank', 'report'],
  },
  {
    id: 'not_sure',
    label: {
      en: 'I am not sure what happened.',
      hi: 'मुझे साफ़ समझ नहीं आ रहा कि क्या हुआ।',
    },
    guidance: {
      en: 'Take a calm breath. Stop replying to the unknown person, check your recent bank or UPI statement inside your official app, save screenshots of any suspicious messages, and seek help from a trusted family member or 1930.',
      hi: 'शांति से काम लें। अनजान व्यक्ति को जवाब देना बंद करें, अपनी आधिकारिक बैंक या UPI ऐप में हाल का लेनदेन देखें, संदिग्ध संदेशों के स्क्रीनशॉट रखें, और परिवार के किसी भरोसेमंद सदस्य या 1930 से मदद लें।',
    },
    urgentBankNotice: false,
    stepOrder: ['stop', 'bank', 'evidence', 'secure', 'report'],
  },
]

const CORE_STEPS = {
  stop: {
    id: 'stop',
    title: {
      en: 'Stop interacting with the suspicious person',
      hi: 'संदिग्ध व्यक्ति से संपर्क तुरंत बंद करें',
    },
    detail: {
      en: 'Hang up the call, stop replying on SMS or WhatsApp, and block the caller or sender. Do not negotiate or pay anything more.',
      hi: 'फ़ोन काट दें, SMS या WhatsApp पर जवाब देना बंद करें और उस नंबर को ब्लॉक करें। किसी भी हाल में और पैसे न भेजें।',
    },
  },
  bank: {
    id: 'bank',
    title: {
      en: 'Contact your bank or payment provider through official channels',
      hi: 'आधिकारिक माध्यम से बैंक या पेमेंट ऐप से तुरंत संपर्क करें',
    },
    detail: {
      en: 'If money was transferred or credentials were exposed, call your bank’s official helpline (printed on your debit/credit card or inside the official app) to report fraud or freeze your account/UPI.',
      hi: 'यदि पैसे कटे हैं या जानकारी लीक हुई है, तो अपने कार्ड के पीछे या आधिकारिक बैंक ऐप में दिए नंबर पर तुरंत कॉल करके धोखाधड़ी की सूचना दें और खाता/UPI अस्थायी रूप से बंद करवाएँ।',
    },
  },
  report: {
    id: 'report',
    title: {
      en: 'Report financial cyber fraud using India’s official channels',
      hi: 'भारत के आधिकारिक माध्यमों पर साइबर धोखाधड़ी की रिपोर्ट करें',
    },
    detail: {
      en: 'Call the National Cybercrime Helpline 1930 immediately and submit a complaint online at https://cybercrime.gov.in.',
      hi: 'तुरंत राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें और https://cybercrime.gov.in पर ऑनलाइन शिकायत दर्ज करें।',
    },
  },
  evidence: {
    id: 'evidence',
    title: {
      en: 'Preserve screenshots, transaction references, phone numbers, and other evidence',
      hi: 'स्क्रीनशॉट, ट्रांज़ैक्शन नंबर, फ़ोन नंबर और अन्य सबूत संभाल कर रखें',
    },
    detail: {
      en: 'Save screenshots of SMS/WhatsApp chats, UPI transaction IDs (UTR), date and time, caller phone numbers, and suspicious URLs without deleting them.',
      hi: 'SMS/WhatsApp चैट के स्क्रीनशॉट, UPI ट्रांज़ैक्शन आईडी (UTR), तारीख-समय, कॉल करने वाले के नंबर और संदिग्ध लिंक को डिलीट किए बिना सुरक्षित रखें।',
    },
  },
  secure: {
    id: 'secure',
    title: {
      en: 'Secure affected accounts and credentials',
      hi: 'प्रभावित खातों, पिन और पासवर्ड को सुरक्षित करें',
    },
    detail: {
      en: 'Change your UPI PIN, net-banking password, and email password from a safe device. Uninstall any unknown or remote-access apps and scan your phone for suspicious apps.',
      hi: 'किसी सुरक्षित डिवाइस से अपना UPI PIN, नेट-बैंकिंग पासवर्ड और ईमेल पासवर्ड बदलें। यदि कोई अनजान या स्क्रीन-शेयरिंग ऐप इंस्टॉल हो गया है, तो उसे तुरंत हटाएँ।',
    },
  },
}

export function getStepsForIncident(incidentId) {
  const incident = INCIDENT_OPTIONS.find((item) => item.id === incidentId) || INCIDENT_OPTIONS[0]
  return incident.stepOrder.map((key) => CORE_STEPS[key])
}
