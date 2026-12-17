export const DEFAULT_LANGUAGE = 'en'
export const SUPPORTED_LANGUAGES = ['en', 'hi']

/**
 * UI copy lives here. Task-specific text (task names, questions, options and
 * document names) comes from the matching `*Hi` fields in `tasks.json`.
 *
 * Long official explanations (document "why", rejection tips, fee notes,
 * help-channel details and unverified notes) remain in English for now. The
 * app shows a short note in Hindi when that fallback is in use.
 */
export const UI_STRINGS = {
  en: {
    'common.mainNavigation': 'Main navigation',
    'common.home': 'Home',
    'common.about': 'About',
    'common.language': 'Language',
    'common.english': 'English',
    'common.hindi': 'Hindi',
    'common.backHome': 'Back to home',
    'common.detailsCheck': 'Details match',
    'common.photoCheck': 'Photo check',
    'common.fixGuide': 'Fix-it guide',
    'common.comingSoon': 'Coming soon',
    'common.officialSource': 'Official source',
    'common.officialWebsite': 'Official website',
    'common.feeSource': 'Official fee source',
    'common.timelineSource': 'Official timeline source',

    'footer.tagline':
      'Papers Ready — a guidance tool for Indian government services.',
    'footer.disclaimer':
      'Always confirm details on the official website before you visit.',

    'home.badge': 'Official sources. No guesswork.',
    'home.title': 'Never get sent back from an office.',
    'home.subtitle':
      'DigiLocker stores your papers. We tell you if they will actually get accepted.',
    'home.searchLabel': 'Search for a service',
    'home.searchPlaceholder':
      'Search a service — e.g. Passport, PAN',
    'home.clearSearch': 'Clear search',
    'home.servicesHeading': 'What do you need?',
    'home.servicesSubtitle':
      'Pick a service. More are added with every step.',
    'home.servicesCount': '{count} of {total} services',
    'home.noResultsTitle': 'No services match “{query}”.',
    'home.noResultsHint': 'Try “Passport”, “PAN” or “Driving Licence”.',
    'home.howHeading': 'How it works',
    'home.step1Title': 'Pick a service',
    'home.step1Text': 'Choose the government service you need.',
    'home.step2Title': 'Answer a few questions',
    'home.step2Text': 'Tell us your situation in simple taps.',
    'home.step3Title': 'Get your checklist',
    'home.step3Text': 'See exactly which documents to carry — and why.',

    'questions.back': 'Back',
    'questions.questionOf': 'Question {current} of {total}',
    'questions.progressLabel': 'Question {current} of {total}',
    'questions.chooseBest': 'Choose the option that fits best.',

    'errors.unknownServiceTitle': "We couldn't find that service",
    'errors.unknownServiceBody':
      'The link may be wrong, or this service is not available yet.',
    'errors.backHome': 'Back to home',
    'errors.noAnswersTitle': 'Answer a few questions first',
    'errors.noAnswersBody':
      'We need your answers for {task} before we can build your checklist.',
    'errors.startQuestions': 'Start questions',
    'errors.invalidTitle': "This link has answers we can't use",
    'errors.invalidBody':
      "Some answers are missing or are not one of the options for this service. The link may be incomplete, or an option may have changed since it was shared. Answer the questions again and we'll rebuild the checklist.",
    'errors.pleaseCheck': 'Please check:',
    'errors.answerQuestions': 'Answer the questions',
    'errors.noMatchesTitle': 'No documents matched those answers',
    'errors.noMatchesBody':
      "Try changing your answers for {task} and we'll rebuild the checklist.",
    'errors.changeAnswers': 'Change answers',

    'checklist.title': 'Your document checklist',
    'checklist.intro':
      'Tick each document you already have. Your ticks are saved only in this browser.',
    'checklist.hindiNote':
      'Some official details are still shown in English.',
    'checklist.answersLabel': 'Your answers',
    'checklist.readiness': 'Your readiness',
    'checklist.percentReady': '{percent}% ready',
    'checklist.documentsTicked':
      '{checked} of {total} documents ticked',
    'checklist.readyToGo': 'Ready to go',
    'checklist.readinessAria': 'Checklist readiness',
    'checklist.storageWarning':
      "We couldn't load or save your ticks in this browser. You can still use the checklist, but progress may be lost when you refresh.",
    'checklist.documentsHeading': 'Documents to carry',
    'checklist.readyCount': '{checked} of {total} ready',
    'checklist.share': 'Share checklist',
    'checklist.print': 'Print / Save as PDF',
    'checklist.startOver': 'Start over',
    'checklist.privacyNote':
      'The link contains only your answers, never personal documents. Ticks stay on this device.',
    'checklist.shareTitle': '{task} checklist — Papers Ready',
    'checklist.shareText': '{task} document checklist from Papers Ready.',
    'checklist.sharedStatus': 'Link shared. Ticks are not included.',
    'checklist.copiedStatus':
      'Link copied to clipboard. Ticks are not included.',
    'checklist.copyFailedStatus':
      'Could not copy automatically. Copy the link below.',
    'checklist.shareLinkLabel': 'Share link',

    'document.alternatives': 'Alternatives ({count})',
    'document.alternativesNote':
      'Only alternatives listed by the official source are shown.',
    'document.missingHeading': "What if I don't have it?",
    'document.missingFallback':
      'Check the official site for accepted alternatives.',

    'rejection.heading': 'Rejection Risk',
    'rejection.subtitle':
      'The top reasons applications get sent back — and how to avoid them.',
    'rejection.fix': 'Fix: ',

    'office.heading': 'Office info',
    'office.subtitle':
      'Where to apply and what to expect. Confirm current details on the official site.',
    'office.where': 'Where to apply',
    'office.whereFallback': 'Check the official site for where to apply.',
    'office.fee': 'Fee',
    'office.feeFallback': 'Check the official site for the current fee.',
    'office.feeTable': 'View fee table',
    'office.processing': 'Processing time',
    'office.processingFallback':
      'Check the official site for current timelines.',
    'office.website': 'Official website',
    'office.websiteNote':
      'Always confirm the latest fee, documents and timelines before you visit.',
    'office.open': 'Open official site',

    'help.heading': 'Need help?',
    'help.subtitle':
      'Official help channels for questions about your application.',
    'help.call': 'Call',
    'help.callAria': 'Call {label} at {value}',
    'help.officialPage': 'Official page',
    'help.noChannels':
      'Check the official site for help with your application.',
    'help.openWebsite': 'Open official website',
    'help.commonQuestions': 'Common questions',
    'help.q1': 'How do I use this checklist?',
    'help.a1':
      'Tick each document you already have. The readiness bar updates as you go, and turns green with a "Ready to go" badge at 100%.',
    'help.q2': "What if I don't have a document?",
    'help.a2':
      "Open Alternatives under that document to see the options accepted by the official source. If you still can't find one, use the official help channel above.",
    'help.q3': 'Is my progress saved?',
    'help.a3':
      'Yes, in this browser only. Papers Ready does not collect or upload your documents or answers.',
    'help.q4': 'Can Papers Ready apply for me?',
    'help.a4':
      'No. Papers Ready is a guidance tool. Apply only through the official website.',
    'help.q5': 'How current is this list?',
    'help.a5':
      'Checked against official sources on {date}. Fees, documents, rules and timelines can change, so confirm on the official site before visiting.',
    'help.a5Fallback':
      'Check the official site for the latest rules, fees and timelines before visiting.',

    'trust.heading': 'Last verified',
    'trust.verifiedPrefix': 'Checked against official sources on ',
    'trust.verifiedSuffix': '.',
    'trust.verifiedFallback':
      'Check the official site for the latest rules.',
    'trust.sources': 'Sources checked ({count})',
    'trust.checked': 'Checked {date}',
    'trust.unverifiedHeading': 'Check these on the official site',
    'trust.disclaimerLabel': 'Disclaimer:',
    'trust.disclaimer':
      'This is a guidance tool. Always confirm with the official website before visiting.',
    'trust.openWebsite': 'Open the official website',

    'print.title': '{task} — document checklist',
    'print.documents': 'Documents to carry',
    'print.office': 'Office info',
    'print.where': 'Where to apply',
    'print.fee': 'Fee',
    'print.processing': 'Processing time',
    'print.disclaimer':
      'This is a guidance tool. Always confirm the latest documents, fee and rules on the official website before visiting.',
    'print.lastVerified': 'Last verified: {date}',
    'print.lastVerifiedFallback':
      'Check the official site for the latest data.',
    'print.officialSource': 'Official source:',

    'about.title': 'About Papers Ready',
    'about.body':
      'Papers Ready helps people in India work out which documents they need before applying for a government service, so a missing paper does not cost them a second trip.',
    'about.purposeHeading': 'Why we built it',
    'about.purposeBody':
      'Government forms list required documents in dense PDFs and across several different pages. Most people only find out what is missing at the counter. Papers Ready turns those requirements into a short, personalised checklist you can read before you leave home.',
    'about.problemHeading': 'The problem',
    'about.problemIntro': 'These are the difficulties we hear about most often:',
    'about.problem1':
      'It is hard to tell which documents a specific application actually needs.',
    'about.problem2':
      'Supporting documents — an affidavit, an NOC, a translated certificate — are easy to miss.',
    'about.problem3':
      'Requirements are written in official language and spread across several pages.',
    'about.problem4': 'One missing paper means another visit to the office.',
    'about.problem5':
      'Different websites describe the same requirement differently.',
    'about.solutionHeading': 'What Papers Ready does',
    'about.solutionIntro':
      'A short question flow, and a checklist built from official sources:',
    'about.solution1Title': 'Personalised document checklist',
    'about.solution1Text':
      'You see only the documents that apply to your situation.',
    'about.solution2Title': 'Question-based filtering',
    'about.solution2Text':
      'Three to five simple questions decide which documents appear.',
    'about.solution3Title': 'Rejection prevention',
    'about.solution3Text':
      'The top reasons applications are sent back, with a fix for each one.',
    'about.solution4Title': 'Official source links',
    'about.solution4Text':
      'Every document links to the government page the requirement came from.',
    'about.solution5Title': 'Readiness tracking',
    'about.solution5Text':
      'Tick what you already have and watch the readiness bar reach 100%.',
    'about.solution6Title': 'Shareable checklists',
    'about.solution6Text':
      'Send the same checklist to a family member with one link.',
    'about.solution7Title': 'Print and PDF',
    'about.solution7Text':
      'Print a one-page checklist, or save it as a PDF for the visit.',
    'about.sourcesHeading': 'Data sources and verification',
    'about.sourcesBody':
      'Every requirement in Papers Ready comes from an official government source: ministry and department websites, official service portals, and official PDFs or notifications. We do not use blogs, forums or third-party checklist sites.',
    'about.verifiedBody':
      'Each service shows the date it was last checked. That date records when the official pages were opened and read. Where official sources disagree, or where a fee or timeline is not published, the app says so instead of guessing.',
    'about.checkOfficial':
      'Rules, fees and documents change. Always check the official portal before you apply or visit an office.',
    'about.privacyHeading': 'Privacy',
    'about.privacyBody':
      'We do not collect or store your personal documents or data. Everything stays in your browser.',
    'about.privacyExtra':
      'There are no accounts, no uploads, no analytics and no tracking. Your answers and ticks are saved only in your own browser, and a share link contains nothing but the options you picked.',
    'about.disclaimerHeading': 'Disclaimer',
    'about.cta': 'Choose a service',

    'comingSoon.title': '{task} is coming soon',
    'comingSoon.body':
      'We are still checking this service against official government sources. We would rather wait than show you a checklist we cannot verify.',
    'comingSoon.readyHeading': 'Ready to use now',

    'detailsCheck.eyebrow': 'Details-Match Checker',
    'detailsCheck.title': 'Do your documents match?',
    'detailsCheck.intro':
      'Enter your name, date of birth and address exactly as printed on two or more documents. Everything is checked on this device.',
    'detailsCheck.privacyTitle': 'Your details stay on your device',
    'detailsCheck.privacyBody':
      'Nothing you type is uploaded, logged or saved. Details are kept only in this tab’s memory and are cleared when you refresh the page.',
    'detailsCheck.reloadNotice':
      'This page was refreshed, so any details, format checks and results entered earlier have been cleared for your privacy. Please enter them again.',
    'detailsCheck.errorSummary':
      'Please fix the highlighted fields before continuing.',
    'detailsCheck.errorMinDocs': 'Enter details for at least two documents.',
    'detailsCheck.errorName': 'Enter the name as printed on this document.',
    'detailsCheck.errorDob':
      'Enter the date of birth as printed on this document.',
    'detailsCheck.errorAddress':
      'Enter the address as printed on this document.',
    'detailsCheck.errorDocType': 'Choose a document type.',
    'detailsCheck.documentLabel': 'Document {number}',
    'detailsCheck.removeDocument': 'Remove',
    'detailsCheck.removeAria': 'Remove document {number}',
    'detailsCheck.documentType': 'Which document is this?',
    'detailsCheck.panCard': 'PAN Card',
    'detailsCheck.voterId': 'Voter ID',
    'detailsCheck.nameLabel': 'Name as printed',
    'detailsCheck.namePlaceholder': 'e.g. RAJESH KUMAR SHARMA',
    'detailsCheck.dobLabel': 'Date of birth as printed',
    'detailsCheck.dobPlaceholder': 'e.g. 12/03/1990 or 12 Mar 1990',
    'detailsCheck.dobHint':
      'Type it exactly as printed, including the format. Do not convert it.',
    'detailsCheck.addressLabel': 'Address as printed',
    'detailsCheck.addressPlaceholder':
      'House number, street, area, city, PIN code',
    'detailsCheck.addressHint':
      'Copy it exactly as printed, including short forms like Rd or Nr and the PIN code.',
    'detailsCheck.addDocument': 'Add another document',
    'detailsCheck.docCountHint': 'You can enter 2 to 4 documents.',
    'detailsCheck.submit': 'Check details',
    'detailsCheck.clear': 'Clear all',
    'detailsCheck.resultsHeading': 'Comparison result',
    'detailsCheck.resultsOverallMatch': 'All details match after normalisation.',
    'detailsCheck.resultsOverallWatch': 'Some details need a second look.',
    'detailsCheck.resultsOverallMismatch': 'Some details do not match.',
    'detailsCheck.statusMatch': 'Match',
    'detailsCheck.statusWatch': 'Watch out',
    'detailsCheck.statusMismatch': 'Mismatch',
    'detailsCheck.fieldName': 'Name',
    'detailsCheck.fieldDob': 'Date of birth',
    'detailsCheck.fieldAddress': 'Address',
    'detailsCheck.resultNote':
      'This only compares the text you typed on this device. It is not official verification.',
    'detailsCheck.resultMemoryNote':
      'Results stay in this tab’s memory only and are cleared when you refresh.',

    'formatCheck.heading': 'Document number format check',
    'formatCheck.disclaimer': 'Format check only, not verification',
    'formatCheck.intro':
      'Optional. Type a number to check its format. Nothing is looked up or sent anywhere.',
    'formatCheck.panLabel': 'PAN number',
    'formatCheck.panPlaceholder': 'e.g. ABCDE1234F',
    'formatCheck.panHint': '10 characters: 5 letters, 4 digits, then 1 letter.',
    'formatCheck.aadhaarLabel': 'Aadhaar number',
    'formatCheck.aadhaarPlaceholder': 'e.g. 2345 6789 0124',
    'formatCheck.aadhaarHint': '12 digits, starts with 2-9. Spaces are fine.',
    'formatCheck.pinLabel': 'PIN code',
    'formatCheck.pinPlaceholder': 'e.g. 411001',
    'formatCheck.pinHint': '6 digits, does not start with 0.',
    'formatCheck.ifscLabel': 'IFSC code',
    'formatCheck.ifscPlaceholder': 'e.g. ABCD0123456',
    'formatCheck.ifscHint':
      '11 characters: 4 letters, 0, then 6 letters or digits.',
    'formatCheck.valid': 'Format looks correct.',

    'notFound.title': 'Page not found',
    'notFound.body':
      'The page you are looking for does not exist or may have moved.',
    'notFound.home': 'Go to home',
  },

  hi: {
    'common.mainNavigation': 'मुख्य नेविगेशन',
    'common.home': 'होम',
    'common.about': 'परिचय',
    'common.language': 'भाषा',
    'common.english': 'अंग्रेज़ी',
    'common.hindi': 'हिंदी',
    'common.backHome': 'होम पर वापस',
    'common.detailsCheck': 'विवरण मिलान',
    'common.photoCheck': 'फ़ोटो जाँच',
    'common.fixGuide': 'सुधार मार्गदर्शिका',
    'common.comingSoon': 'जल्द आ रहा है',
    'common.officialSource': 'आधिकारिक स्रोत',
    'common.officialWebsite': 'आधिकारिक वेबसाइट',
    'common.feeSource': 'शुल्क का आधिकारिक स्रोत',
    'common.timelineSource': 'समय-सीमा का आधिकारिक स्रोत',

    'footer.tagline':
      'Papers Ready — भारतीय सरकारी सेवाओं के लिए एक मार्गदर्शन टूल।',
    'footer.disclaimer':
      'जाने से पहले आधिकारिक वेबसाइट पर विवरण ज़रूर पुष्टि करें।',

    'home.badge': 'आधिकारिक स्रोत। कोई अनुमान नहीं।',
    'home.title': 'अब किसी दफ़्तार से वापस नहीं लौटना पड़ेगा।',
    'home.subtitle':
      'DigiLocker आपके काग़ज़ात सहेजता है। हम बताते हैं कि वे वास्तव में स्वीकार किए जाएँगे या नहीं।',
    'home.searchLabel': 'सेवा खोजें',
    'home.searchPlaceholder':
      'सेवा खोजें — जैसे पासपोर्ट, PAN',
    'home.clearSearch': 'खोज साफ़ करें',
    'home.servicesHeading': 'आपको क्या चाहिए?',
    'home.servicesSubtitle':
      'एक सेवा चुनें। हर चरण में और सेवाएँ जोड़ी जा रही हैं।',
    'home.servicesCount': '{count} / {total} सेवाएँ',
    'home.noResultsTitle': '“{query}” से कोई सेवा नहीं मिली।',
    'home.noResultsHint':
      '“पासपोर्ट”, “PAN” या “ड्राइविंग लाइसेंस” आज़माएँ।',
    'home.howHeading': 'यह कैसे काम करता है',
    'home.step1Title': 'सेवा चुनें',
    'home.step1Text': 'अपनी ज़रूरत की सरकारी सेवा चुनें।',
    'home.step2Title': 'कुछ सवालों के जवाब दें',
    'home.step2Text': 'आसान टैप में अपनी स्थिति बताएँ।',
    'home.step3Title': 'अपनी चेकलिस्ट पाएँ',
    'home.step3Text':
      'जानें कि कौन-से दस्तावेज़ ले जाने हैं — और क्यों।',

    'questions.back': 'पीछे',
    'questions.questionOf': 'सवाल {current} / {total}',
    'questions.progressLabel': 'सवाल {current} / {total}',
    'questions.chooseBest': 'वह विकल्प चुनें जो सबसे सही हो।',

    'errors.unknownServiceTitle': 'हमें वह सेवा नहीं मिली',
    'errors.unknownServiceBody':
      'लिंक ग़लत हो सकता है, या यह सेवा अभी उपलब्ध नहीं है।',
    'errors.backHome': 'होम पर वापस',
    'errors.noAnswersTitle': 'पहले कुछ सवालों के जवाब दें',
    'errors.noAnswersBody':
      'आपकी चेकलिस्ट बनाने से पहले हमें {task} के लिए आपके जवाब चाहिए।',
    'errors.startQuestions': 'सवाल शुरू करें',
    'errors.invalidTitle':
      'इस लिंक में ऐसे जवाब हैं जिनका उपयोग नहीं हो सकता',
    'errors.invalidBody':
      'कुछ जवाब गायब हैं या इस सेवा के विकल्पों में से नहीं हैं। लिंक अधूरा हो सकता है, या साझा करने के बाद कोई विकल्प बदल गया हो। सवालों के फिर से जवाब दें और हम चेकलिस्ट फिर बनाएँगे।',
    'errors.pleaseCheck': 'कृपया जाँचें:',
    'errors.answerQuestions': 'सवालों के जवाब दें',
    'errors.noMatchesTitle':
      'इन जवाबों से कोई दस्तावेज़ नहीं मिला',
    'errors.noMatchesBody':
      '{task} के लिए अपने जवाब बदलकर देखें; हम चेकलिस्ट फिर बनाएँगे।',
    'errors.changeAnswers': 'जवाब बदलें',

    'checklist.title': 'आपकी दस्तावेज़ चेकलिस्ट',
    'checklist.intro':
      'जो दस्तावेज़ आपके पास पहले से हैं, उन पर टिक करें। आपके टिक केवल इस ब्राउज़र में सहेजे जाते हैं।',
    'checklist.hindiNote':
      'कुछ आधिकारिक विवरण अभी अंग्रेज़ी में दिख रहे हैं।',
    'checklist.answersLabel': 'आपके जवाब',
    'checklist.readiness': 'आपकी तैयारी',
    'checklist.percentReady': '{percent}% तैयार',
    'checklist.documentsTicked':
      '{total} में से {checked} दस्तावेज़ टिक किए गए',
    'checklist.readyToGo': 'जाने के लिए तैयार',
    'checklist.readinessAria': 'चेकलिस्ट की तैयारी',
    'checklist.storageWarning':
      'हम इस ब्राउज़र में आपके टिक लोड या सहेज नहीं सके। आप चेकलिस्ट फिर भी इस्तेमाल कर सकते हैं, लेकिन रीफ़्रेश करने पर प्रगति खो सकती है।',
    'checklist.documentsHeading': 'साथ ले जाने वाले दस्तावेज़',
    'checklist.readyCount': '{total} में से {checked} तैयार',
    'checklist.share': 'चेकलिस्ट साझा करें',
    'checklist.print': 'प्रिंट / PDF सेव करें',
    'checklist.startOver': 'फिर से शुरू करें',
    'checklist.privacyNote':
      'लिंक में केवल आपके जवाब होते हैं, कभी व्यक्तिगत दस्तावेज़ नहीं। टिक इसी डिवाइस पर रहते हैं।',
    'checklist.shareTitle': '{task} चेकलिस्ट — Papers Ready',
    'checklist.shareText':
      'Papers Ready की ओर से {task} दस्तावेज़ चेकलिस्ट।',
    'checklist.sharedStatus': 'लिंक साझा हो गया। टिक शामिल नहीं हैं।',
    'checklist.copiedStatus':
      'लिंक क्लिपबोर्ड पर कॉपी हो गया। टिक शामिल नहीं हैं।',
    'checklist.copyFailedStatus':
      'अपने आप कॉपी नहीं हो सका। नीचे दिया लिंक कॉपी करें।',
    'checklist.shareLinkLabel': 'साझा लिंक',

    'document.alternatives': 'विकल्प ({count})',
    'document.alternativesNote':
      'केवल आधिकारिक स्रोत में दिए गए विकल्प दिखाए जाते हैं।',
    'document.missingHeading': 'अगर यह मेरे पास नहीं है?',
    'document.missingFallback':
      'स्वीकार्य विकल्पों के लिए आधिकारिक साइट देखें।',

    'rejection.heading': 'अस्वीकृति का जोखिम',
    'rejection.subtitle':
      'आवेदन वापस भेजे जाने के मुख्य कारण — और उनसे कैसे बचें।',
    'rejection.fix': 'समाधान: ',

    'office.heading': 'कार्यालय की जानकारी',
    'office.subtitle':
      'कहाँ आवेदन करें और क्या अपेक्षा करें। वर्तमान विवरण आधिकारिक साइट पर पुष्टि करें।',
    'office.where': 'कहाँ आवेदन करें',
    'office.whereFallback':
      'आवेदन की जगह के लिए आधिकारिक साइट देखें।',
    'office.fee': 'शुल्क',
    'office.feeFallback': 'वर्तमान शुल्क के लिए आधिकारिक साइट देखें।',
    'office.feeTable': 'शुल्क तालिका देखें',
    'office.processing': 'प्रोसेसिंग समय',
    'office.processingFallback':
      'वर्तमान समय-सीमा के लिए आधिकारिक साइट देखें।',
    'office.website': 'आधिकारिक वेबसाइट',
    'office.websiteNote':
      'जाने से पहले नवीनतम शुल्क, दस्तावेज़ और समय-सीमा ज़रूर पुष्टि करें।',
    'office.open': 'आधिकारिक साइट खोलें',

    'help.heading': 'मदद चाहिए?',
    'help.subtitle':
      'आपके आवेदन से जुड़े सवालों के लिए आधिकारिक संपर्क माध्यम।',
    'help.call': 'कॉल करें',
    'help.callAria': '{label} को {value} पर कॉल करें',
    'help.officialPage': 'आधिकारिक पेज',
    'help.noChannels':
      'अपने आवेदन में मदद के लिए आधिकारिक साइट देखें।',
    'help.openWebsite': 'आधिकारिक वेबसाइट खोलें',
    'help.commonQuestions': 'आम सवाल',
    'help.q1': 'मैं इस चेकलिस्ट का उपयोग कैसे करूँ?',
    'help.a1':
      'जो दस्तावेज़ आपके पास पहले से हैं, उन पर टिक करें। तैयारी बार आगे बढ़ती रहती है और 100% पर हरी होकर “जाने के लिए तैयार” बैज दिखाती है।',
    'help.q2': 'अगर मेरे पास कोई दस्तावेज़ नहीं है तो क्या करें?',
    'help.a2':
      'उस दस्तावेज़ के नीचे “विकल्प” खोलकर देखें कि आधिकारिक स्रोत किन विकल्पों को स्वीकार करता है। अगर फिर भी न मिले, तो ऊपर दिए आधिकारिक संपर्क माध्यम का उपयोग करें।',
    'help.q3': 'क्या मेरी प्रगति सहेजी जाती है?',
    'help.a3':
      'हाँ, केवल इसी ब्राउज़र में। Papers Ready आपके दस्तावेज़ या जवाब एकत्र या अपलोड नहीं करता।',
    'help.q4': 'क्या Papers Ready मेरी ओर से आवेदन कर सकता है?',
    'help.a4':
      'नहीं। Papers Ready एक मार्गदर्शन टूल है। आवेदन केवल आधिकारिक वेबसाइट के ज़रिए करें।',
    'help.q5': 'यह सूची कितनी नई है?',
    'help.a5':
      '{date} को आधिकारिक स्रोतों से जाँचा गया। शुल्क, दस्तावेज़, नियम और समय-सीमा बदल सकते हैं, इसलिए जाने से पहले आधिकारिक साइट पर पुष्टि करें।',
    'help.a5Fallback':
      'जाने से पहले नवीनतम नियम, शुल्क और समय-सीमा के लिए आधिकारिक साइट देखें।',

    'trust.heading': 'अंतिम सत्यापन',
    'trust.verifiedPrefix': 'आधिकारिक स्रोतों से ',
    'trust.verifiedSuffix': ' को जाँचा गया।',
    'trust.verifiedFallback':
      'नवीनतम नियमों के लिए आधिकारिक साइट देखें।',
    'trust.sources': 'जाँचे गए स्रोत ({count})',
    'trust.checked': '{date} को जाँचा गया',
    'trust.unverifiedHeading': 'इन्हें आधिकारिक साइट पर जाँचें',
    'trust.disclaimerLabel': 'अस्वीकरण:',
    'trust.disclaimer':
      'यह एक मार्गदर्शन टूल है। जाने से पहले आधिकारिक वेबसाइट पर पुष्टि करें।',
    'trust.openWebsite': 'आधिकारिक वेबसाइट खोलें',

    'print.title': '{task} — दस्तावेज़ चेकलिस्ट',
    'print.documents': 'साथ ले जाने वाले दस्तावेज़',
    'print.office': 'कार्यालय की जानकारी',
    'print.where': 'कहाँ आवेदन करें',
    'print.fee': 'शुल्क',
    'print.processing': 'प्रोसेसिंग समय',
    'print.disclaimer':
      'यह एक मार्गदर्शन टूल है। जाने से पहले नवीनतम दस्तावेज़, शुल्क और नियम आधिकारिक वेबसाइट पर ज़रूर पुष्टि करें।',
    'print.lastVerified': 'अंतिम सत्यापन: {date}',
    'print.lastVerifiedFallback':
      'नवीनतम जानकारी के लिए आधिकारिक साइट देखें।',
    'print.officialSource': 'आधिकारिक स्रोत:',

    'about.title': 'Papers Ready के बारे में',
    'about.body':
      'Papers Ready भारत में लोगों को यह समझने में मदद करता है कि किसी सरकारी सेवा के लिए आवेदन करने से पहले कौन-से दस्तावेज़ चाहिए, ताकि एक काग़ज़ की कमी से दोबारा दफ़्तार न जाना पड़े।',
    'about.purposeHeading': 'हमने यह क्यों बनाया',
    'about.purposeBody':
      'सरकारी फ़ॉर्म में ज़रूरी दस्तावेज़ों की सूची घने PDF और अलग-अलग पेजों पर बिखरी रहती है। ज़्यादातर लोगों को कमी काउंटर पर ही पता चलती है। Papers Ready उन ज़रूरतों को एक छोटी, आपकी स्थिति के अनुसार बनी चेकलिस्ट में बदल देता है, जिसे आप घर से निकलने से पहले पढ़ सकते हैं।',
    'about.problemHeading': 'समस्या',
    'about.problemIntro': 'ये वे कठिनाइयाँ हैं जो सबसे ज़्यादा सामने आती हैं:',
    'about.problem1':
      'यह पता लगाना मुश्किल है कि किसी आवेदन के लिए वास्तव में कौन-से दस्तावेज़ चाहिए।',
    'about.problem2':
      'सहायक दस्तावेज़ — शपथ पत्र, NOC, अनुवादित प्रमाण पत्र — आसानी से छूट जाते हैं।',
    'about.problem3':
      'ज़रूरतें सरकारी भाषा में लिखी होती हैं और कई पेजों पर फैली रहती हैं।',
    'about.problem4': 'एक काग़ज़ छूटने पर दफ़्तार फिर जाना पड़ता है।',
    'about.problem5':
      'अलग-अलग वेबसाइटें एक ही ज़रूरत को अलग तरह से बताती हैं।',
    'about.solutionHeading': 'Papers Ready क्या करता है',
    'about.solutionIntro':
      'कुछ आसान सवाल, और आधिकारिक स्रोतों से बनी चेकलिस्ट:',
    'about.solution1Title': 'आपके लिए बनी दस्तावेज़ चेकलिस्ट',
    'about.solution1Text':
      'आपको केवल वही दस्तावेज़ दिखते हैं जो आपकी स्थिति पर लागू होते हैं।',
    'about.solution2Title': 'सवालों के आधार पर छँटाई',
    'about.solution2Text':
      'तीन से पाँच आसान सवाल तय करते हैं कि कौन-से दस्तावेज़ दिखें।',
    'about.solution3Title': 'अस्वीकृति से बचाव',
    'about.solution3Text':
      'आवेदन वापस भेजे जाने के मुख्य कारण, और हर एक का समाधान।',
    'about.solution4Title': 'आधिकारिक स्रोत लिंक',
    'about.solution4Text':
      'हर दस्तावेज़ उस सरकारी पेज से जुड़ा है जहाँ से वह जानकारी ली गई है।',
    'about.solution5Title': 'तैयारी की प्रगति',
    'about.solution5Text':
      'जो आपके पास पहले से है उस पर टिक करें और तैयारी बार को 100% तक बढ़ते देखें।',
    'about.solution6Title': 'साझा करने योग्य चेकलिस्ट',
    'about.solution6Text':
      'एक लिंक से वही चेकलिस्ट परिवार के किसी सदस्य को भेजें।',
    'about.solution7Title': 'प्रिंट और PDF',
    'about.solution7Text':
      'एक पेज की चेकलिस्ट प्रिंट करें या दफ़्तार के लिए PDF में सेव करें।',
    'about.sourcesHeading': 'डेटा स्रोत और सत्यापन',
    'about.sourcesBody':
      'Papers Ready में हर ज़रूरत किसी आधिकारिक सरकारी स्रोत से ली गई है: मंत्रालय और विभागों की वेबसाइटें, आधिकारिक सेवा पोर्टल, और आधिकारिक PDF या अधिसूचनाएँ। हम ब्लॉग, फ़ोरम या तीसरे पक्ष की चेकलिस्ट साइटें नहीं देखते।',
    'about.verifiedBody':
      'हर सेवा पर अंतिम जाँच की तारीख दिखती है। यह तारीख बताती है कि आधिकारिक पेज कब खोलकर पढ़े गए। जहाँ आधिकारिक स्रोत आपस में अलग हैं, या शुल्क या समय-सीमा प्रकाशित नहीं है, वहाँ ऐप अनुमान लगाने के बजाय यही बताता है।',
    'about.checkOfficial':
      'नियम, शुल्क और दस्तावेज़ बदलते रहते हैं। आवेदन करने या दफ़्तार जाने से पहले आधिकारिक पोर्टल ज़रूर देखें।',
    'about.privacyHeading': 'निजता',
    'about.privacyBody':
      'हम आपके व्यक्तिगत दस्तावेज़ या डेटा एकत्र या संग्रहित नहीं करते। सब कुछ आपके ब्राउज़र में ही रहता है।',
    'about.privacyExtra':
      'कोई खाता नहीं, कोई अपलोड नहीं, कोई एनालिटिक्स नहीं और कोई ट्रैकिंग नहीं। आपके जवाब और टिक केवल आपके ब्राउज़र में सहेजे जाते हैं, और साझा लिंक में केवल आपके चुने विकल्प होते हैं।',
    'about.disclaimerHeading': 'अस्वीकरण',
    'about.cta': 'सेवा चुनें',

    'comingSoon.title': '{task} जल्द आ रहा है',
    'comingSoon.body':
      'हम इस सेवा को आधिकारिक सरकारी स्रोतों से अभी जाँच रहे हैं। ऐसी चेकलिस्ट दिखाने से बेहतर है कि हम इंतज़ार करें जिसे हम पुष्ट न कर सकें।',
    'comingSoon.readyHeading': 'अभी उपलब्ध सेवाएँ',

    'detailsCheck.eyebrow': 'विवरण मिलान जाँच',
    'detailsCheck.title': 'क्या आपके दस्तावेज़ों में विवरण एक जैसे हैं?',
    'detailsCheck.intro':
      'दो या ज़्यादा दस्तावेज़ों पर छपा नाम, जन्म तिथि और पता ठीक वैसा ही लिखें जैसा उस पर छपा है। पूरी जाँच आपके डिवाइस पर ही होती है।',
    'detailsCheck.privacyTitle': 'आपकी जानकारी आपके डिवाइस पर ही रहती है',
    'detailsCheck.privacyBody':
      'आप जो लिखते हैं वह अपलोड, लॉग या सेव नहीं होता। विवरण सिर्फ़ इस टैब की मेमोरी में रहते हैं और पेज रीफ़्रेश करने पर मिट जाते हैं।',
    'detailsCheck.reloadNotice':
      'यह पेज रीफ़्रेश हुआ था, इसलिए निजता की सुरक्षा के लिए पहले भरे गए विवरण, फ़ॉर्मैट जाँच और नतीजे मिट गए हैं। कृपया विवरण फिर से भरें।',
    'detailsCheck.errorSummary':
      'आगे बढ़ने से पहले निशान लगाए गए फ़ील्ड ठीक करें।',
    'detailsCheck.errorMinDocs': 'कम से कम दो दस्तावेज़ों के विवरण भरें।',
    'detailsCheck.errorName': 'इस दस्तावेज़ पर छपा नाम लिखें।',
    'detailsCheck.errorDob': 'इस दस्तावेज़ पर छपी जन्म तिथि लिखें।',
    'detailsCheck.errorAddress': 'इस दस्तावेज़ पर छपा पता लिखें।',
    'detailsCheck.errorDocType': 'दस्तावेज़ का प्रकार चुनें।',
    'detailsCheck.documentLabel': 'दस्तावेज़ {number}',
    'detailsCheck.removeDocument': 'हटाएँ',
    'detailsCheck.removeAria': 'दस्तावेज़ {number} हटाएँ',
    'detailsCheck.documentType': 'यह कौन सा दस्तावेज़ है?',
    'detailsCheck.panCard': 'पैन कार्ड (PAN)',
    'detailsCheck.voterId': 'वोटर आईडी',
    'detailsCheck.nameLabel': 'नाम (जैसा छपा है)',
    'detailsCheck.namePlaceholder': 'जैसे: RAJESH KUMAR SHARMA',
    'detailsCheck.dobLabel': 'जन्म तिथि (जैसी छपी है)',
    'detailsCheck.dobPlaceholder': 'जैसे: 12/03/1990 या 12 Mar 1990',
    'detailsCheck.dobHint': 'जैसी छपी है वैसी ही लिखें, उसी फ़ॉर्मैट में। बदलें नहीं।',
    'detailsCheck.addressLabel': 'पता (जैसा छपा है)',
    'detailsCheck.addressPlaceholder': 'मकान नंबर, गली, इलाका, शहर, पिन कोड',
    'detailsCheck.addressHint':
      'जैसा छपा है वैसा ही लिखें, छोटे रूप (जैसे Rd या Nr) और पिन कोड भी शामिल करें।',
    'detailsCheck.addDocument': 'एक और दस्तावेज़ जोड़ें',
    'detailsCheck.docCountHint': 'आप 2 से 4 दस्तावेज़ भर सकते हैं।',
    'detailsCheck.submit': 'विवरण जाँचें',
    'detailsCheck.clear': 'सब मिटाएँ',
    'detailsCheck.resultsHeading': 'तुलना का नतीजा',
    'detailsCheck.resultsOverallMatch': 'सामान्य बदलावों के बाद सभी विवरण मेल खाते हैं।',
    'detailsCheck.resultsOverallWatch': 'कुछ विवरणों पर एक बार और नज़र डालें।',
    'detailsCheck.resultsOverallMismatch': 'कुछ विवरण मेल नहीं खाते।',
    'detailsCheck.statusMatch': 'मेल',
    'detailsCheck.statusWatch': 'ध्यान दें',
    'detailsCheck.statusMismatch': 'मेल नहीं',
    'detailsCheck.fieldName': 'नाम',
    'detailsCheck.fieldDob': 'जन्म तिथि',
    'detailsCheck.fieldAddress': 'पता',
    'detailsCheck.resultNote':
      'यह सिर्फ़ आपके डिवाइस पर लिखे टेक्स्ट की तुलना करता है। यह आधिकारिक सत्यापन नहीं है।',
    'detailsCheck.resultMemoryNote':
      'नतीजे सिर्फ़ इस टैब की मेमोरी में रहते हैं और रीफ़्रेश करने पर मिट जाते हैं।',

    'formatCheck.heading': 'दस्तावेज़ नंबर का फ़ॉर्मैट',
    'formatCheck.disclaimer': 'केवल फ़ॉर्मैट जाँच, सत्यापन नहीं',
    'formatCheck.intro':
      'वैकल्पिक। नंबर का फ़ॉर्मैट जाँचने के लिए टाइप करें। कुछ भी खोजा या भेजा नहीं जाता।',
    'formatCheck.panLabel': 'पैन नंबर',
    'formatCheck.panPlaceholder': 'जैसे: ABCDE1234F',
    'formatCheck.panHint': '10 अक्षर: 5 अक्षर, 4 अंक, फिर 1 अक्षर।',
    'formatCheck.aadhaarLabel': 'आधार नंबर',
    'formatCheck.aadhaarPlaceholder': 'जैसे: 2345 6789 0124',
    'formatCheck.aadhaarHint': '12 अंक, पहला अंक 2–9। बीच में स्पेस चलेंगे।',
    'formatCheck.pinLabel': 'पिन कोड',
    'formatCheck.pinPlaceholder': 'जैसे: 411001',
    'formatCheck.pinHint': '6 अंक, 0 से शुरू नहीं हो सकता।',
    'formatCheck.ifscLabel': 'IFSC कोड',
    'formatCheck.ifscPlaceholder': 'जैसे: ABCD0123456',
    'formatCheck.ifscHint': '11 अक्षर: 4 अक्षर, फिर 0, फिर 6 अक्षर या अंक।',
    'formatCheck.valid': 'फ़ॉर्मैट सही लगता है।',

    'notFound.title': 'पेज नहीं मिला',
    'notFound.body':
      'आप जो पेज खोज रहे हैं वह मौजूद नहीं है या हटा दिया गया हो सकता है।',
    'notFound.home': 'होम पर जाएँ',
  },
}

/**
 * Look up a UI string and fill `{placeholders}`. If a Hindi key is missing,
 * the English string is used; if both are missing, the key itself is returned
 * so the gap is obvious during development.
 */
export function translate(language, key, values = {}) {
  const dictionary = UI_STRINGS[language] ?? UI_STRINGS[DEFAULT_LANGUAGE]
  const fallbackDictionary = UI_STRINGS[DEFAULT_LANGUAGE]
  const template = dictionary[key] ?? fallbackDictionary[key] ?? key

  return template.replace(/\{(\w+)\}/g, (match, name) => {
    const value = values[name]
    return value === undefined || value === null ? match : String(value)
  })
}

/**
 * Read a `nameHi`, `labelHi` or `nameHi`-style field from task data. When the
 * Hindi value is missing or blank, the English value is returned.
 */
export function localizeField(item, field, language) {
  if (!item) return ''

  if (language === 'hi') {
    const hindi = item[`${field}Hi`]
    if (typeof hindi === 'string' && hindi.trim().length > 0) return hindi
  }

  const english = item[field]
  return typeof english === 'string' ? english : ''
}

/** Format an ISO date for the active language, or return the raw value. */
export function formatDate(value, language = DEFAULT_LANGUAGE) {
  if (!value) return null
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
