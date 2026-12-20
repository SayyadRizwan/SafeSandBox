const L = (en, hi) => ({ en, hi })
const option = (id, text, safe, reaction, tip, next = null) => ({ id, text: L(...text), safe, reaction: L(...reaction), tip: L(...tip), next })
const question = (prompt, options) => ({ prompt: L(...prompt), options })

export const scenarios = [
  {
    id: 'kyc', icon: 'ShieldAlert', duration: 4, level: 'beginner', startQuestion: 'message',
    title: L('The urgent KYC message', 'KYC का डर दिखाने वाला संदेश'), tag: L('Fake KYC', 'Fake KYC'),
    summary: L('Spot threats that push you to open a suspicious link.', 'डर दिखाकर link खुलवाने वाले संदेश पहचानें।'),
    intro: L('A text arrives saying your bank account will be blocked tonight unless you update KYC through its link.', 'आपको message आता है: “आज रात आपका bank account बंद हो जाएगा। इस link से अभी KYC करें।”'),
    takeaway: L('Open your bank app yourself or call the number printed on your card. Never use a link from a threatening message.', 'Bank का app खुद खोलें या card पर दिए नंबर पर call करें। धमकी वाले message का link न खोलें।'),
    questions: {
      message: question(['What would you do first?', 'आप सबसे पहले क्या करेंगे?'], [
        option('check', ['Ignore the link and check through my bank’s official app or number.', 'Link नहीं खोलूँगा। Bank के official app या नंबर से check करूँगा।'], true, ['Good choice. You’re checking with the bank directly.', 'अच्छा किया। आप सीधे bank से जाँच रहे हैं।'], ['Use the number on your bank card or statement, not the message.', 'Bank card या statement पर दिया नंबर ही इस्तेमाल करें।'], 'official-check'),
        option('tap', ['Tap the link quickly so my account is not blocked.', 'Account बंद न हो, इसलिए जल्दी से link खोलूँगा।'], false, ['That message is using fear to hurry you. A link can open a fake page.', 'यह message डराकर जल्दी करवा रहा है। Link से fake page खुल सकता है।'], ['Close the link. Open your bank app yourself to check.', 'Link बंद करें। जाँचने के लिए bank का app खुद खोलें।'], 'link-warning'),
        option('reply', ['Reply to the message and share the details it asks for.', 'Message का जवाब देकर माँगी गई जानकारी भेज दूँगा।'], false, ['A real bank should not ask you to share account details through a random message.', 'Bank किसी अनजान message में account की जानकारी नहीं माँगता।'], ['Do not reply. Verify the alert using an official bank channel.', 'जवाब न दें। Bank के official तरीके से जाँचें।'], 'link-warning'),
      ]),
      'official-check': question(['The official app shows no KYC alert. What now?', 'Official app में KYC का कोई alert नहीं है। अब क्या करेंगे?'], [
        option('stay-official', ['Trust the app and call the official number if I still have a concern.', 'App की बात मानूँगा। फिर भी चिंता हो तो official नंबर पर call करूँगा।'], true, ['Exactly. You checked through a channel you opened yourself.', 'बिल्कुल। आपने खुद official तरीका खोलकर जाँच की।'], ['Keep using the bank app or card number for future checks.', 'आगे भी जाँच के लिए bank app या card का नंबर इस्तेमाल करें।']),
        option('open-anyway', ['Open the message link too, just to be sure.', 'पक्का करने के लिए message वाला link भी खोलूँगा।'], false, ['That extra link is not needed and could still be fake.', 'उस link की ज़रूरत नहीं है। वह fake हो सकता है।'], ['Ignore the message link and delete the message.', 'Message का link छोड़ें और message मिटा दें।']),
      ]),
      'link-warning': question(['The page asks for your account details and OTP. What should you do?', 'Page account की जानकारी और OTP माँग रहा है। आप क्या करेंगे?'], [
        option('close-call', ['Close it and call my bank using its official number.', 'Page बंद करूँगा और bank के official नंबर पर call करूँगा।'], true, ['Good save. An unexpected page asking for OTP is a warning sign.', 'अच्छा किया। अनजान page पर OTP माँगना खतरे की निशानी है।'], ['Never share an OTP. If you entered anything, call your bank now.', 'OTP कभी न बताएं। कुछ भर दिया हो तो अभी bank को call करें।']),
        option('enter-otp', ['Enter the OTP to finish the KYC update.', 'KYC पूरी करने के लिए OTP डाल दूँगा।'], false, ['An OTP can let someone access or approve something using your account.', 'OTP से कोई आपके account में कुछ कर या मंज़ूर कर सकता है।'], ['Close the page. Call your bank through its official number.', 'Page बंद करें। Bank के official नंबर से call करें।']),
      ]),
    },
  },
  {
    id: 'collect', icon: 'ArrowDownLeft', duration: 4, level: 'beginner', startQuestion: 'request',
    title: L('A request to “receive” money', 'पैसे लेने के नाम पर आया request'), tag: L('UPI collect request', 'UPI collect request'),
    summary: L('Learn what an unexpected collect request can do.', 'जानें कि अनजान collect request से पैसे कट सकते हैं।'),
    intro: L('A stranger says they are sending you money. A collect request appears and they ask for your UPI PIN to receive it.', 'एक अनजान व्यक्ति कहता है कि वह पैसे भेज रहा है। आपके पास collect request आता है और वह पैसे लेने के लिए UPI PIN माँगता है।'),
    takeaway: L('Receiving money does not require your UPI PIN. Approving a collect request may debit your account.', 'पैसे लेने के लिए UPI PIN नहीं लगता। Collect request मंज़ूर करने से आपके खाते से पैसे कट सकते हैं।'),
    questions: {
      request: question(['What would you do with the request?', 'आप इस request का क्या करेंगे?'], [
        option('decline', ['Decline it. Receiving money does not need my PIN.', 'इसे मना करूँगा। पैसे लेने के लिए PIN नहीं लगता।'], true, ['Right. A PIN is for approving a payment, not receiving money.', 'सही। PIN पैसे भेजने की मंज़ूरी के लिए है, लेने के लिए नहीं।'], ['Do not approve a collect request you were not expecting.', 'जिस collect request का इंतज़ार न हो, उसे मंज़ूर न करें।'], 'declined-request'),
        option('approve', ['Approve it and enter my PIN to get the money.', 'पैसे लेने के लिए मंज़ूर करके PIN डालूँगा।'], false, ['Approving this request can send money out of your account.', 'इसे मंज़ूर करने से आपके account से पैसे जा सकते हैं।'], ['Cancel the request. Never enter a PIN to receive money.', 'Request रद्द करें। पैसे लेने के लिए PIN न डालें।'], 'pin-screen'),
        option('share-pin', ['Tell the stranger my PIN so they can help.', 'मदद के लिए अपना PIN उन्हें बता दूँगा।'], false, ['A UPI PIN is private. No helper needs to know it.', 'UPI PIN निजी होता है। किसी helper को यह नहीं चाहिए।'], ['Never tell anyone your PIN, even if they say they are helping.', 'कोई मदद का कहे तब भी PIN न बताएं।'], 'pin-screen'),
      ]),
      'declined-request': question(['They ask you to try a new request and say it is the only way to send money. What now?', 'वे कहते हैं कि पैसे भेजने का यही तरीका है और नया request भेजते हैं। अब क्या करेंगे?'], [
        option('keep-declined', ['Decline again and check my balance in my own bank app.', 'फिर से मना करूँगा और अपने bank app में balance देखूँगा।'], true, ['Good. You checked your account yourself and kept control.', 'अच्छा। आपने खुद account check किया और नियंत्रण अपने पास रखा।'], ['Ignore repeat requests from strangers.', 'अनजान व्यक्ति के बार-बार request को नज़रअंदाज़ करें।']),
        option('accept-again', ['Accept the new request to see what happens.', 'देखने के लिए नया request मंज़ूर कर लूँगा।'], false, ['Testing an unknown request can still approve a debit.', 'अनजान request आज़माने से भी पैसे कट सकते हैं।'], ['Decline it. Check incoming money only in your bank app.', 'इसे मना करें। आए हुए पैसे bank app में जाँचें।']),
      ]),
      'pin-screen': question(['The screen asks for your UPI PIN to “unlock” the incoming money. What now?', 'पैसे “पाने” के लिए screen UPI PIN डालने को कहती है। अब क्या करेंगे?'], [
        option('cancel', ['Cancel and close the request.', 'रद्द करके request बंद करूँगा।'], true, ['Yes. An incoming payment never needs you to enter a UPI PIN.', 'हाँ। पैसे आने पर UPI PIN डालने की ज़रूरत नहीं होती।'], ['If unsure, open your bank app yourself and check the balance.', 'शक हो तो bank app खुद खोलकर balance देखें।']),
        option('enter-pin', ['Enter the PIN because the screen says the money is waiting.', 'Screen कहती है पैसे रुके हैं, इसलिए PIN डाल दूँगा।'], false, ['That can approve money going out. Cancel the request.', 'इससे पैसे बाहर जा सकते हैं। Request रद्द करें।'], ['Never enter a PIN to receive money.', 'पैसे लेने के लिए PIN कभी न डालें।']),
      ]),
    },
  },
  {
    id: 'cashback', icon: 'Gift', duration: 4, level: 'beginner', startQuestion: 'reward',
    title: L('A surprise cashback reward', 'अचानक मिला Cashback इनाम'), tag: L('Fake reward', 'Fake reward'),
    summary: L('Spot prize messages that ask you to scan or share a PIN.', 'ऐसे इनाम पहचानें जो QR scan या PIN माँगते हैं।'),
    intro: L('A message says you won ₹2,000 cashback. It asks you to scan a QR code or enter your UPI PIN to claim it.', 'Message कहता है कि आपने ₹2,000 Cashback जीता है। इनाम लेने के लिए QR Code scan करने या UPI PIN डालने को कहता है।'),
    takeaway: L('A QR code or UPI PIN can be used to pay. You never need a PIN to receive a reward.', 'QR Code और UPI PIN से पैसे भेजे जा सकते हैं। इनाम लेने के लिए PIN नहीं लगता।'),
    questions: {
      reward: question(['What would you do with the offer?', 'आप इस offer के साथ क्या करेंगे?'], [
        option('check-app', ['Ignore the message and check offers in the official app.', 'Message छोड़कर official app में offer check करूँगा।'], true, ['That is safer. You are checking without trusting the surprise message.', 'यह ज़्यादा सुरक्षित है। आपने अनजान message पर भरोसा नहीं किया।'], ['A real reward should not ask you to pay a fee or share a PIN.', 'असली इनाम के लिए शुल्क या PIN नहीं माँगा जाता।'], 'official-offer'),
        option('scan', ['Scan the QR code so the reward can reach me.', 'इनाम पाने के लिए QR Code scan करूँगा।'], false, ['Scanning a QR code can open a payment step or send money.', 'QR Code scan करने पर payment खुल सकता है या पैसे जा सकते हैं।'], ['Do not scan unexpected reward codes.', 'अनजान इनाम वाला QR Code scan न करें।'], 'qr-payment'),
        option('pin', ['Enter my PIN to collect the cashback.', 'Cashback लेने के लिए PIN डालूँगा।'], false, ['A PIN approves a payment. It is not needed to receive money.', 'PIN से payment मंज़ूर होता है। पैसे लेने के लिए इसकी ज़रूरत नहीं।'], ['Never enter your UPI PIN to receive cashback.', 'Cashback पाने के लिए UPI PIN न डालें।'], 'qr-payment'),
      ]),
      'official-offer': question(['The official app shows no such reward. What next?', 'Official app में ऐसा कोई इनाम नहीं दिखता। अब क्या करेंगे?'], [
        option('leave-offer', ['Ignore the message and delete it.', 'Message छोड़कर मिटा दूँगा।'], true, ['Good. You checked the official app and found no offer.', 'अच्छा। आपने official app में जाँच की और offer नहीं मिला।'], ['Do not click the message link or reply to claim the reward.', 'इनाम लेने के लिए message का link न खोलें और जवाब न दें।']),
        option('reply-offer', ['Reply and ask the sender to prove it is real.', 'जवाब देकर उनसे असली होने का सबूत माँगूँगा।'], false, ['Replying tells the sender your number is active. You do not need to engage.', 'जवाब देने से उन्हें पता चलेगा कि आपका नंबर चालू है। बात करने की ज़रूरत नहीं।'], ['Delete it and check offers only in the official app.', 'Message मिटाएँ और offer official app में ही देखें।']),
      ]),
      'qr-payment': question(['The next screen asks you to approve a payment or enter a PIN. What now?', 'अगली screen payment मंज़ूर करने या PIN डालने को कहती है। अब क्या करेंगे?'], [
        option('stop-payment', ['Stop and close it. I do not pay to receive a reward.', 'रुककर बंद करूँगा। इनाम लेने के लिए पैसे नहीं दूँगा।'], true, ['Exactly. You stopped before approving a payment.', 'बिल्कुल। आपने payment मंज़ूर करने से पहले रोक दिया।'], ['Receiving money does not require your UPI PIN.', 'पैसे पाने के लिए UPI PIN नहीं लगता।']),
        option('approve-payment', ['Approve it because I expect cashback.', 'Cashback की उम्मीद में मंज़ूर कर दूँगा।'], false, ['That may send money from your account. Cancel it.', 'इससे आपके खाते से पैसे जा सकते हैं। इसे रद्द करें।'], ['Never approve a payment to receive a prize.', 'इनाम पाने के लिए payment मंज़ूर न करें।']),
      ]),
    },
  },
  {
    id: 'screen-share', icon: 'MonitorSmartphone', duration: 5, level: 'intermediate', startQuestion: 'caller',
    title: L('A screen-sharing request', 'Screen Sharing करने को कहा'), tag: L('Remote access scam', 'Screen Sharing scam'),
    summary: L('Protect your screen, messages and payment apps from remote access.', 'दूसरों को आपकी screen और payment app देखने से रोकें।'),
    intro: L('A caller says they are customer support. They ask you to install a Screen Sharing app to fix a payment problem.', 'एक caller खुद को customer support बताता है। Payment की दिक्कत ठीक करने के लिए Screen Sharing app install करने को कहता है।'),
    takeaway: L('Never install a screen-sharing app or share your screen because an unexpected caller asks. Contact support through the official app.', 'अनजान caller के कहने पर Screen Sharing app install न करें और screen share न करें। Official app से support लें।'),
    questions: {
      caller: question(['What would you do?', 'आप क्या करेंगे?'], [
        option('hang-up', ['End the call and contact support through the official app.', 'Call काट दूँगा और official app से support लूँगा।'], true, ['Good. You chose a support channel you opened yourself.', 'अच्छा। आपने खुद official support का रास्ता चुना।'], ['A real support agent should not need to see your payment screen.', 'असली support को आपकी payment screen देखने की ज़रूरत नहीं।'], 'safe-followup'),
        option('install', ['Install the app so the caller can guide me.', 'Caller की मदद के लिए app install करूँगा।'], false, ['Remote access can let someone see your screen or control your phone.', 'Remote access से कोई आपकी screen देख या phone चला सकता है।'], ['Do not install apps sent by a caller. End the call.', 'Caller के कहने पर app install न करें। Call काट दें।'], 'access-followup'),
        option('share-code', ['Share the code shown in the app so they can connect.', 'जुड़ने के लिए app में दिखा code बता दूँगा।'], false, ['That code may give the caller access to your screen.', 'वह code caller को आपकी screen तक पहुँच दे सकता है।'], ['Never share screen access codes or OTPs.', 'Screen access code या OTP कभी न बताएं।'], 'access-followup'),
      ]),
      'safe-followup': question(['Support asks you to read out an OTP to confirm your account. What now?', 'Support account check करने के लिए OTP बताने को कहता है। अब क्या करेंगे?'], [
        option('refuse-otp', ['Refuse and end the conversation.', 'मना करके बात बंद कर दूँगा।'], true, ['Right. Customer support does not need your OTP or PIN.', 'सही। Customer support को आपका OTP या PIN नहीं चाहिए।'], ['Call the number listed in the official app if you need help.', 'मदद चाहिए तो official app में दिया नंबर call करें।']),
        option('read-otp', ['Read it out because they say it is for safety.', 'वे safety के लिए कह रहे हैं, इसलिए OTP बता दूँगा।'], false, ['An OTP can let someone approve an action on your account.', 'OTP से कोई आपके account में काम मंज़ूर कर सकता है।'], ['Do not share the OTP. End the call and contact official support.', 'OTP न बताएं। Call काटकर official support से बात करें।']),
      ]),
      'access-followup': question(['The app asks you to allow screen recording or accessibility access. What now?', 'App screen recording या accessibility की अनुमति माँगता है। अब क्या करेंगे?'], [
        option('deny-access', ['Deny access, close the app and uninstall it.', 'मना करूँगा, app बंद करूँगा और हटा दूँगा।'], true, ['Good. You stopped remote access before sharing more.', 'अच्छा। आपने और जानकारी देने से पहले remote access रोक दिया।'], ['If you already shared access, contact your bank using its official number.', 'पहले access दे दिया हो तो bank के official नंबर पर call करें।']),
        option('allow-access', ['Allow it so they can finish the support check.', 'जाँच पूरी करने के लिए अनुमति दे दूँगा।'], false, ['That may expose messages, codes or payment screens. Do not allow it.', 'इससे message, code या payment screen दिख सकती है। अनुमति न दें।'], ['Close the app and contact official support yourself.', 'App बंद करें और official support से खुद संपर्क करें।']),
      ]),
    },
  },
  {
    id: 'fake-support', icon: 'Headset', duration: 4, level: 'beginner', startQuestion: 'number',
    title: L('A fake customer-care number', 'नकली Customer Care नंबर'), tag: L('Fake customer care', 'Fake customer care'),
    summary: L('Find support numbers safely and avoid fake helpers.', 'सही support नंबर ढूँढें और नकली helper से बचें।'),
    intro: L('You search online for a payment app’s support number. A number at the top says “instant help”.', 'आप payment app का support नंबर online खोजते हैं। सबसे ऊपर एक नंबर “तुरंत मदद” का वादा करता है।'),
    takeaway: L('Find customer care in the official app or on the company’s official website. Never share OTPs or PINs with support.', 'Customer Care का नंबर official app या website से लें। Support को OTP या PIN कभी न बताएं।'),
    questions: {
      number: question(['How will you find the right number?', 'सही नंबर कैसे ढूँढेंगे?'], [
        option('official-number', ['Open the app or website myself and use the listed help number.', 'App या website खुद खोलकर वहाँ दिया help नंबर लूँगा।'], true, ['That’s the safest way to find support.', 'Support नंबर पाने का यह सुरक्षित तरीका है।'], ['Do not trust sponsored results or numbers in random posts.', 'Ad वाले result या अनजान post के नंबर पर भरोसा न करें।'], 'official-support'),
        option('search-number', ['Call the first number shown in search results.', 'Search में सबसे पहले दिखे नंबर पर call करूँगा।'], false, ['A search result can show a fake number made to look official.', 'Search में दिखा नंबर fake भी हो सकता है।'], ['Check the app or official website for the number.', 'नंबर app या official website पर जाँचें।'], 'fake-agent'),
        option('ask-online', ['Message a stranger online who says they can help.', 'Online मदद का दावा करने वाले अनजान व्यक्ति को message करूँगा।'], false, ['A stranger may ask for your PIN, OTP or screen access.', 'अनजान व्यक्ति PIN, OTP या screen access माँग सकता है।'], ['Use the official app’s help section instead.', 'इसके बजाय official app का help section खोलें।'], 'fake-agent'),
      ]),
      'official-support': question(['The agent asks for your UPI PIN to “check” the problem. What now?', 'Agent समस्या “जाँचने” के लिए UPI PIN माँगता है। अब क्या करेंगे?'], [
        option('refuse-pin', ['Refuse. Support does not need my PIN.', 'मना करूँगा। Support को मेरा PIN नहीं चाहिए।'], true, ['Correct. Keep your PIN private, even on an official call.', 'सही। Official call पर भी PIN निजी रखें।'], ['Never tell anyone your UPI PIN or OTP.', 'किसी को UPI PIN या OTP न बताएं।']),
        option('give-pin', ['Share it because I called the official number.', 'Official नंबर पर call किया है, इसलिए बता दूँगा।'], false, ['Your PIN stays private, even when you contact real support.', 'असली support से बात करते समय भी PIN निजी रहता है।'], ['End the call if anyone asks for your PIN.', 'कोई PIN माँगे तो call बंद करें।']),
      ]),
      'fake-agent': question(['The person asks for an OTP and offers to fix your account. What now?', 'वह व्यक्ति OTP माँगता है और account ठीक करने का वादा करता है। अब क्या करेंगे?'], [
        option('end-fake-call', ['End the call and report the number in the official app.', 'Call काटकर official app में नंबर report करूँगा।'], true, ['Good. You stopped before sharing a code.', 'अच्छा। आपने code बताने से पहले बात रोक दी।'], ['Get support numbers only from the official app or website.', 'Support नंबर official app या website से ही लें।']),
        option('share-fake-otp', ['Share the OTP so the person can verify me.', 'पहचान जाँचने के लिए OTP बता दूँगा।'], false, ['An OTP may allow access or a payment approval.', 'OTP से account खुल सकता है या payment मंज़ूर हो सकता है।'], ['Never share an OTP. Contact official support yourself.', 'OTP न बताएं। Official support से खुद बात करें।']),
      ]),
    },
  },
  {
    id: 'utility-warning', icon: 'Zap', duration: 4, level: 'beginner', startQuestion: 'bill-message',
    title: L('An electricity disconnection threat', 'बिजली काटने की धमकी'), tag: L('Fake utility warning', 'Fake bill warning'),
    summary: L('Pause when a caller demands an urgent bill payment.', 'तुरंत bill भरने के दबाव में रुककर जाँचें।'),
    intro: L('A caller says your electricity will be disconnected in an hour unless you pay through a link or QR code.', 'एक caller कहता है कि एक घंटे में बिजली काट दी जाएगी। वह link या QR Code से तुरंत पैसे माँगता है।'),
    takeaway: L('Check your bill in the official utility app or on the printed bill. Do not pay through an unexpected call link.', 'Bill official utility app या छपे हुए bill में देखें। अनजान call के link से payment न करें।'),
    questions: {
      'bill-message': question(['What would you do first?', 'आप सबसे पहले क्या करेंगे?'], [
        option('check-bill', ['Open my electricity provider’s official app and check the bill.', 'बिजली कंपनी का official app खोलकर bill check करूँगा।'], true, ['Good. You checked the bill in a channel you know.', 'अच्छा। आपने अपने जाने-पहचाने तरीके से bill जाँचा।'], ['Use the app or number printed on your bill.', 'Bill पर दिए app या नंबर का इस्तेमाल करें।'], 'real-bill'),
        option('pay-caller', ['Pay through the caller’s link so the power stays on.', 'बिजली चालू रखने के लिए caller के link से भर दूँगा।'], false, ['The caller may be using urgency to take your money.', 'Caller पैसे लेने के लिए जल्दी का दबाव बना सकता है।'], ['Do not use their link. Check your official bill first.', 'उसका link न खोलें। पहले official bill देखें।'], 'payment-link'),
        option('call-number', ['Call the number they texted me to confirm.', 'पुष्टि के लिए उनके भेजे नंबर पर call करूँगा।'], false, ['That number may belong to the same scammer.', 'वह नंबर भी उसी धोखेबाज़ का हो सकता है।'], ['Use the number printed on your bill or official website.', 'Bill या official website पर दिया नंबर लें।'], 'payment-link'),
      ]),
      'real-bill': question(['The official app shows no overdue bill. What now?', 'Official app में कोई बकाया bill नहीं है। अब क्या करेंगे?'], [
        option('ignore-threat', ['Ignore the caller and use the official app if I want to check again.', 'Caller की बात छोड़ूँगा। फिर जाँचनी हो तो official app देखूँगा।'], true, ['That’s right. The official account shows the bill status.', 'सही। Bill की स्थिति official account में दिखती है।'], ['A real bill can be checked without paying a caller.', 'Bill जाँचने के लिए caller को पैसे देने की ज़रूरत नहीं।']),
        option('still-pay', ['Pay a small amount just in case.', 'सावधानी के लिए थोड़ा पैसा भेज दूँगा।'], false, ['Even a small payment can go to the scammer.', 'छोटी payment भी धोखेबाज़ तक जा सकती है।'], ['Do not pay through a caller. Check your official bill only.', 'Caller को पैसे न भेजें। Official bill में ही जाँचें।']),
      ]),
      'payment-link': question(['The link asks for a UPI PIN to “prevent disconnection”. What now?', 'Link “बिजली कटने से रोकने” के लिए UPI PIN माँगता है। अब क्या करेंगे?'], [
        option('close-link', ['Close it and call the provider using the number on my bill.', 'बंद करके bill पर दिए नंबर से provider को call करूँगा।'], true, ['Good. An electricity bill does not need your UPI PIN over a link.', 'अच्छा। Bill link पर UPI PIN देने की ज़रूरत नहीं।'], ['Check and pay bills inside the official utility app.', 'Bill official utility app में ही देखें और भरें।']),
        option('enter-pin-bill', ['Enter the PIN quickly so the power is not cut.', 'बिजली न कटे इसलिए जल्दी से PIN डाल दूँगा।'], false, ['That could approve a payment to someone else.', 'इससे किसी और को payment जा सकती है।'], ['Cancel and verify the bill through the official app.', 'रद्द करें और official app में bill जाँचें।']),
      ]),
    },
  },
  {
    id: 'family-emergency', icon: 'PhoneCall', duration: 5, level: 'intermediate', startQuestion: 'urgent-call',
    title: L('A family emergency call', 'घर में मुसीबत का नकली call'), tag: L('Impersonation scam', 'रिश्तेदार बनकर धोखा'),
    summary: L('Verify an urgent money request before sending anything.', 'पैसे भेजने से पहले रिश्तेदार से खुद बात करें।'),
    intro: L('Someone calls from an unknown number, says they are a relative in trouble and asks you to send money right away.', 'अनजान नंबर से call आता है। व्यक्ति खुद को रिश्तेदार बताकर मुसीबत में होने और तुरंत पैसे माँगने की बात करता है।'),
    takeaway: L('Pause and call your relative on the number you already know. A real emergency can wait for a quick identity check.', 'रुकें और रिश्तेदार के जाने-पहचाने नंबर पर call करें। पैसे भेजने से पहले पहचान जाँच लें।'),
    questions: {
      'urgent-call': question(['What should you do before sending money?', 'पैसे भेजने से पहले आप क्या करेंगे?'], [
        option('known-number', ['Call my relative using the number saved in my phone.', 'Phone में सेव रिश्तेदार के नंबर पर call करूँगा।'], true, ['Good. You are checking with the person directly.', 'अच्छा। आपने रिश्तेदार से सीधे बात करके जाँचा।'], ['Do not call back on the unknown number they gave you.', 'उनके बताए अनजान नंबर पर वापस call न करें।'], 'relative-check'),
        option('send-fast', ['Send the money quickly because they sound scared.', 'वे घबराए लग रहे हैं, इसलिए जल्दी पैसे भेज दूँगा।'], false, ['Scammers use fear to stop you checking who they are.', 'धोखेबाज़ पहचान जाँचने से रोकने के लिए डराते हैं।'], ['Pause and call the saved number first.', 'रुकें और पहले सेव नंबर पर call करें।'], 'new-number'),
        option('call-new', ['Call the new number they texted to confirm.', 'पुष्टि के लिए उनका भेजा नया नंबर call करूँगा।'], false, ['That number may reach the same person who called you.', 'उस नंबर पर वही व्यक्ति मिल सकता है जिसने call किया।'], ['Use a number you already had saved.', 'पहले से सेव नंबर का इस्तेमाल करें।'], 'new-number'),
      ]),
      'relative-check': question(['Your relative does not answer. What next?', 'रिश्तेदार phone नहीं उठा रहे। अब क्या करेंगे?'], [
        option('check-family', ['Call another family member using a known number.', 'किसी दूसरे परिवार वाले के जाने-पहचाने नंबर पर call करूँगा।'], true, ['That gives you another way to check before acting.', 'इससे कदम उठाने से पहले एक और तरीके से जाँच हो जाएगी।'], ['Take a moment to confirm before sending money.', 'पैसे भेजने से पहले पहचान पक्की करने का समय लें।']),
        option('send-anyway', ['Send the money because they may be busy.', 'वे व्यस्त होंगे, इसलिए पैसे भेज दूँगा।'], false, ['Do not send money until you have checked who asked.', 'माँगने वाले की पहचान जाँचे बिना पैसे न भेजें।'], ['Call another trusted relative first.', 'पहले किसी दूसरे भरोसेमंद रिश्तेदार को call करें।']),
      ]),
      'new-number': question(['The caller says there is no time and asks you not to tell anyone. What now?', 'Caller कहता है कि समय नहीं है और किसी को बताने से मना करता है। अब क्या करेंगे?'], [
        option('pause-verify', ['Pause and check with my relative or another family member.', 'रुककर रिश्तेदार या परिवार के किसी और व्यक्ति से जाँचूँगा।'], true, ['Good. Pressure and secrecy are reasons to pause and verify.', 'अच्छा। जल्दी और चुप रहने का दबाव हो तो रुककर जाँचें।'], ['Use a saved number you already trust.', 'पहले से भरोसेमंद सेव नंबर पर call करें।']),
        option('send-secret', ['Send it quietly so I do not delay help.', 'मदद में देर न हो, इसलिए चुपचाप भेज दूँगा।'], false, ['The secrecy and hurry are warning signs. Verify first.', 'चुप रहने और जल्दी का दबाव खतरे की निशानी है। पहले जाँचें।'], ['Do not transfer until you confirm the request.', 'माँग की पुष्टि किए बिना पैसे न भेजें।']),
      ]),
    },
  },
  {
    id: 'fake-donation', icon: 'HeartHandshake', duration: 5, level: 'intermediate', startQuestion: 'donation',
    title: L('An urgent donation request', 'तुरंत मदद के नाम पर donation'), tag: L('Fake charity request', 'Fake donation'),
    summary: L('Check an organisation before scanning a QR code or paying.', 'QR Code scan या payment से पहले संस्था की जाँच करें।'),
    intro: L('A stranger shares a donation link and QR code, saying a family needs money today. You have not heard of the organisation.', 'एक अनजान व्यक्ति donation link और QR Code भेजकर कहता है कि एक परिवार को आज ही मदद चाहिए। आपने संस्था का नाम पहले नहीं सुना।'),
    takeaway: L('Check the organisation using an official website or trusted source. Before confirming, check the recipient name and amount.', 'Official website या भरोसेमंद जगह से संस्था जाँचें। Payment से पहले पाने वाले का नाम और राशि देखें।'),
    questions: {
      donation: question(['What would you do before donating?', 'Donation देने से पहले आप क्या करेंगे?'], [
        option('verify-charity', ['Check the organisation through its official website or a trusted source.', 'संस्था की official website या भरोसेमंद जगह से जाँचूँगा।'], true, ['That helps you make sure the request is real.', 'इससे आप जाँच पाएँगे कि माँग असली है।'], ['Do not let urgency replace a quick check.', 'जल्दी के दबाव में जाँच करना न छोड़ें।'], 'verified-org'),
        option('scan-qr', ['Scan the QR code because the cause sounds urgent.', 'माँग ज़रूरी लगती है, इसलिए QR Code scan करूँगा।'], false, ['A QR code can send money to a person you have not verified.', 'QR Code से ऐसे व्यक्ति को पैसे जा सकते हैं जिसकी आपने जाँच नहीं की।'], ['Check who will receive the money before paying.', 'पैसे देने से पहले जाँचें कि वे किसे मिलेंगे।'], 'payment-check'),
        option('click-donate', ['Open the link and pay whatever it suggests.', 'Link खोलकर जितना कहे उतना भेज दूँगा।'], false, ['The link may not belong to a real charity.', 'Link किसी असली संस्था का न हो सकता है।'], ['Verify the organisation independently first.', 'पहले अपने तरीके से संस्था की जाँच करें।'], 'payment-check'),
      ]),
      'verified-org': question(['The organisation checks out. What should you check before confirming?', 'संस्था की जाँच हो गई। Confirm करने से पहले क्या देखेंगे?'], [
        option('check-recipient', ['Check the recipient name and amount on the payment screen.', 'Payment screen पर पाने वाले का नाम और राशि देखूँगा।'], true, ['Exactly. Confirm only after the name and amount look right.', 'बिल्कुल। नाम और राशि सही हों तभी confirm करें।'], ['Stop if the QR name does not match the organisation.', 'QR पर नाम संस्था से मेल न खाए तो रुकें।']),
        option('confirm-blind', ['Confirm quickly so the donation is not late.', 'देर न हो इसलिए जल्दी confirm कर दूँगा।'], false, ['Take a moment to check where the money is going.', 'पैसे कहाँ जा रहे हैं, यह देखने के लिए थोड़ा रुकें।'], ['Check the recipient name and amount first.', 'पहले पाने वाले का नाम और राशि देखें।']),
      ]),
      'payment-check': question(['The payment screen shows a personal name you do not recognise. What now?', 'Payment screen पर अनजान व्यक्ति का नाम दिखता है। अब क्या करेंगे?'], [
        option('cancel-donation', ['Cancel and verify the QR code with the organisation.', 'रद्द करके संस्था से QR Code की पुष्टि करूँगा।'], true, ['Good catch. Do not pay if the recipient does not match.', 'अच्छा पकड़ा। पाने वाले का नाम न मिले तो पैसे न भेजें।'], ['Verify the official payment details before donating.', 'Donation से पहले official payment जानकारी जाँचें।']),
        option('pay-unknown', ['Pay anyway because the caller said it is for charity.', 'Caller ने charity कहा है, इसलिए भेज दूँगा।'], false, ['A charity label does not confirm who will receive your money.', 'Charity कहने से यह पक्का नहीं होता कि पैसे सही संस्था को मिलेंगे।'], ['Cancel and check the recipient independently.', 'रद्द करें और पाने वाले की खुद जाँच करें।']),
      ]),
    },
  },
]
