import { useLanguage as useI18nLanguage } from './i18n/useLanguage.js'

/**
 * English source strings are the lookup keys. Anything missing falls back to
 * English, so a half-translated screen never loses information.
 */
export const hindi = {
  // Chrome
  'Main navigation': 'मुख्य नेविगेशन',
  'Mobile navigation': 'मोबाइल नेविगेशन',
  'Main menu': 'मुख्य मेन्यू',
  'Papers Ready, home': 'Papers Ready, होम',
  'Open menu': 'मेन्यू खोलें',
  'Close menu': 'मेन्यू बंद करें',
  Language: 'भाषा',
  Home: 'होम',
  Services: 'सेवाएँ',
  'How it works': 'यह कैसे काम करता है',
  Sources: 'स्रोत',
  About: 'परिचय',
  Learn: 'जानें',
  Legal: 'कानूनी',
  'Privacy and disclaimer': 'गोपनीयता और अस्वीकरण',
  Privacy: 'गोपनीयता',
  Read: 'पढ़ें',
  See: 'देखें',
  GitHub: 'GitHub',

  // Footer
  'Answer a few questions and get the exact document checklist for Indian government services.':
    'कुछ सवालों के जवाब दें और भारतीय सरकारी सेवाओं के लिए दस्तावेज़ों की सही सूची पाएँ।',
  'Guidance tool, not an official service.':
    'मार्गदर्शन उपकरण, कोई सरकारी सेवा नहीं।',
  '© 2026 Papers Ready. Built for Rack It Up 2026.':
    '© 2026 Papers Ready. Rack It Up 2026 के लिए बनाया गया।',
  'Data last verified': 'डेटा अंतिम बार जाँचा गया',
  'Always confirm details on the official website.':
    'विवरण हमेशा आधिकारिक वेबसाइट पर जाँचें।',

  // Common actions and labels
  'Choose a service': 'सेवा चुनें',
  'Change answers': 'जवाब बदलें',
  'Check another service': 'दूसरी सेवा देखें',
  'Go to services': 'सेवाओं पर जाएँ',
  'Go home': 'होम पर जाएँ',
  'Share checklist': 'सूची साझा करें',
  'Print / Save as PDF': 'प्रिंट / PDF सेव करें',
  'Start over': 'फिर से शुरू करें',
  Share: 'साझा करें',
  Details: 'विवरण',
  'Official source': 'आधिकारिक स्रोत',
  'Official website': 'आधिकारिक वेबसाइट',
  'Which bank suits you?': 'आपके लिए कौन-सा बैंक सही है?',
  'Compare basic account types, minimum balances and debit card annual fees.':
    'बेसिक खाता प्रकार, न्यूनतम बैलेंस और डेबिट कार्ड के वार्षिक शुल्क की तुलना करें।',
  'Filter banks': 'बैंकों को फ़िल्टर करें',
  'Zero balance': 'शून्य बैलेंस',
  Student: 'छात्र',
  Salaried: 'वेतनभोगी',
  'Account type': 'खाते का प्रकार',
  'Minimum balance': 'न्यूनतम बैलेंस',
  'Debit card annual fee': 'डेबिट कार्ड का वार्षिक शुल्क',
  'Account details': 'खाते का विवरण',
  'Debit card charges': 'डेबिट कार्ड शुल्क',
  'Account and charges': 'खाता और शुल्क',
  'RBI BSBDA directions': 'RBI के BSBDA निर्देश',
  'Suits you if': 'आपके लिए उपयुक्त, यदि',
  "Check the bank's official site for current charges.":
    'वर्तमान शुल्क के लिए बैंक की आधिकारिक वेबसाइट देखें।',
  Required: 'ज़रूरी',
  'If applicable': 'लागू हो तो',
  'Coming soon': 'जल्द आ रहा है',
  'is coming soon': 'जल्द आ रहा है',
  'We are still checking the official rules and documents for this service. Until then, use a service that is ready.':
    'हम अभी इस सेवा के आधिकारिक नियम और दस्तावेज़ जाँच रहे हैं। तब तक किसी तैयार सेवा का उपयोग करें।',
  'See ready services': 'तैयार सेवाएँ देखें',
  'Ready to use today': 'आज ही उपयोग करें',
  'Awaiting verification': 'सत्यापन बाकी',
  'Ready to go': 'तैयार',
  'Your readiness': 'आपकी तैयारी',
  'Tick what you already have. Ticks stay in this browser.':
    'जो आपके पास है उस पर टिक लगाएँ। टिक इसी ब्राउज़र में रहते हैं।',
  'documents ready': 'दस्तावेज़ तैयार',
  'of': 'में से',
  'ready': 'तैयार',
  'complete': 'पूर्ण',
  'Office and fees': 'कार्यालय और शुल्क',
  Fee: 'शुल्क',
  'Processing time': 'प्रक्रिया का समय',
  'Share link': 'साझा लिंक',
  'Alternatives and sources': 'विकल्प और स्रोत',
  "What if I don't have it?": 'अगर यह नहीं है तो?',
  'Accepted alternatives': 'स्वीकार्य विकल्प',
  'accepted alternatives': 'स्वीकार्य विकल्प',
  'What if you do not have it': 'अगर यह नहीं है तो',
  'Only alternatives listed by the official source are shown.':
    'केवल आधिकारिक स्रोत में दिए गए विकल्प दिखाए जाते हैं।',
  'Check the official site for accepted alternatives.':
    'स्वीकार्य विकल्पों के लिए आधिकारिक साइट देखें।',
  'Guidance only. Confirm fees and rules on the official site.':
    'केवल मार्गदर्शन। शुल्क और नियम आधिकारिक साइट पर पुष्टि करें।',
  'Check the official site': 'आधिकारिक साइट देखें',
  'Your checklist for': 'आपकी चेकलिस्ट:',
  'Your answers': 'आपके जवाब',
  Checklist: 'चेकलिस्ट',
  Documents: 'दस्तावेज़',
  'Rejection risks': 'अस्वीकृति के जोखिम',
  'Documents to carry': 'साथ ले जाने वाले दस्तावेज़',
  'Checklist sections': 'चेकलिस्ट के भाग',
  'Print or save as PDF': 'प्रिंट करें या PDF सेव करें',

  // Home
  'Official sources only': 'केवल आधिकारिक स्रोत',
  'Every requirement traces back to a government page, and the link stays on the checklist.':
    'हर शर्त किसी सरकारी पेज से जुड़ी है, और लिंक सूची पर ही रहता है।',
  'Guidance, not an official service': 'मार्गदर्शन, कोई सरकारी सेवा नहीं',
  'Know which documents to carry before you go to the office.':
    'दफ़्तर जाने से पहले जानें कि कौन-से दस्तावेज़ साथ ले जाने हैं।',
  'Answer a few questions and get your checklist, with official sources and the date we last checked them.':
    'कुछ सवालों के जवाब दें और अपनी चेकलिस्ट पाएँ — आधिकारिक स्रोतों और अंतिम जाँच की तारीख़ के साथ।',
  'Find a service': 'सेवा खोजें',
  'Search a service — Passport, PAN, Driving Licence':
    'सेवा खोजें — पासपोर्ट, पैन, ड्राइविंग लाइसेंस',
  'Clear search': 'खोज साफ़ करें',
  'Check my documents': 'मेरे दस्तावेज़ देखें',
  'How we verify': 'हम कैसे जाँचते हैं',
  'Last verified date on every checklist':
    'हर चेकलिस्ट पर अंतिम जाँच की तारीख़',
  'Nothing stored on a server': 'सर्वर पर कुछ भी सेव नहीं होता',
  'Popular services': 'लोकप्रिय सेवाएँ',
  'The checks people start with most often. Every checklist is built from official sources.':
    'सबसे अधिक शुरू की जाने वाली सेवाएँ। हर चेकलिस्ट आधिकारिक स्रोतों से बनती है।',
  'View all services': 'सभी सेवाएँ देखें',
  'Three steps, about two minutes, no account.':
    'तीन चरण, लगभग दो मिनट, कोई खाता नहीं।',
  'Read the full method': 'पूरा तरीक़ा पढ़ें',
  'What you get': 'आपको क्या मिलता है',
  'A checklist you can trust and take with you — not a generic list.':
    'भरोसेमंद चेकलिस्ट जो साथ ले जा सकें — कोई सामान्य सूची नहीं।',
  'Ready to check your documents?': 'अपने दस्तावेज़ जाँचने के लिए तैयार?',
  'Start with one service. Your answers build the checklist and stay in your browser.':
    'एक सेवा से शुरू करें। आपके जवाब सूची बनाते हैं और आपके ब्राउज़र में ही रहते हैं।',

  // Home steps
  'Answer a few questions': 'कुछ सवालों के जवाब दें',
  'Pick the government service you are preparing for.':
    'जिस सरकारी सेवा की तैयारी कर रहे हैं उसे चुनें।',
  'Tell us your situation with simple, one-tap answers.':
    'एक टैप वाले आसान जवाबों से अपनी स्थिति बताएँ।',
  'Get your checklist': 'अपनी चेकलिस्ट पाएँ',
  'See exactly which documents to carry, why each one matters and what to do if it is missing.':
    'देखें कि कौन-से दस्तावेज़ ले जाने हैं, हर एक क्यों ज़रूरी है और अगर वह न हो तो क्या करें।',

  // Home benefits
  'Source link on every item': 'हर मद पर स्रोत लिंक',
  'Each requirement points to the official government page it came from.':
    'हर शर्त उस आधिकारिक सरकारी पेज से जुड़ी है जहाँ से वह आई।',
  'Last verified date': 'अंतिम जाँच की तारीख़',
  'Not yet verified': 'अभी सत्यापित नहीं',
  'Every checklist shows the date we last checked the rules.':
    'हर चेकलिस्ट पर वह तारीख़ दिखती है जब हमने नियम अंतिम बार जाँचे।',
  'If a document is missing': 'अगर कोई दस्तावेज़ न हो',
  'Accepted alternatives and common rejection reasons, in plain language.':
    'स्वीकार्य विकल्प और अस्वीकृति के आम कारण, सरल भाषा में।',
  'Printable and shareable': 'प्रिंट और साझा करने योग्य',
  'Print a compact PDF or share the checklist as a link. No account needed.':
    'छोटा PDF प्रिंट करें या सूची को लिंक से साझा करें। खाता ज़रूरी नहीं।',

  // How it works
  'A short method, built around official sources and honest dates. Every checklist follows the same six steps.':
    'आधिकारिक स्रोतों और ईमानदार तारीख़ों पर आधारित एक छोटा तरीक़ा। हर चेकलिस्ट इन्हीं छह चरणों से बनती है।',
  'Latest check': 'अंतिम जाँच',
  'A checklist is only useful if you can see where each rule came from. This is the method behind every list on Papers Ready.':
    'सूची तभी उपयोगी है जब दिखे कि हर नियम कहाँ से आया। Papers Ready की हर सूची इसी तरीक़े से बनती है।',
  'Find the official page': 'आधिकारिक पेज खोजें',
  'We start on the government website that publishes the service requirements, not on forums, blogs or social posts.':
    'हम उस सरकारी वेबसाइट से शुरू करते हैं जो सेवा की शर्तें प्रकाशित करती है — फ़ोरम, ब्लॉग या सोशल पोस्ट से नहीं।',
  'Record the rules with sources': 'नियम स्रोतों के साथ दर्ज करें',
  'Documents, fees, forms and timelines are written down with a link to the page each rule came from.':
    'दस्तावेज़, शुल्क, फ़ॉर्म और समय-सीमा उस पेज के लिंक के साथ लिखे जाते हैं जहाँ से नियम मिला।',
  'Turn conditions into questions': 'शर्तों को सवालों में बदलें',
  'Only details that change your document list become questions: application type, age, address situation and similar.':
    'सिर्फ़ वे बातें सवाल बनती हैं जो दस्तावेज़ों की सूची बदलती हैं: आवेदन का प्रकार, उम्र, पते की स्थिति और ऐसी ही बातें।',
  'Map every document': 'हर दस्तावेज़ को जोड़ें',
  'Each item keeps its reason, the alternatives the official source accepts, and a plain answer to “what if I do not have it?”.':
    'हर मद के साथ उसका कारण, आधिकारिक स्रोत में स्वीकार किए गए विकल्प और “अगर यह नहीं है तो क्या करें?” का सरल जवाब रहता है।',
  'Mark what is still unclear': 'जो साफ़ नहीं है उसे चिह्नित करें',
  'If a detail cannot be confirmed, the service notes point you to the official source instead of guessing.':
    '\u0915\u093f\u0938\u0940 \u0935\u093f\u0935\u0930\u0923 \u0915\u0940 \u092a\u0941\u0937\u094d\u091f\u093f \u0928 \u0939\u094b \u0938\u0915\u0947, \u0924\u094b \u0905\u0928\u0941\u092e\u093e\u0928 \u0932\u0917\u093e\u0928\u0947 \u0915\u0947 \u092c\u091c\u093e\u092f \u0938\u0947\u0935\u093e \u0915\u0947 \u0928\u094b\u091f \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0938\u094d\u0930\u094b\u0924 \u092c\u0924\u093e\u0924\u0947 \u0939\u0948\u0902.',
  'Date the check': 'जाँच की तारीख़ लिखें',
  'Every service shows the date it was last checked, so you can judge how fresh the guidance is.':
    'हर सेवा पर वह तारीख़ दिखती है जब उसे अंतिम बार जाँचा गया, ताकि आप समझ सकें कि जानकारी कितनी नई है।',
  'What this tool does not do': 'यह उपकरण क्या नहीं करता',
  'It does not replace the official website.':
    'यह आधिकारिक वेबसाइट की जगह नहीं लेता।',
  'It does not check your actual documents.':
    'यह आपके असली दस्तावेज़ों की जाँच नहीं करता।',
  'It does not store anything on a server.':
    'यह सर्वर पर कुछ भी सेव नहीं करता।',
  'Common questions': 'आम सवाल',
  'Each service page shows its own last-checked date and any open items.':
    'हर सेवा पेज अपनी अंतिम जाँच की तारीख़ और खुली बातें दिखाता है।',

  // How it works FAQ
  'Is my data stored?': 'क्या मेरा डेटा सेव होता है?',
  'No. Your answers stay in the link and your ticks stay in this browser. Nothing is sent to a server, and there is no account.':
    'नहीं। आपके जवाब लिंक में रहते हैं और टिक इसी ब्राउज़र में। कुछ भी सर्वर पर नहीं भेजा जाता और कोई खाता नहीं है।',
  'Is this an official service?': 'क्या यह सरकारी सेवा है?',
  'No. Papers Ready is independent guidance. Apply and pay only through the official government website.':
    'नहीं। Papers Ready एक स्वतंत्र मार्गदर्शन उपकरण है। आवेदन करें और भुगतान केवल आधिकारिक सरकारी वेबसाइट पर करें।',
  'How are the checklists verified?': 'चेकलिस्ट कैसे सत्यापित होती हैं?',
  'Each service is built from official government pages, with a source link for every requirement. The last verified date is shown on the page, and the service notes explain any limits in the available guidance.':
    '\u0939\u0930 \u0938\u0947\u0935\u093e \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0938\u0930\u0915\u093e\u0930\u0940 \u092a\u0943\u0937\u094d\u0920\u094b\u0902 \u092a\u0930 \u0906\u0927\u093e\u0930\u093f\u0924 \u0939\u0948 \u0914\u0930 \u0939\u0930 \u0906\u0935\u0936\u094d\u092f\u0915\u0924\u093e \u0915\u0947 \u0938\u093e\u0925 \u0938\u094d\u0930\u094b\u0924 \u0932\u093f\u0902\u0915 \u0926\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948. \u092a\u0943\u0937\u094d\u0920 \u092a\u0930 \u0905\u0902\u0924\u093f\u092e \u0938\u0924\u094d\u092f\u093e\u092a\u0928 \u0915\u0940 \u0924\u093e\u0930\u0940\u0916 \u0926\u093f\u0916\u093e\u0908 \u091c\u093e\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0938\u0947\u0935\u093e \u0915\u0947 \u0928\u094b\u091f \u0909\u092a\u0932\u092c\u094d\u0927 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u0915\u0940 \u0938\u0940\u092e\u093e\u090f\u0902 \u092c\u0924\u093e\u0924\u0947 \u0939\u0948\u0902.',
  'What if the rules change?': 'अगर नियम बदल जाएँ तो?',
  'Fees, forms and timelines can change. The official website always takes priority, so confirm the current details there before you apply or visit an office.':
    'शुल्क, फ़ॉर्म और समय-सीमा बदल सकते हैं। आधिकारिक वेबसाइट हमेशा प्राथमिक है, इसलिए आवेदन या दफ़्तर जाने से पहले वहाँ मौजूदा विवरण जाँचें।',
  'Does it cover every state?': 'क्या यह हर राज्य को कवर करता है?',
  'Not yet. It covers the five services listed on the Services page. State or local office rules can differ, so confirm with your office before travelling.':
    'अभी नहीं। इसमें सेवाएँ पेज पर दी गई पाँच सेवाएँ शामिल हैं। राज्य या स्थानीय दफ़्तर के नियम अलग हो सकते हैं, इसलिए यात्रा से पहले अपने दफ़्तर से पुष्टि करें।',

  // Sources
  'Sources and verification': 'स्रोत और सत्यापन',
  'Every checklist is built from official government websites. The last verified date is the day we checked that service against its source.':
    'हर चेकलिस्ट आधिकारिक सरकारी वेबसाइटों से बनती है। अंतिम सत्यापन की तारीख़ वह दिन है जब हमने उस सेवा को उसके स्रोत से जाँचा।',
  'What we checked': 'हमने क्या जाँचा',
  'A date is not a promise that the rules will not change. Anything still open is listed in the “Not yet verified” column, and the official website always takes priority.':
    'तारीख़ यह वादा नहीं है कि नियम नहीं बदलेंगे। जो बात अभी खुली है वह “अभी सत्यापित नहीं” कॉलम में दी है, और आधिकारिक वेबसाइट हमेशा प्राथमिक है।',
  Service: 'सेवा',
  Status: 'स्थिति',
  'Open an issue on GitHub': 'GitHub पर समस्या दर्ज करें',
  'Spotted a mistake?': 'कोई गलती मिली?',
  'with the service name and the page you checked.':
    'सेवा का नाम और जाँचा गया पेज लिखकर।',
  None: 'कोई नहीं',
  'Not recorded': 'दर्ज नहीं',

  // About
  'About Papers Ready': 'Papers Ready के बारे में',
  'A free guidance tool that turns confusing government form requirements into a simple, sourced checklist.':
    'एक मुफ़्त मार्गदर्शन उपकरण जो सरकारी फ़ॉर्म की उलझी शर्तों को सरल, स्रोत-सहित सूची में बदलता है।',
  'Why we built it': 'हमने इसे क्यों बनाया',
  'Most rejection stories start the same way: the rules were on a government website, but nobody explained which parts applied to your situation. Papers Ready asks a few questions, then builds the list for your service — with a source and a reason for every item.':
    'अस्वीकृति की ज़्यादातर कहानियाँ एक ही तरह शुरू होती हैं: नियम सरकारी वेबसाइट पर थे, पर किसी ने नहीं बताया कि आपकी स्थिति पर कौन-से हिस्से लागू हैं। Papers Ready कुछ सवाल पूछता है, फिर आपकी सेवा की सूची बनाता है — हर मद के साथ स्रोत और कारण।',
  'One short checklist you can print or share. Where something is still open, it is marked for an official check instead of being guessed.':
    'एक छोटी सूची जिसे प्रिंट या साझा कर सकें। जो बात अभी खुली है, उसे अनुमान लगाने के बजाय आधिकारिक जाँच के लिए चिह्नित किया जाता है।',
  'At a glance': 'एक नज़र में',
  'Free to use': 'मुफ़्त उपयोग',
  'No account needed': 'खाता ज़रूरी नहीं',
  'What we care about': 'हमारे लिए क्या ज़रूरी है',
  'Honest dates': 'ईमानदार तारीख़ें',
  'Each service shows when it was last checked, and anything still open is marked for an official check.':
    'हर सेवा बताती है कि उसे अंतिम बार कब जाँचा गया, और जो बात खुली है उसे आधिकारिक जाँच के लिए चिह्नित किया जाता है।',
  'No accounts': 'कोई खाता नहीं',
  'Nothing is stored on a server. Ticks stay in your browser and answers stay in the link.':
    'सर्वर पर कुछ भी सेव नहीं होता। टिक आपके ब्राउज़र में और जवाब लिंक में रहते हैं।',
  'Plain language': 'सरल भाषा',
  'Short questions, clear reasons and the next step for every document.':
    'छोटे सवाल, साफ़ कारण और हर दस्तावेज़ के लिए अगला कदम।',
  'Built for Rack It Up 2026': 'Rack It Up 2026 के लिए बनाया गया',
  'Our Team': '\u0939\u092e\u093e\u0930\u0940 \u091f\u0940\u092e',
  'Frontend Development': '\u092b\u094d\u0930\u0902\u091f\u090f\u0902\u0921 \u0935\u093f\u0915\u093e\u0938',
  'UI/UX Design': 'UI/UX \u0921\u093f\u091c\u093c\u093e\u0907\u0928',
  'Research and Content': '\u0905\u0928\u0941\u0938\u0902\u0927\u093e\u0928 \u0914\u0930 \u0938\u093e\u092e\u0917\u094d\u0930\u0940',
  'View profile': '\u092a\u094d\u0930\u094b\u092b\u093c\u093e\u0907\u0932 \u0926\u0947\u0916\u0947\u0902',
  'A hackathon project built with React, Vite, Tailwind CSS and React Router. Checklists are data-driven, so a new service can be added without rebuilding the interface.':
    'React, Vite, Tailwind CSS और React Router से बना एक हैकाथॉन प्रोजेक्ट। चेकलिस्ट डेटा से चलती हैं, इसलिए इंटरफ़ेस बदले बिना नई सेवा जोड़ी जा सकती है।',
  'View the source on GitHub': 'GitHub पर स्रोत देखें',
  'How we build checklists': 'हम चेकलिस्ट कैसे बनाते हैं',

  // Privacy
  'A guidance tool, not an official service. Here is exactly what stays in your browser and what does not.':
    'मार्गदर्शन उपकरण, कोई सरकारी सेवा नहीं। यहाँ साफ़ है कि आपके ब्राउज़र में क्या रहता है और क्या नहीं।',
  'The short version': 'संक्षेप में',
  'Your answers stay in the link and your ticks stay in this browser. There is no account, no upload and no analytics script.':
    'आपके जवाब लिंक में और टिक इसी ब्राउज़र में रहते हैं। कोई खाता नहीं, कोई अपलोड नहीं और कोई एनालिटिक्स स्क्रिप्ट नहीं।',
  'What we store': 'हम क्या सेव करते हैं',
  'Nothing is stored on a server. Two small things are saved in your browser’s local storage so the page keeps working after a refresh:':
    'सर्वर पर कुछ भी सेव नहीं होता। दो छोटी चीज़ें आपके ब्राउज़र के लोकल स्टोरेज में सेव होती हैं ताकि रीफ़्रेश के बाद पेज काम करता रहे:',
  'Ticked documents': 'टिक किए दस्तावेज़',
  'Saved under a key that includes the service and your answers, so a different answer set keeps a separate list.':
    'ऐसी कुंजी के नीचे सेव होते हैं जिसमें सेवा और आपके जवाब शामिल हैं, इसलिए अलग जवाबों की अलग सूची रहती है।',
  'Language choice': 'भाषा का चुनाव',
  'Remembered as the language setting you picked for your next visit.':
    'अगली बार के लिए आपकी चुनी हुई भाषा याद रखी जाती है।',
  'We do not use cookies, advertising scripts or third-party analytics. Clearing your browser data removes the saved ticks and language choice.':
    'हम कुकीज़, विज्ञापन स्क्रिप्ट या तीसरे पक्ष का एनालिटिक्स इस्तेमाल नहीं करते। ब्राउज़र डेटा साफ़ करने पर सेव किए टिक और भाषा का चुनाव हट जाता है।',
  'Share links': 'साझा लिंक',
  'A share link contains only your answers, never documents or personal files. Anyone with the link sees the same checklist, but your ticks are not included.':
    'साझा लिंक में सिर्फ़ आपके जवाब होते हैं, कभी दस्तावेज़ या निजी फ़ाइलें नहीं। लिंक वाला हर व्यक्ति वही सूची देखता है, पर आपके टिक उसमें शामिल नहीं होते।',
  'Treat the link like any other URL: it shows the options you chose, such as application type or age group.':
    'लिंक को किसी भी सामान्य URL की तरह मानें: इसमें आपके चुने विकल्प दिखते हैं, जैसे आवेदन का प्रकार या आयु वर्ग।',
  Disclaimer: 'अस्वीकरण',
  'This is guidance, not legal advice. Always confirm fees, forms and document rules on the official website before you visit an office.':
    'यह मार्गदर्शन है, कानूनी सलाह नहीं। दफ़्तर जाने से पहले शुल्क, फ़ॉर्म और दस्तावेज़ों के नियम आधिकारिक वेबसाइट पर ज़रूर जाँचें।',
  'how sources and dates are checked': 'स्रोत और तारीख़ें कैसे जाँची जाती हैं',
  'the full method': 'पूरा तरीक़ा',
  'Papers Ready is an independent hackathon project, not a government service.':
    'Papers Ready एक स्वतंत्र हैकाथॉन प्रोजेक्ट है, सरकारी सेवा नहीं।',

  // Photo quality check
  'Photo check': 'फ़ोटो जाँच',
  'Photo quality check': 'फ़ोटो की गुणवत्ता जाँच',
  'Check whether your photo matches the official photo rules for PAN Card or Voter ID. Everything runs on this device.':
    'जाँचें कि आपकी फ़ोटो पैन कार्ड या वोटर आईडी के आधिकारिक फ़ोटो नियमों से मेल खाती है या नहीं। सब कुछ इसी डिवाइस पर चलता है।',
  'Your photo stays on your device': 'आपकी फ़ोटो आपके डिवाइस पर ही रहती है',
  'The photo is opened only in this tab’s memory to check its format, size, shape, colour and DPI. It is not uploaded, logged or saved anywhere. Refreshing or closing the page clears it.':
    'फ़ोटो का फ़ॉर्मैट, आकार, बनावट, रंग और DPI जाँचने के लिए उसे केवल इसी टैब की मेमोरी में खोला जाता है। उसे कहीं अपलोड, लॉग या सेव नहीं किया जाता। पेज रीफ़्रेश या बंद करने पर वह हट जाती है।',
  'How are you applying?': 'आप कैसे आवेदन कर रहे हैं?',
  'Official photo rules can differ by application method.':
    'आधिकारिक फ़ोटो नियम आवेदन के तरीक़े के हिसाब से अलग हो सकते हैं।',
  DPI: 'DPI',
  'Not read from file': 'फ़ाइल से नहीं पढ़ा जा सका',
  'Clear result': 'नतीजा हटाएँ',
  'This page was refreshed, so any photo and results from earlier have been cleared for your privacy. Please choose the photo again.':
    'यह पेज रीफ़्रेश हुआ है, इसलिए आपकी गोपनीयता के लिए पहले की फ़ोटो और नतीजे हटा दिए गए हैं। कृपया फ़ोटो फिर से चुनें।',
  'Which document is this photo for?': 'यह फ़ोटो किस दस्तावेज़ के लिए है?',
  'Only PAN Card and Voter ID are supported for now.':
    'अभी केवल पैन कार्ड और वोटर आईडी समर्थित हैं।',
  'Choose the photo you want to check': 'जाँचने के लिए फ़ोटो चुनें',
  'JPG, PNG or WebP. The photo stays in this tab only.':
    'JPG, PNG या WebP। फ़ोटो केवल इसी टैब में रहती है।',
  'Up to 20 MB. Larger files cannot be checked safely in the browser.':
    '20 MB तक। बड़ी फ़ाइलें ब्राउज़र में सुरक्षित रूप से जाँची नहीं जा सकतीं।',
  'Checking photo…': 'फ़ोटो जाँची जा रही है…',
  'Selected photo preview': 'चुनी गई फ़ोटो का पूर्वावलोकन',
  'Selected photo': 'चुनी गई फ़ोटो',
  'File type': 'फ़ाइल का प्रकार',
  'File size': 'फ़ाइल का आकार',
  'Image size': 'छवि का आकार',
  'The preview is kept only while you stay on this page. It is not stored.':
    'पूर्वावलोकन तभी तक रहता है जब तक आप इस पेज पर हैं। यह सेव नहीं होता।',
  'Remove photo': 'फ़ोटो हटाएँ',
  'Your earlier result is still shown below. The photo preview was cleared because photos are never stored. Choose the photo again to run a new check.':
    'आपका पहला नतीजा नीचे अब भी दिख रहा है। फ़ोटो का पूर्वावलोकन हटा दिया गया है क्योंकि फ़ोटो कभी सेव नहीं होतीं। नई जाँच के लिए फ़ोटो फिर से चुनें।',
  'Automatic checks cover only what this browser can read: file format, file size, photo shape, colour and DPI where the official rules use them. Other rules are listed below for you to check yourself.':
    'अपने आप होने वाली जाँचें केवल वही देखती हैं जो यह ब्राउज़र पढ़ सकता है: फ़ाइल का प्रकार, फ़ाइल का आकार, फ़ोटो की बनावट, रंग और DPI (जहाँ आधिकारिक नियमों में इनका ज़िक्र है)। बाकी नियम नीचे दिए हैं ताकि आप उन्हें ख़ुद जाँच सकें।',
  'Please choose a photo file (JPEG, PNG or WebP).':
    'कृपया फ़ोटो फ़ाइल चुनें (JPEG, PNG या WebP)।',
  'This file is larger than 20 MB. Please choose a smaller photo.':
    'यह फ़ाइल 20 MB से बड़ी है। कृपया छोटी फ़ोटो चुनें।',
  'We could not open this image. Please choose a JPG, PNG or WebP photo.':
    'यह छवि नहीं खुल सकी। कृपया JPG, PNG या WebP फ़ोटो चुनें।',

  'Photo check result': 'फ़ोटो जाँच का नतीजा',
  'Looks okay': 'ठीक लग रही है',
  'These checked details look okay.':
    'जाँची गई बातें ठीक लग रही हैं।',
  'Check again': 'फिर से जाँचें',
  'Some items need a second look.':
    'कुछ बातों पर एक बार और नज़र डालें।',
  'Fix needed': 'सुधार ज़रूरी',
  'This photo needs a fix before uploading.':
    'अपलोड करने से पहले इस फ़ोटो में सुधार ज़रूरी है।',
  'JPEG format matches the official online PAN photo format.':
    'JPEG फ़ॉर्मैट आधिकारिक ऑनलाइन पैन फ़ोटो फ़ॉर्मैट से मेल खाता है।',
  'Online PAN applications need a JPEG (.jpg) photo.':
    'ऑनलाइन पैन आवेदन के लिए JPEG (.jpg) फ़ोटो चाहिए।',
  'The official online upload format for Voter ID could not be verified. Check the upload instructions on voters.eci.gov.in.':
    'वोटर आईडी के लिए आधिकारिक ऑनलाइन अपलोड फ़ॉर्मैट सत्यापित नहीं हो सका। voters.eci.gov.in पर अपलोड निर्देश जाँचें।',
  'This file is': 'यह फ़ाइल',
  'This size fits both official online PAN limits (20 KB for DSC and 50 KB for e-Sign).':
    'यह आकार दोनों आधिकारिक ऑनलाइन पैन सीमाओं में आता है (DSC के लिए 20 KB और e-Sign के लिए 50 KB)।',
  'This is under the 50 KB e-Sign limit but over the 20 KB DSC limit. Check which online method you are using.':
    'यह 50 KB की e-Sign सीमा के अंदर है पर 20 KB की DSC सीमा से ऊपर है। देखें कि आप ऑनलाइन का कौन-सा तरीक़ा इस्तेमाल कर रहे हैं।',
  'This is over both official online PAN limits (20 KB for DSC and 50 KB for e-Sign). Compress the photo before uploading.':
    'यह दोनों आधिकारिक ऑनलाइन पैन सीमाओं (DSC के लिए 20 KB और e-Sign के लिए 50 KB) से ऊपर है। अपलोड से पहले फ़ोटो छोटी करें।',
  'The official online file size limit for Voter ID could not be verified. Check the upload instructions on voters.eci.gov.in.':
    'वोटर आईडी के लिए आधिकारिक ऑनलाइन फ़ाइल आकार सीमा सत्यापित नहीं हो सकी। voters.eci.gov.in पर अपलोड निर्देश जाँचें।',
  'The shape matches the official photo size':
    'बनावट आधिकारिक फ़ोटो आकार से मेल खाती है',
  'The shape is close to the official photo size, but a small crop will make it exact.':
    'बनावट आधिकारिक फ़ोटो आकार के क़रीब है, पर थोड़ी सी कटाई से वह बिल्कुल सही हो जाएगी।',
  'The shape does not match the official photo size. Crop the photo before uploading.':
    'बनावट आधिकारिक फ़ोटो आकार से मेल नहीं खाती। अपलोड से पहले फ़ोटो काटें।',
  'The official photo shape could not be verified.':
    'आधिकारिक फ़ोटो की बनावट सत्यापित नहीं हो सकी।',
  'Your photo': 'आपकी फ़ोटो',
  'Official photo': 'आधिकारिक फ़ोटो',
  ratio: 'अनुपात',
  Match: 'मेल',
  'Watch out': 'ध्यान दें',
  Mismatch: 'मेल नहीं',
  'Not verified': 'सत्यापित नहीं',
  'File format': 'फ़ाइल फ़ॉर्मैट',
  'Photo shape': 'फ़ोटो की बनावट',
  'This only checks the photo on this device. It is not official approval.':
    'यह केवल इसी डिवाइस पर फ़ोटो जाँचता है। यह आधिकारिक मंज़ूरी नहीं है।',
  'Results stay in this tab’s memory only and are cleared when you refresh.':
    'नतीजे केवल इसी टैब की मेमोरी में रहते हैं और रीफ़्रेश करने पर हट जाते हैं।',

  'Official photo rules': 'आधिकारिक फ़ोटो नियम',
  'Last checked': 'अंतिम बार जाँचा गया',
  'Checked on': 'जाँच की तारीख़',
  'Official rule text is shown in English as published by the source.':
    'आधिकारिक नियम का पाठ स्रोत में प्रकाशित अंग्रेज़ी रूप में ही दिखाया गया है।',
  'These items could not be verified from official sources. Check the official website before uploading.':
    'ये बातें आधिकारिक स्रोतों से सत्यापित नहीं हो सकीं। अपलोड करने से पहले आधिकारिक वेबसाइट जाँचें।',
  'These items could not be verified from official sources. Check the official website before applying.':
    'ये बातें आधिकारिक स्रोतों से सत्यापित नहीं हो सकीं। आवेदन से पहले आधिकारिक वेबसाइट जाँचें।',

  // Photo quality check: detailed results
  'Photo DPI': 'फ़ोटो DPI',
  'Colour photo': 'रंगीन फ़ोटो',
  'Could not check': 'जाँच नहीं सकी',
  'Could not read': 'पढ़ा नहीं जा सका',
  'Less than': 'से कम',
  'This file': 'यह फ़ाइल',
  'Official format': 'आधिकारिक फ़ॉर्मैट',
  'Official limit': 'आधिकारिक सीमा',
  'Maximum {limit} KB': 'अधिकतम {limit} KB',
  'The file format matches the official requirement.':
    'फ़ाइल का फ़ॉर्मैट आधिकारिक शर्त से मेल खाता है।',
  'The official format is {expected}. Save or convert the photo before uploading.':
    'आधिकारिक फ़ॉर्मैट {expected} है। अपलोड से पहले फ़ोटो को इसी में सेव या बदलें।',
  'The file size is within the official limit of {limit} KB.':
    'फ़ाइल का आकार आधिकारिक सीमा {limit} KB के अंदर है।',
  'The file is larger than the official limit of {limit} KB. Compress the photo before uploading.':
    'फ़ाइल आधिकारिक सीमा {limit} KB से बड़ी है। अपलोड से पहले फ़ोटो छोटी करें।',
  'Colour detected': 'रंग मिला',
  'Looks black and white': 'श्वेत-श्याम लगती है',
  'The photo DPI matches the official rule.':
    'फ़ोटो का DPI आधिकारिक नियम से मेल खाता है।',
  'The official rule is {value} DPI. Use a photo tool to set the DPI before uploading.':
    'आधिकारिक नियम {value} DPI है। अपलोड से पहले फ़ोटो टूल से DPI सेट करें।',
  'The official rule is less than {value} DPI. Use a photo tool to set the DPI before uploading.':
    'आधिकारिक नियम {value} DPI से कम है। अपलोड से पहले फ़ोटो टूल से DPI सेट करें।',
  'We could not read the DPI from this file. Check the DPI in a photo tool before uploading.':
    'हम इस फ़ाइल से DPI नहीं पढ़ सके। अपलोड से पहले फ़ोटो टूल में DPI जाँचें।',
  'Colour information was found in the photo.':
    'फ़ोटो में रंग की जानकारी मिली।',
  'This photo looks black and white. The official rule asks for a colour photograph.':
    'यह फ़ोटो श्वेत-श्याम लगती है। आधिकारिक नियम रंगीन फ़ोटो माँगता है।',
  'We could not check the colour of this photo on this device.':
    'हम इस डिवाइस पर फ़ोटो का रंग नहीं जाँच सके।',
  'The shape matches the official photo size.':
    'बनावट आधिकारिक फ़ोटो आकार से मेल खाती है।',
  'The official size is {height} cm high × {width} cm wide. Rotate or crop the photo to portrait.':
    'आधिकारिक आकार {height} सेमी ऊँचाई × {width} सेमी चौड़ाई है। फ़ोटो को घुमाकर या काटकर खड़ा (portrait) करें।',
  'Look at your photo yourself': 'फ़ोटो को ख़ुद भी देखें',
  'These official rules cannot be checked automatically. Compare them with your photo before uploading or pasting it.':
    'ये आधिकारिक नियम अपने आप नहीं जाँचे जा सकते। अपलोड या चिपकाने से पहले इन्हें अपनी फ़ोटो से मिलाकर देखें।',

  // Fix-It Guide
  'Fix-It Guide': 'सुधार मार्गदर्शिका',
  'Official rules and fix-it steps for government document photos':
    'सरकारी दस्तावेज़ों की फ़ोटो के आधिकारिक नियम और सुधार के चरण',
  'About this guide': 'इस मार्गदर्शिका के बारे में',
  'Every fix-it step comes from an official source. Anything we could not verify is shown as Not verified.':
    'हर सुधार चरण एक आधिकारिक स्रोत से आया है। जो बात सत्यापित नहीं हो सकी उसे “सत्यापित नहीं” दिखाया गया है।',
  'This page was refreshed, so any earlier selections have been cleared. Please choose the service again.':
    'यह पेज रीफ़्रेश हुआ है, इसलिए पहले चुने गए विकल्प हटा दिए गए हैं। कृपया सेवा फिर से चुनें।',
  'Which service?': 'कौन-सी सेवा?',
  'Choose a service to see its document roadmap.':
    'दस्तावेज़ों की मार्गदर्शिका देखने के लिए कोई सेवा चुनें।',
  'Document roadmap': 'दस्तावेज़ मार्गदर्शिका',
  'Official rules and fix-it steps for {service}.':
    '{service} के आधिकारिक नियम और सुधार के चरण।',
  'Choose a document below to see its official rule and fix-it step.':
    'आधिकारिक नियम और सुधार चरण देखने के लिए नीचे कोई दस्तावेज़ चुनें।',
  'Official rule': 'आधिकारिक नियम',
  'Fix-it step': 'सुधार का चरण',
  'No fix-it steps available for this service yet.':
    'इस सेवा के लिए अभी कोई सुधार चरण उपलब्ध नहीं है।',
  'Always confirm the current rules on the official website before you apply.':
    'आवेदन से पहले मौजूदा नियम हमेशा आधिकारिक वेबसाइट पर जाँचें।',

  // Fix-It Guide with Document Roadmap
  'Fix-It Guide with Document Roadmap': 'दस्तावेज़ मार्गदर्शिका के साथ सुधार मार्गदर्शिका',
  'Mark the documents you already have. See what to fix and what to get next.':
    'जो दस्तावेज़ आपके पास पहले से हैं उन्हें चिह्नित करें। फिर देखें कि क्या सुधारना है और आगे क्या लेना है।',
  'Nothing is uploaded': 'कुछ भी अपलोड नहीं होता',
  'Your choices and check results stay in this tab only. Refreshing clears them.':
    'आपके चुनाव और जाँच के नतीजे केवल इसी टैब में रहते हैं। रीफ़्रेश करने पर वे हट जाते हैं।',
  'No service selected': 'कोई सेवा नहीं चुनी गई',
  'Choose a service above to start your document roadmap.':
    'दस्तावेज़ मार्गदर्शिका शुरू करने के लिए ऊपर कोई सेवा चुनें।',
  'Your documents': 'आपके दस्तावेज़',
  'Tick what you already have. Nothing is uploaded or saved.':
    'जो आपके पास पहले से है उस पर टिक लगाएँ। कुछ भी अपलोड या सेव नहीं होता।',
  'All documents ready': 'सभी दस्तावेज़ तैयार हैं',
  'You have everything needed for this service.':
    'इस सेवा के लिए आपके पास सब कुछ है।',
  'Do this next': 'अगले चरण में ये करें',
  'Nothing to do right now': 'अभी कुछ करने की ज़रूरत नहीं है',
  'Every remaining document is blocked. Fix a prerequisite first.':
    'बाकी सभी दस्तावेज़ अवरुद्ध हैं। पहले कोई पूर्व शर्त पूरी करें।',
  Progress: 'प्रगति',
  '{done} of {total} documents ready': '{total} में से {done} दस्तावेज़ तैयार',
  'Problems found': 'मिली समस्याएँ',
  'No problems found': 'कोई समस्या नहीं मिली',
  Step: 'चरण',
  Done: 'पूर्ण',
  'Needs fix': 'सुधार ज़रूरी',
  'To get': 'लेना है',
  Blocked: 'अवरुद्ध',
  'Blocked by: {names}': 'इसके कारण अवरुद्ध: {names}',
  'This guide is guidance only. It is not official approval.':
    'यह मार्गदर्शिका केवल सहायता के लिए है। यह आधिकारिक मंज़ूरी नहीं है।',
  'Your choices stay in this tab’s memory and are cleared when you refresh.':
    'आपके चुनाव केवल इसी टैब की मेमोरी में रहते हैं और रीफ़्रेश करने पर हट जाते हैं।',
  'How to fix': 'कैसे सुधारें',
  'Hide steps': 'चरण छिपाएँ',
  Blocker: 'रुकावट',
  Warning: 'चेतावनी',
  'Why this is a problem': 'यह समस्या क्यों है',
  'Numbered steps': 'क्रमांकित चरण',
  'Where to go': 'कहाँ जाना है',
  'Documents needed': 'ज़रूरी दस्तावेज़',
  'No fix steps available': 'कोई सुधार चरण उपलब्ध नहीं है',

  // 404
  "We couldn't find that page": 'हमें वह पेज नहीं मिला',
  'The link may be wrong, or the page may have moved.':
    'लिंक गलत हो सकता है, या पेज हट गया हो।',
}

/**
 * Screens in this redesign pass English sentences to `t()`. The shared i18n
 * layer knows dotted keys and falls back to the key it was given, so English
 * works unchanged; this adapter adds the sentence-keyed Hindi copy below.
 */
export function useLanguage() {
  const base = useI18nLanguage()

  function t(key, values) {
    if (
      base.language === 'hi' &&
      Object.prototype.hasOwnProperty.call(hindi, key)
    ) {
      return hindi[key].replace(/\{(\w+)\}/g, (match, name) => {
        const value = values?.[name]
        return value === undefined || value === null ? match : String(value)
      })
    }

    const value = base.t(key, values)
    if (value !== key || base.language !== 'hi') return value
    return hindi[key] ?? key
  }

  return { lang: base.language, setLang: base.setLanguage, t }
}
