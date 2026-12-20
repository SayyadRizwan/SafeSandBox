const RULES = [
  {
    id: 'otp_pin_password',
    severity: 'high',
    weight: 4,
    title: {
      en: 'Asks for OTP, UPI PIN, or password',
      hi: 'OTP, UPI PIN या पासवर्ड माँगा गया है',
    },
    explanation: {
      en: 'Real banks, government offices, and payment apps never ask you to share an OTP, UPI PIN, ATM PIN, CVV, or password.',
      hi: 'असली बैंक, सरकारी दफ़्तर या पेमेंट ऐप कभी भी आपसे OTP, UPI PIN, ATM PIN, CVV या पासवर्ड नहीं माँगते।',
    },
    action: {
      en: 'Never share or type your OTP, PIN, or password. Delete the message and do not reply.',
      hi: 'अपना OTP, PIN या पासवर्ड कभी किसी को न बताएँ और न ही कहीं डालें। मैसेज को नज़रअंदाज़ करें।',
    },
    patterns: [
      /\b(otp|one[\s-]?time[\s-]?password|upi[\s-]?pin|mpin|atm[\s-]?pin|cvv|pin\s*number|password|passcode)\b/gi,
      /(share|send|tell|enter|give|verify|confirm|provide).{0,25}(otp|pin|password|cvv|mpin)/gi,
      /(ओटीपी|यूपीआई\s*पिन|एटीएम\s*पिन|पिन\s*नंबर|पिन\s*डाल|पिन\s*बता|पासवर्ड|सीवीवी)/gi,
    ],
  },
  {
    id: 'collect_or_send_to_receive',
    severity: 'high',
    weight: 4,
    title: {
      en: 'Asks you to send money or approve a request to receive money',
      hi: 'पैसे पाने के लिए पैसे भेजने या रिक्वेस्ट मंज़ूर करने को कहा गया है',
    },
    explanation: {
      en: 'You never need to enter your UPI PIN, scan a QR code, or approve a collect request to receive money.',
      hi: 'पैसे प्राप्त करने के लिए आपको कभी भी UPI PIN डालने, QR कोड स्कैन करने या किसी पेमेंट रिक्वेस्ट को मंज़ूर करने की ज़रूरत नहीं होती।',
    },
    action: {
      en: 'Decline the collect request immediately. Do not enter your PIN to receive funds.',
      hi: 'किसी भी पेमेंट रिक्वेस्ट को तुरंत अस्वीकार (Decline) करें। पैसे लेने के लिए कभी PIN न डालें।',
    },
    patterns: [
      /(approve|accept|confirm|click).{0,30}(collect\s*request|payment\s*request|request\s*to\s*receive|mandate)/gi,
      /(pay|send|transfer)\s*(rs\.?|₹|inr)?\s*\d*.{0,30}(to\s*receive|to\s*get|to\s*claim|for\s*refund|cashback)/gi,
      /(enter|put).{0,20}(pin|upi\s*pin).{0,25}(receive|get|credit|claim)/gi,
      /(कलेक्ट\s*रिक्वेस्ट|रिक्वेस्ट\s*स्वीकार|रिक्वेस्ट\s*अप्रूव|पैसे\s*पाने\s*के\s*लिए|रुपये\s*पाने\s*के\s*लिए|रिफंड\s*पाने\s*के\s*लिए).{0,30}(पिन|भेज|मंज़ूर|स्वीकार|पेमेंट)/gi,
      /(पिन\s*डालें|पैसे\s*भेजें).{0,25}(वापस\s*मिल|कैशबैक\s*मिल|पैसे\s*आएँगे|खाते\s*में\s*आ)/gi,
    ],
  },
  {
    id: 'kyc_account_block',
    severity: 'high',
    weight: 4,
    title: {
      en: 'KYC expiration or account-blocking threat',
      hi: 'KYC खत्म होने या खाता बंद करने की धमकी',
    },
    explanation: {
      en: 'Scammers create fear by claiming your bank account, SIM card, or wallet will be blocked unless you update KYC urgently.',
      hi: 'ठग डर पैदा करने के लिए कहते हैं कि KYC अपडेट न करने पर आपका बैंक खाता, सिम या वॉलेट आज ही बंद हो जाएगा।',
    },
    action: {
      en: 'Do not use links or phone numbers from the message. Check your official bank app or visit your branch directly.',
      hi: 'मैसेज में दिए गए लिंक या नंबर पर भरोसा न करें। सीधे अपने बैंक की आधिकारिक ऐप देखें या बैंक शाखा जाएँ।',
    },
    patterns: [
      /\b(kyc|re-?kyc|pan\s*card|aadhaar|sim\s*card)\b.{0,35}\b(expir\w*|suspend\w*|block\w*|deactivat\w*|terminat\w*|pending|incomplete|update\s*now|update\s*immediately|verif\w*)\b/gi,
      /\b(account|bank\s*a\/c|upi|wallet|card|sim)\b.{0,30}\b(will\s*be\s*blocked|blocked\s*today|suspended|frozen|deactivated|closed|stopped)\b/gi,
      /(केवाईसी|खाता\s*बंद|अकाउंट\s*ब्लॉक|सिम\s*बंद|पैन\s*अपडेट|केवाईसी\s*अपडेट|खाता\s*सस्पेंड)/gi,
      /(बैंक\s*खाता|अकाउंट|वॉलेट|सिम).{0,25}(बंद\s*हो\s*जाएगा|ब्लॉक\s*हो\s*जाएगा|निलंबित)/gi,
    ],
  },
  {
    id: 'electricity_disconnection',
    severity: 'high',
    weight: 4,
    title: {
      en: 'Electricity disconnection threat',
      hi: 'बिजली कनेक्शन काटने की धमकी',
    },
    explanation: {
      en: 'Fraudsters send urgent messages warning that power will be cut tonight unless you pay or call a personal mobile number.',
      hi: 'ठग डराने के लिए मैसेज भेजते हैं कि बिल बकाया होने के कारण आज रात बिजली काट दी जाएगी और एक निजी नंबर पर बात करने को कहते हैं।',
    },
    action: {
      en: 'Check your electricity bill only on your official electricity board website or app—never call numbers in such SMS alerts.',
      hi: 'अपना बिजली बिल केवल बिजली विभाग की आधिकारिक वेबसाइट या ऐप पर जाँचें। ऐसे मैसेज में दिए गए नंबर पर कॉल न करें।',
    },
    patterns: [
      /(electricity|power|meter|bijli).{0,35}(disconnect|cut\s*off|will\s*be\s*cut|bill\s*unpaid|not\s*updated|tonight|9\s*:\s*30|9\.30)/gi,
      /(बिजली\s*काट|बिजली\s*कनेक्शन|बिजली\s*बिल\s*बकाया|मीटर\s*कट|बिजली\s*बंद\s*कर\s*दी\s*जाएगी|पावर\s*कट)/gi,
    ],
  },
  {
    id: 'fake_cashback_lottery',
    severity: 'high',
    weight: 4,
    title: {
      en: 'Fake cashback, lottery, or prize claim',
      hi: 'नकली कैशबैक, लॉटरी या इनाम का लालच',
    },
    explanation: {
      en: 'Unexpected prizes, lotteries (like KBC), or large cashback offers are classic traps used to steal money or personal details.',
      hi: 'बिना किसी कारण के बड़ी लॉटरी, इनाम या भारी कैशबैक का लालच देना धोखाधड़ी का आम तरीका है।',
    },
    action: {
      en: 'Ignore unexpected prize or cashback claims and never pay a processing fee or tax to unlock winnings.',
      hi: 'ऐसे किसी भी अनजान इनाम या कैशबैक पर भरोसा न करें और न ही इनाम पाने के नाम पर कोई शुल्क दें।',
    },
    patterns: [
      /\b(congratulations|lottery|jackpot|lucky\s*draw|kbc|bumper\s*prize|won\s*(a\s*)?(prize|cashback|reward|gift|car|iphone)|cashback\s*(of|worth)?\s*(rs\.?|₹)?\s*\d+|claim\s*(your\s*)?(reward|prize|cashback|voucher|bonus))\b/gi,
      /(बधाई\s*हो|लॉटरी|बंपर\s*इनाम|इनाम\s*जीता|कैशबैक\s*जीता|मुफ़्त\s*गिफ्ट|केबीसी|इनाम\s*पाने\s*के\s*लिए|कैशबैक\s*क्लेम)/gi,
    ],
  },
  {
    id: 'family_emergency',
    severity: 'high',
    weight: 4,
    title: {
      en: 'Urgent family emergency money request',
      hi: 'परिवार या रिश्तेदार की झूठी मुसीबत बताकर पैसे माँगना',
    },
    explanation: {
      en: 'Scammers pretend to be a relative or friend in trouble (hospital, accident, lost phone, new number) to rush you into sending money.',
      hi: 'ठग कभी-कभी रिश्तेदार या दोस्त बनकर अस्पताल, दुर्घटना या फोन खराब होने का बहाना बनाते हैं और जल्दी पैसे भेजने को कहते हैं।',
    },
    action: {
      en: 'Pause and call your family member directly on their usual saved phone number before sending a single rupee.',
      hi: 'एक भी रुपया भेजने से पहले रुकें और अपने परिवार के सदस्य को उनके पुराने सेव किए हुए नंबर पर कॉल करके बात करें।',
    },
    patterns: [
      /(hospital|accident|emergency|police\s*station|arrested|lost\s*my\s*phone|phone\s*broken|new\s*number|using\s*friend'?s\s*phone).{0,45}(send\s*money|transfer|urgent|rs\.?|₹|upi|gpay|phonepe|paytm)/gi,
      /(send\s*money|transfer\s*urgent|need\s*money\s*urgently).{0,40}(hospital|accident|emergency|new\s*number)/gi,
      /(अस्पताल|एक्सीडेंट|दुर्घटना|मुसीबत\s*में|फ़ोन\s*टूट|फोन\s*खराब|नया\s*नंबर|पुलिस\s*थाने).{0,45}(पैसे\s*भेज|रुपये\s*भेज|तुरंत\s*भेज|मदद\s*करो|यूपीआई)/gi,
      /(तुरंत\s*पैसे\s*भेज|जल्दी\s*रुपये\s*भेज|अर्जेंट\s*पैसे)/gi,
    ],
  },
  {
    id: 'suspicious_urls_contacts',
    severity: 'medium',
    weight: 2,
    title: {
      en: 'Suspicious link, remote app, or unknown contact instruction',
      hi: 'संदिग्ध लिंक, अनजान ऐप या अनजान नंबर पर संपर्क करने की बात',
    },
    explanation: {
      en: 'Shortened or unfamiliar links, APK downloads, screen-sharing apps (like AnyDesk), or instructions to call personal numbers are common scam tools.',
      hi: 'छोटे या अनजान वेब लिंक, APK फाइल, स्क्रीन-शेयरिंग ऐप (जैसे AnyDesk), या किसी निजी मोबाइल नंबर पर कॉल करने के लिए कहना खतरनाक हो सकता है।',
    },
    action: {
      en: 'Do not tap unfamiliar links, install apps from messages, or call phone numbers listed inside suspicious texts.',
      hi: 'मैसेज में आए किसी भी संदिग्ध लिंक पर क्लिक न करें, कोई अनजान ऐप डाउनलोड न करें और दिए गए नंबर पर कॉल न करें।',
    },
    patterns: [
      /https?:\/\/(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|is\.gd|ow\.ly|shorturl\.at)\/[^\s]+/gi,
      /https?:\/\/[^\s]*\.(?:xyz|top|tk|ml|ga|cf|gq|click|buzz|work|apk)\b[^\s]*/gi,
      /https?:\/\/\d{1,3}(?:\.\d{1,3}){3}[^\s]*/gi,
      /https?:\/\/[^\s]+/gi,
      /\b(anydesk|teamviewer|quicksupport|rustdesk|screen\s*share|\.apk)\b/gi,
      /(call|contact|whatsapp|msg).{0,25}(this\s*number|officer|helpline|customer\s*care|immediately).{0,20}(?:\+?91[\s-]?)?[6-9]\d{9}\b/gi,
      /(इस\s*लिंक\s*पर\s*क्लिक|लिंक\s*खोलें|लिंक\s*दबाएँ|इस\s*नंबर\s*पर\s*कॉल|अधिकारी\s*से\s*बात|व्हाट्सएप\s*करें|ऐप\s*डाउनलोड|एनीडेस्क)/gi,
    ],
  },
  {
    id: 'urgency_pressure',
    severity: 'medium',
    weight: 1,
    title: {
      en: 'High-pressure urgency wording',
      hi: 'जल्दबाज़ी और दबाव डालने वाले शब्द',
    },
    explanation: {
      en: 'Scammers rush you with deadlines like “within 24 hours” or “tonight” so you act without checking with family or your bank.',
      hi: 'ठग “आज रात” या “24 घंटे में” जैसी समय-सीमा देकर दबाव बनाते हैं ताकि आप बिना सोचे-समझे कदम उठा लें।',
    },
    action: {
      en: 'Take a deep breath and pause. Legitimate alerts give you safe, official ways to verify calmly.',
      hi: 'रुकें और जल्दबाज़ी न करें। असली सूचनाओं की जाँच हमेशा आराम से आधिकारिक माध्यम से की जा सकती है।',
    },
    patterns: [
      /\b(within\s*\d+\s*hours?|immediately|urgent\s*action|last\s*warning|final\s*notice|today\s*night|tonight|act\s*now|expire\s*today)\b/gi,
      /(तुरंत\s*कार्रवाई|आखिरी\s*चेतावनी|अंतिम\s*सूचना|आज\s*रात|24\s*घंटे\s*में|अभी\s*करें|जल्दी\s*करें)/gi,
    ],
  },
]

function mergeSpans(rawSpans) {
  if (!rawSpans.length) return []
  const sorted = [...rawSpans].sort((a, b) => a.start - b.start || b.end - a.end)
  const merged = []
  for (const span of sorted) {
    const prev = merged[merged.length - 1]
    if (!prev || span.start >= prev.end) {
      merged.push(span)
    } else if (span.severity === 'high' && prev.severity !== 'high' && span.end > prev.start) {
      if (span.end > prev.end) {
        prev.end = span.end
        prev.text = prev.fullText.slice(prev.start, prev.end)
        prev.severity = 'high'
      }
    } else if (span.end > prev.end) {
      prev.end = span.end
      prev.text = prev.fullText.slice(prev.start, prev.end)
    }
  }
  return merged.map(({ fullText, ...rest }) => rest)
}

export function analyzeMessage(rawText) {
  const text = String(rawText || '')
  if (!text.trim()) {
    return {
      empty: true,
      verdict: 'no_obvious_red_flags',
      score: 0,
      findings: [],
      highlights: [],
      recommendedAction: {
        en: 'Paste a message above to check for common scam signs.',
        hi: 'जाँचने के लिए ऊपर कोई संदेश पेस्ट करें।',
      },
    }
  }

  const findings = []
  const rawSpans = []
  let score = 0

  for (const rule of RULES) {
    const matchedPhrases = new Set()
    let ruleMatched = false

    for (const pattern of rule.patterns) {
      const regex = new RegExp(pattern.source, pattern.flags)
      let match
      while ((match = regex.exec(text)) !== null) {
        if (!match[0]) {
          regex.lastIndex += 1
          continue
        }
        ruleMatched = true
        matchedPhrases.add(match[0].trim())
        rawSpans.push({
          start: match.index,
          end: match.index + match[0].length,
          text: match[0],
          fullText: text,
          ruleId: rule.id,
          severity: rule.severity,
        })
      }
    }

    if (ruleMatched) {
      score += rule.weight
      findings.push({
        id: rule.id,
        severity: rule.severity,
        title: rule.title,
        explanation: rule.explanation,
        action: rule.action,
        matchedPhrases: Array.from(matchedPhrases),
      })
    }
  }

  const hasHighRisk = findings.some((f) => f.severity === 'high')
  let verdict = 'no_obvious_red_flags'

  if ((hasHighRisk && score >= 4) || findings.filter((f) => f.severity === 'high').length >= 2 || score >= 5) {
    verdict = 'likely_scam'
  } else if (score >= 2 || findings.length > 0) {
    verdict = 'be_careful'
  }

  const highlights = mergeSpans(rawSpans)

  const recommendedAction =
    verdict === 'likely_scam'
      ? {
          en: 'Do not click any link, call any number in the message, send money, or share an OTP/PIN. Delete or block the sender, and verify only through your official bank or service app.',
          hi: 'किसी लिंक पर क्लिक न करें, मैसेज में दिए नंबर पर कॉल न करें, पैसे न भेजें और OTP/PIN न बताएँ। इस संदेश को अनदेखा करें या ब्लॉक करें, और केवल आधिकारिक ऐप या बैंक से जाँच करें।',
        }
      : verdict === 'be_careful'
        ? {
            en: 'Pause before taking any action. Verify independently using a saved trusted phone number or official app—never rush.',
            hi: 'कोई भी कदम उठाने से पहले रुकें। किसी भी बात की पुष्टि पहले से सेव किए गए भरोसेमंद नंबर या आधिकारिक ऐप से करें।',
          }
        : {
            en: 'No common scam phrases were matched, but always check who sent the message and never share OTPs, PINs, or money if asked later.',
            hi: 'इस संदेश में आम धोखाधड़ी के संकेत नहीं मिले, फिर भी भेजने वाले की पहचान पक्की करें और कभी OTP, PIN या पैसे न दें।',
          }

  return {
    empty: false,
    verdict,
    score,
    findings,
    highlights,
    recommendedAction,
  }
}
