const translations = {
    en: {
        workspace: 'WORKSPACE',
        newChat: 'New Chat',
        chatHistory: 'Chat History',
        cropGuide: 'Crop Guide',
        diseaseDetection: 'Disease Detection',
        recentChats: 'RECENT CHATS',
        fieldStatus: 'Your field is looking good',
        farmer: 'Farmer · Nashik',
        season: 'KHARIF SEASON · WEEK 3',
        farmName: 'PATIL FARM',
        greeting: 'Namaskar, Ramesh.<br><em>How can I help your farm today?</em>',
        welcomeCopy: 'Your fields have a lot going on. Ask me anything about your crops, weather, or next steps.',
        suggestions: 'A FEW THINGS WE CAN FIGURE OUT',
        promptOnion: 'Check my onion crop',
        promptWeather: "Plan around this week's weather",
        promptPests: 'Identify early pest signs',
        promptPlan: 'Plan my next field task',
        composerPlaceholder: 'Ask about your crop, soil, pests, or plans...',
        addPhoto: 'Add a photo',
        voice: 'Voice',
        privacyNote: 'Messages and photos are processed by the AI service. Avoid sharing personal details.',
        readyToAttach: 'Ready to attach',
        yourFarm: 'YOUR FARM',
        fieldSnapshot: 'Field snapshot',
        currentCrop: 'CURRENT CROP',
        onionCrop: 'Red onion',
        healthy: 'Healthy',
        areaValue: '0.8 acre',
        daysValue: '42 days in',
        growthStage: 'Growth stage',
        vegetative: 'Vegetative',
        planting: 'Planting',
        bulbing: 'Bulbing',
        harvest: 'Harvest',
        partlyCloudy: 'Partly cloudy',
        rainNote: 'Light showers possible tomorrow afternoon',
        comingUp: 'COMING UP',
        nextFieldTask: 'Next field task',
        irrigationCheck: 'Check irrigation',
        tomorrowMorning: 'Tomorrow · Morning',
        viewCropGuide: 'View crop guide',
        yourConversations: 'YOUR CONVERSATIONS',
        historyTitle: 'Chat history',
        historyLead: 'Pick up where you left off with your farm.',
        fieldNotes: 'FIELD NOTES',
        guideTitle: 'Crop guide',
        guideLead: 'Practical guidance for the crop growing in your field.',
        yourCurrentCrop: 'YOUR CURRENT CROP',
        onionGuideTitle: 'Growing red onion',
        onionGuideCopy: 'A stage-by-stage companion for healthy bulbs, mindful irrigation, and a well-timed harvest.',
        askAboutOnion: 'Ask about my onions',
        thisWeek: 'This week in the field',
        weekThree: 'WEEK 3 OF GROWTH',
        water: 'WATER',
        wateringTitle: 'Keep moisture steady',
        wateringCopy: 'Check soil before irrigating. Onion roots prefer even moisture, not standing water.',
        inspect: 'INSPECT',
        inspectTitle: 'Look closely at leaves',
        inspectCopy: 'Check leaf folds for silvery streaks or tiny insects, especially on warm days.',
        weatherLabel: 'WEATHER',
        weatherTitle: 'Watch for showers',
        weatherCopy: 'Rain is possible tomorrow. Recheck the forecast before your next irrigation.',
        cropHealth: 'CROP HEALTH',
        diseaseTitle: "Let's take a closer look.",
        diseaseLead: 'Share a clear photo of the affected plant. I’ll help you consider what to check next.',
        dropTitle: 'Add a crop photo',
        dropCopy: 'Take a close-up in good natural light, or choose one from your device.',
        chooseImage: 'Choose an image',
        fileTypes: 'JPG, PNG or WEBP · Up to 10 MB',
        imageReady: 'Image ready for review',
        reviewImage: 'Review this image',
        demoNotice: 'AI can point out visual clues, but cannot confirm a disease. Verify concerns with a local agriculture officer.',
        photoTips: 'TIPS FOR A USEFUL PHOTO',
        tipOne: 'Photograph the affected leaf or fruit up close.',
        tipTwo: 'Use natural light and keep the image in focus.',
        tipThree: 'Include a healthy part of the plant for comparison.',
        tipNote: 'A photo is a helpful clue, but local conditions matter. When in doubt, ask your local agriculture officer.',
        ask: 'Ask',
        guideShort: 'Guide',
        photo: 'Photo',
        historyShort: 'History',
        assistant: 'KhetSathi',
        you: 'You',
        responseNote: 'General guidance only. Check local conditions and product labels.',
        attachment: 'Photo attached',
        imageOnly: 'I’ve added your photo to this conversation. Tell me what you have noticed, or open Disease Detection for image review.',
        voiceUnsupported: 'Voice input is not available in this browser.',
        listening: 'Listening… tap to stop',
        emptyMessage: 'Type a question or choose one of the suggestions to get started.',
        diagnosisPrototype: 'Image added. This prototype does not run an AI diagnosis yet. Note the crop, affected plant part, and when symptoms began; share those details with a local agriculture officer.',
        cropGuideResponse: 'Your red onion is in the vegetative stage. Check soil moisture before irrigating, look for silvery streaks on leaves, and avoid applying crop products without checking the label and local guidance.',
        weatherResponse: 'The local snapshot shows light showers are possible tomorrow afternoon. Check a current local forecast before irrigating; skip irrigation if useful rain arrives and the soil stays moist.',
        genericResponse: 'Let’s work through it carefully. Check a few plants across the field, note when the change started, and compare affected plants with healthy ones. Share the crop, growth stage, and what you observe so I can help narrow down the next checks.',
        diagnosisPrompt: 'Please describe possible visible signs in this crop photo. Do not treat this as a confirmed diagnosis.',
        assistantError: 'The assistant is temporarily unavailable. Please try again.'
    },
    hi: {
        workspace: 'कार्यस्थान',
        newChat: 'नई चैट',
        chatHistory: 'चैट इतिहास',
        cropGuide: 'फसल मार्गदर्शिका',
        diseaseDetection: 'रोग पहचान',
        recentChats: 'हाल की चैट',
        fieldStatus: 'आपका खेत अच्छा दिख रहा है',
        farmer: 'किसान · नासिक',
        season: 'खरीफ मौसम · सप्ताह ३',
        farmName: 'पाटिल खेत',
        greeting: 'नमस्कार, रमेश।<br><em>आज मैं आपके खेत के लिए क्या करूँ?</em>',
        welcomeCopy: 'फसल, मौसम या अगले काम के बारे में कुछ भी पूछें।',
        suggestions: 'इन बातों से शुरुआत कर सकते हैं',
        promptOnion: 'प्याज़ की फसल देखें',
        promptWeather: 'इस सप्ताह के मौसम की योजना',
        promptPests: 'कीट के शुरुआती लक्षण पहचानें',
        promptPlan: 'अगले खेत के काम की योजना',
        composerPlaceholder: 'फसल, मिट्टी, कीट या योजना के बारे में पूछें...',
        addPhoto: 'फ़ोटो जोड़ें',
        voice: 'बोलें',
        privacyNote: 'जवाब बनाने के लिए संदेश और तस्वीरें AI सेवा को भेजी जाती हैं। निजी जानकारी साझा न करें।',
        readyToAttach: 'जोड़ने के लिए तैयार',
        yourFarm: 'आपका खेत',
        fieldSnapshot: 'खेत की स्थिति',
        currentCrop: 'मौजूदा फसल',
        onionCrop: 'लाल प्याज़',
        healthy: 'स्वस्थ',
        areaValue: '०.८ एकड़',
        daysValue: '४२ दिन',
        growthStage: 'विकास अवस्था',
        vegetative: 'वनस्पति अवस्था',
        planting: 'रोपाई',
        bulbing: 'कंद बनना',
        harvest: 'कटाई',
        partlyCloudy: 'आंशिक बादल',
        rainNote: 'कल दोपहर हल्की बारिश संभव',
        comingUp: 'आगे',
        nextFieldTask: 'अगला खेत का काम',
        irrigationCheck: 'सिंचाई जाँचें',
        tomorrowMorning: 'कल · सुबह',
        viewCropGuide: 'फसल मार्गदर्शिका देखें',
        yourConversations: 'आपकी बातचीत',
        historyTitle: 'चैट इतिहास',
        historyLead: 'खेत से जुड़ी पिछली बातचीत जारी रखें।',
        fieldNotes: 'खेत की जानकारी',
        guideTitle: 'फसल मार्गदर्शिका',
        guideLead: 'आपके खेत में उग रही फसल के लिए व्यावहारिक सलाह।',
        yourCurrentCrop: 'आपकी मौजूदा फसल',
        onionGuideTitle: 'लाल प्याज़ की खेती',
        onionGuideCopy: 'स्वस्थ कंद, सही सिंचाई और समय पर कटाई के लिए हर चरण की जानकारी।',
        askAboutOnion: 'प्याज़ के बारे में पूछें',
        thisWeek: 'इस सप्ताह खेत में',
        weekThree: 'विकास का तीसरा सप्ताह',
        water: 'पानी',
        wateringTitle: 'नमी बनाए रखें',
        wateringCopy: 'सिंचाई से पहले मिट्टी जाँचें। प्याज़ की जड़ों को समान नमी चाहिए, जलभराव नहीं।',
        inspect: 'जाँचें',
        inspectTitle: 'पत्तियों को ध्यान से देखें',
        inspectCopy: 'पत्तियों पर चाँदी जैसी धारियाँ या छोटे कीट देखें, खासकर गर्म दिनों में।',
        weatherLabel: 'मौसम',
        weatherTitle: 'बारिश पर नज़र रखें',
        weatherCopy: 'कल बारिश संभव है। सिंचाई से पहले ताज़ा पूर्वानुमान देखें।',
        cropHealth: 'फसल स्वास्थ्य',
        diseaseTitle: 'आइए, ध्यान से देखते हैं।',
        diseaseLead: 'प्रभावित पौधे की साफ़ तस्वीर भेजें। आगे क्या जाँचना है, इसमें मदद मिलेगी।',
        dropTitle: 'फसल की फ़ोटो जोड़ें',
        dropCopy: 'अच्छी प्राकृतिक रोशनी में पास से फ़ोटो लें या डिवाइस से चुनें।',
        chooseImage: 'तस्वीर चुनें',
        fileTypes: 'JPG, PNG या WEBP · अधिकतम १० MB',
        imageReady: 'तस्वीर जाँच के लिए तैयार',
        reviewImage: 'तस्वीर देखें',
        demoNotice: 'AI तस्वीर में दिखने वाले संकेत बता सकता है, पर रोग की पुष्टि नहीं कर सकता। कृषि अधिकारी से जाँचें।',
        photoTips: 'अच्छी तस्वीर के सुझाव',
        tipOne: 'प्रभावित पत्ती या फल की पास से तस्वीर लें।',
        tipTwo: 'प्राकृतिक रोशनी में साफ़ तस्वीर लें।',
        tipThree: 'तुलना के लिए पौधे का स्वस्थ हिस्सा भी दिखाएँ।',
        tipNote: 'तस्वीर से संकेत मिल सकता है, पर स्थानीय परिस्थितियाँ भी मायने रखती हैं। संदेह हो तो कृषि अधिकारी से पूछें।',
        ask: 'पूछें',
        guideShort: 'मार्गदर्शिका',
        photo: 'फ़ोटो',
        historyShort: 'इतिहास',
        assistant: 'खेतसाथी',
        you: 'आप',
        responseNote: 'सामान्य जानकारी। स्थानीय परिस्थितियाँ और उत्पाद का लेबल जाँचें।',
        attachment: 'फ़ोटो जोड़ी गई',
        imageOnly: 'आपकी तस्वीर बातचीत में जुड़ गई है। आपने क्या बदलाव देखा है, बताएँ या तस्वीर देखने के लिए रोग पहचान खोलें।',
        voiceUnsupported: 'इस ब्राउज़र में आवाज़ से लिखना उपलब्ध नहीं है।',
        listening: 'सुन रहा है… रोकने के लिए दबाएँ',
        emptyMessage: 'शुरू करने के लिए सवाल लिखें या सुझाव चुनें।',
        diagnosisPrototype: 'तस्वीर जुड़ गई। इस प्रोटोटाइप में AI रोग पहचान चालू नहीं है। फसल, प्रभावित हिस्सा और लक्षण शुरू होने का समय लिखें; स्थानीय कृषि अधिकारी से भी सलाह लें।',
        cropGuideResponse: 'आपका लाल प्याज़ अभी वनस्पति अवस्था में है। सिंचाई से पहले मिट्टी की नमी जाँचें, पत्तियों पर चाँदी जैसी धारियाँ देखें और स्थानीय सलाह व लेबल पढ़े बिना दवा न डालें।',
        weatherResponse: 'यहाँ की जानकारी के अनुसार कल दोपहर हल्की बारिश संभव है। सिंचाई से पहले स्थानीय मौसम देखें; बारिश हो और मिट्टी नम रहे तो सिंचाई रोकें।',
        genericResponse: 'आइए, इसे ध्यान से समझें। खेत के अलग-अलग हिस्सों में कुछ पौधे देखें, बदलाव कब शुरू हुआ नोट करें और स्वस्थ पौधों से तुलना करें। फसल, विकास अवस्था और लक्षण बताएँ ताकि अगले कदम तय कर सकें।',
        diagnosisPrompt: 'इस फसल की तस्वीर में दिखने वाले संभावित संकेत बताइए। इसे पक्की बीमारी की पहचान न मानें।',
        assistantError: 'सहायक अभी उपलब्ध नहीं है। कृपया फिर से कोशिश करें।'
    },
    mr: {
        workspace: 'कार्यस्थळ',
        newChat: 'नवीन चॅट',
        chatHistory: 'चॅट इतिहास',
        cropGuide: 'पीक मार्गदर्शक',
        diseaseDetection: 'रोग ओळख',
        recentChats: 'अलीकडील चॅट',
        fieldStatus: 'तुमचे शेत चांगले दिसत आहे',
        farmer: 'शेतकरी · नाशिक',
        season: 'खरीप हंगाम · आठवडा ३',
        farmName: 'पाटील शेत',
        greeting: 'नमस्कार, रमेश.<br><em>आज तुमच्या शेतासाठी मी काय करू?</em>',
        welcomeCopy: 'पिके, हवामान किंवा पुढील कामाबद्दल काहीही विचारा.',
        suggestions: 'या गोष्टींपासून सुरुवात करूया',
        promptOnion: 'कांद्याचे पीक तपासा',
        promptWeather: 'या आठवड्याच्या हवामानाचे नियोजन',
        promptPests: 'किडीची सुरुवातीची लक्षणे ओळखा',
        promptPlan: 'पुढील शेतकामाचे नियोजन',
        composerPlaceholder: 'पीक, माती, कीड किंवा नियोजनाबद्दल विचारा...',
        addPhoto: 'फोटो जोडा',
        voice: 'बोला',
        privacyNote: 'उत्तर तयार करण्यासाठी संदेश आणि फोटो AI सेवेकडे पाठवले जातात. वैयक्तिक माहिती पाठवू नका.',
        readyToAttach: 'जोडण्यासाठी तयार',
        yourFarm: 'तुमचे शेत',
        fieldSnapshot: 'शेताची स्थिती',
        currentCrop: 'सध्याचे पीक',
        onionCrop: 'लाल कांदा',
        healthy: 'निरोगी',
        areaValue: '०.८ एकर',
        daysValue: '४२ दिवस',
        growthStage: 'वाढीची अवस्था',
        vegetative: 'वाढीची अवस्था',
        planting: 'लागवड',
        bulbing: 'कंद वाढ',
        harvest: 'काढणी',
        partlyCloudy: 'अंशतः ढगाळ',
        rainNote: 'उद्या दुपारी हलका पाऊस शक्य',
        comingUp: 'पुढील काम',
        nextFieldTask: 'पुढील शेतकाम',
        irrigationCheck: 'पाणी तपासा',
        tomorrowMorning: 'उद्या · सकाळी',
        viewCropGuide: 'पीक मार्गदर्शक पहा',
        yourConversations: 'तुमचे संवाद',
        historyTitle: 'चॅट इतिहास',
        historyLead: 'शेताबद्दलचा मागील संवाद पुढे सुरू ठेवा.',
        fieldNotes: 'शेत नोंदी',
        guideTitle: 'पीक मार्गदर्शक',
        guideLead: 'तुमच्या शेतातील पिकासाठी उपयुक्त मार्गदर्शन.',
        yourCurrentCrop: 'तुमचे सध्याचे पीक',
        onionGuideTitle: 'लाल कांद्याची लागवड',
        onionGuideCopy: 'निरोगी कांदे, योग्य पाणी आणि वेळेवर काढणीसाठी प्रत्येक टप्प्याची माहिती.',
        askAboutOnion: 'कांद्याबद्दल विचारा',
        thisWeek: 'या आठवड्यातील शेतकाम',
        weekThree: 'वाढीचा तिसरा आठवडा',
        water: 'पाणी',
        wateringTitle: 'ओलावा संतुलित ठेवा',
        wateringCopy: 'पाणी देण्यापूर्वी माती तपासा. कांद्याच्या मुळांना योग्य ओलावा हवा, पाणी साचू नये.',
        inspect: 'तपासा',
        inspectTitle: 'पानांचे नीट निरीक्षण करा',
        inspectCopy: 'विशेषतः उष्ण दिवसांत पानांवर चंदेरी रेघा किंवा लहान किडी तपासा.',
        weatherLabel: 'हवामान',
        weatherTitle: 'पावसाकडे लक्ष द्या',
        weatherCopy: 'उद्या पाऊस शक्य आहे. पाणी देण्यापूर्वी ताजा अंदाज पाहा.',
        cropHealth: 'पीक आरोग्य',
        diseaseTitle: 'चला, नीट पाहूया.',
        diseaseLead: 'बाधित रोपाचा स्पष्ट फोटो पाठवा. पुढे काय तपासावे यासाठी मी मदत करेन.',
        dropTitle: 'पिकाचा फोटो जोडा',
        dropCopy: 'चांगल्या नैसर्गिक प्रकाशात जवळून फोटो घ्या किंवा डिव्हाइसमधून निवडा.',
        chooseImage: 'फोटो निवडा',
        fileTypes: 'JPG, PNG किंवा WEBP · कमाल १० MB',
        imageReady: 'फोटो तपासणीसाठी तयार',
        reviewImage: 'हा फोटो पाहा',
        demoNotice: 'AI फोटोतील दृश्य संकेत सांगू शकते, पण रोगाची खात्री देऊ शकत नाही. कृषी अधिकाऱ्यांकडून तपासून घ्या.',
        photoTips: 'उपयुक्त फोटोसाठी सूचना',
        tipOne: 'बाधित पानाचा किंवा फळाचा जवळून फोटो घ्या.',
        tipTwo: 'नैसर्गिक प्रकाशात स्पष्ट फोटो घ्या.',
        tipThree: 'तुलनेसाठी रोपाचा निरोगी भागही दाखवा.',
        tipNote: 'फोटोमधून संकेत मिळतात, पण स्थानिक परिस्थिती महत्त्वाची आहे. शंका असल्यास कृषी अधिकाऱ्यांना विचारा.',
        ask: 'विचारा',
        guideShort: 'मार्गदर्शक',
        photo: 'फोटो',
        historyShort: 'इतिहास',
        assistant: 'खेतसाथी',
        you: 'तुम्ही',
        responseNote: 'सामान्य मार्गदर्शन. स्थानिक परिस्थिती आणि उत्पादनाचे लेबल तपासा.',
        attachment: 'फोटो जोडला',
        imageOnly: 'तुमचा फोटो या संवादात जोडला आहे. काय बदल दिसले ते सांगा किंवा फोटो तपासण्यासाठी रोग ओळख उघडा.',
        voiceUnsupported: 'या ब्राउझरमध्ये आवाजाने टाइप करणे उपलब्ध नाही.',
        listening: 'ऐकत आहे… थांबवण्यासाठी पुन्हा दाबा',
        emptyMessage: 'सुरुवात करण्यासाठी प्रश्न लिहा किंवा सूचना निवडा.',
        diagnosisPrototype: 'फोटो जोडला आहे. या प्रोटोटाइपमध्ये AI रोगनिदान सुरू नाही. पीक, बाधित भाग आणि लक्षणे कधी सुरू झाली ते नोंदवा; स्थानिक कृषी अधिकाऱ्यांशीही बोला.',
        cropGuideResponse: 'तुमचा लाल कांदा सध्या वाढीच्या अवस्थेत आहे. पाणी देण्यापूर्वी मातीतील ओलावा तपासा, पानांवरील चंदेरी रेघा पाहा आणि स्थानिक मार्गदर्शन व लेबल तपासल्याशिवाय औषध वापरू नका.',
        weatherResponse: 'उद्या दुपारी हलका पाऊस शक्य असल्याचे स्थानिक माहिती दर्शवते. पाणी देण्यापूर्वी ताजा अंदाज तपासा; पाऊस झाल्यास आणि माती ओली राहिल्यास सिंचन टाळा.',
        genericResponse: 'चला, हे नीट समजून घेऊ. शेतातील वेगवेगळ्या भागांतील काही रोपे तपासा, बदल कधी सुरू झाला ते नोंदवा आणि बाधित रोपांची निरोगी रोपांशी तुलना करा. पीक, वाढीची अवस्था आणि दिसणारी लक्षणे सांगा.',
        diagnosisPrompt: 'या पिकाच्या फोटोमध्ये दिसणारी संभाव्य लक्षणे सांगा. याला निश्चित रोगनिदान समजू नका.',
        assistantError: 'सहाय्यक सध्या उपलब्ध नाही. कृपया पुन्हा प्रयत्न करा.'
    }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let currentLanguage = localStorage.getItem('khetsathi-language') || 'en';
let selectedChat = null;
let attachedImage = null;
let recognition = null;
let conversationMessages = [];

function translatePage(language) {
    currentLanguage = translations[language] ? language : 'en';
    localStorage.setItem('khetsathi-language', currentLanguage);
    document.documentElement.lang = currentLanguage;
    $$('[data-i18n]').forEach((element) => {
        const value = translations[currentLanguage][element.dataset.i18n];
        if (value) element.innerHTML = value;
    });
    $$('[data-i18n-placeholder]').forEach((element) => {
        const value = translations[currentLanguage][element.dataset.i18nPlaceholder];
        if (value) element.placeholder = value;
    });
    $('#languageSelect').value = currentLanguage;
    if (recognition) recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'mr' ? 'mr-IN' : 'en-IN';
    refreshIcons();
}

function refreshIcons() {
    if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
}

function setView(name) {
    const viewId = name === 'history' ? 'historyView' : name === 'guide' ? 'guideView' : name === 'disease' ? 'diseaseView' : 'chatView';
    $$('.view').forEach((view) => view.classList.toggle('active', view.id === viewId));
    $$('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.view === name));
    $$('.mobile-bottom-nav button').forEach((button) => button.classList.toggle('active', button.dataset.view === name));
    const titleKey = name === 'history' ? 'chatHistory' : name === 'guide' ? 'cropGuide' : name === 'disease' ? 'diseaseDetection' : 'newChat';
    $('#pageTitle').dataset.i18n = titleKey;
    $('#pageTitle').innerHTML = translations[currentLanguage][titleKey];
    closeMobileSidebar();
    refreshIcons();
}

function closeMobileSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarScrim').classList.remove('visible');
}

function compressImage(dataUrl) {
    return new Promise((resolve) => {
        const image = new Image();
        image.onload = () => {
            const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
            const context = canvas.getContext('2d');
            if (!context) {
                resolve(dataUrl);
                return;
            }
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        image.onerror = () => resolve(dataUrl);
        image.src = dataUrl;
    });
}

function selectImage(file, mode) {
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > 10 * 1024 * 1024) {
        window.alert(currentLanguage === 'hi' ? 'कृपया १० MB से छोटी तस्वीर चुनें।' : currentLanguage === 'mr' ? 'कृपया १० MB पेक्षा लहान फोटो निवडा.' : 'Please choose an image smaller than 10 MB.');
        return;
    }
    const reader = new FileReader();
    reader.onload = async() => {
        const imageData = await compressImage(reader.result);
        if (mode === 'chat') {
            attachedImage = { name: file.name, url: imageData };
            $('#uploadThumb').src = imageData;
            $('#uploadName').textContent = file.name;
            $('#uploadPreview').hidden = false;
        } else {
            $('#diagnosisImage').src = imageData;
            $('#diagnosisFilename').textContent = file.name;
            $('#dropZone').hidden = true;
            $('#diagnosisPreview').hidden = false;
        }
    };
    reader.readAsDataURL(file);
}

function appendMessage(role, text, imageUrl = null) {
    const row = document.createElement('div');
    row.className = `message-row ${role}`;
    const avatar = document.createElement('span');
    avatar.className = 'message-avatar';
    avatar.innerHTML = role === 'assistant' ? '<i data-lucide="sprout"></i>' : '<span>RP</span>';
    const body = document.createElement('div');
    body.className = 'message-body';
    const meta = document.createElement('div');
    meta.className = 'message-meta';
    const author = document.createElement('strong');
    author.textContent = role === 'assistant' ? translations[currentLanguage].assistant : translations[currentLanguage].you;
    const time = document.createElement('span');
    time.textContent = new Intl.DateTimeFormat(currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'mr' ? 'mr-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit' }).format(new Date());
    meta.append(author, time);
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    if (imageUrl) {
        const image = document.createElement('img');
        image.src = imageUrl;
        image.alt = translations[currentLanguage].attachment;
        image.style.cssText = 'display:block;width:min(220px,100%);max-height:155px;object-fit:cover;border-radius:7px;margin-bottom:8px';
        bubble.append(image);
    }
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    bubble.append(paragraph);
    body.append(meta, bubble);
    row.append(avatar, body);
    $('#chatStream').append(row);
    $('#chatStream').classList.add('has-messages');
    $('#welcomeState').classList.add('is-hidden');
    $('#chatStream').scrollTop = $('#chatStream').scrollHeight;
    refreshIcons();
    return row;
}

function getDemoResponse(message, hasImage) {
    if (hasImage) return translations[currentLanguage].diagnosisPrototype;
    const normalized = message.toLowerCase();
    if (/weather|rain|forecast|मौसम|बारिश|हवामान|पाऊस/.test(normalized)) return translations[currentLanguage].weatherResponse;
    if (/onion|crop|प्याज़|कांदा|पीक|फसल/.test(normalized)) return translations[currentLanguage].cropGuideResponse;
    return translations[currentLanguage].genericResponse;
}

async function getAssistantResponse(message, imageData, messages) {
    if (location.protocol === 'file:') return getDemoResponse(message, Boolean(imageData));
    const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages, language: currentLanguage, imageData })
    });
    const result = await response.json();
    if (!response.ok || typeof result.reply !== 'string') throw new Error(result.error || 'Assistant request failed.');
    return result.reply;
}

async function sendMessage(text = $('#messageInput').value, imageOverride = null) {
    const message = text.trim();
    const image = imageOverride || (attachedImage ? attachedImage.url : null);
    if (!message && !image) {
        $('#messageInput').focus();
        return;
    }
    const userMessage = message || translations[currentLanguage].attachment;
    appendMessage('user', userMessage, image);
    conversationMessages.push({ role: 'user', content: userMessage });
    $('#messageInput').value = '';
    $('#messageInput').style.height = 'auto';
    attachedImage = null;
    $('#uploadPreview').hidden = true;
    const loadingRow = document.createElement('div');
    loadingRow.className = 'message-row assistant';
    loadingRow.innerHTML = '<span class="message-avatar"><i data-lucide="sprout"></i></span><div class="message-body"><div class="message-meta"><strong></strong></div><div class="typing-dots"><span></span><span></span><span></span></div></div>';
    $('.message-meta strong', loadingRow).textContent = translations[currentLanguage].assistant;
    $('#chatStream').append(loadingRow);
    refreshIcons();
    $('#chatStream').scrollTop = $('#chatStream').scrollHeight;
    let responseText;
    try {
        responseText = await getAssistantResponse(userMessage, image, conversationMessages.slice(-10));
    } catch {
        responseText = translations[currentLanguage].assistantError;
    }
    loadingRow.remove();
    conversationMessages.push({ role: 'assistant', content: responseText });
    const answer = appendMessage('assistant', responseText);
    const note = document.createElement('div');
    note.className = 'answer-note';
    note.innerHTML = '<i data-lucide="info"></i><span></span>';
    $('span', note).textContent = translations[currentLanguage].responseNote;
    $('.message-body', answer).append(note);
    refreshIcons();
    saveHistory(userMessage);
}

function saveHistory(message) {
    const list = $('#historyList');
    const label = message.length > 23 ? `${message.slice(0, 22)}…` : message;
    const existing = $$('.history-item', list).find((item) => item.dataset.chat === 'current');
    if (existing) {
        $('span', existing).textContent = label;
        return;
    }
    const item = document.createElement('button');
    item.className = 'history-item';
    item.dataset.chat = 'current';
    item.innerHTML = '<i data-lucide="message-square"></i><span></span><time>Now</time>';
    $('span', item).textContent = label;
    list.prepend(item);
    refreshIcons();
}

function startChatFromHistory(chat) {
    setView('chat');
    $('#chatStream').innerHTML = '';
    $('#chatStream').classList.remove('has-messages');
    $('#welcomeState').classList.add('is-hidden');
    const messages = {
        onion: ['I noticed silvery spots on a few onion leaves. What should I check?', 'Look for narrow silvery streaks and tiny dark specks, especially inside folded leaves. Check several plants in different parts of the field. A clear close-up photo can help you discuss next steps with your local agriculture officer.'],
        watering: ['How often should I run drip irrigation for my onions?', 'There is no single schedule for every field. Check moisture in the root zone and account for soil type, crop stage, and recent rain. Avoid keeping the bed waterlogged; your local agriculture extension service can help set a field-specific interval.'],
        market: ['How should I plan the timing of my onion harvest?', 'Harvest timing depends on maturity, weather, and local market conditions. Watch for tops falling over and necks drying, then check current guidance for your variety and area before scheduling harvest.']
    };
    const thread = messages[chat] || [translations[currentLanguage].emptyMessage, translations[currentLanguage].genericResponse];
    conversationMessages = [
        { role: 'user', content: thread[0] },
        { role: 'assistant', content: thread[1] }
    ];
    appendMessage('user', thread[0]);
    appendMessage('assistant', thread[1]);
    selectedChat = chat;
    refreshIcons();
}

function resetChat() {
    selectedChat = null;
    conversationMessages = [];
    $('#chatStream').innerHTML = '';
    $('#chatStream').classList.remove('has-messages');
    $('#welcomeState').classList.remove('is-hidden');
    $('#messageInput').value = '';
    attachedImage = null;
    $('#uploadPreview').hidden = true;
    setView('chat');
}

$('#languageSelect').addEventListener('change', (event) => translatePage(event.target.value));
$$('[data-view]').forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.view === 'chat' && button.classList.contains('nav-item')) resetChat();
    else setView(button.dataset.view);
}));
$$('[data-prompt]').forEach((button) => button.addEventListener('click', () => sendMessage(button.dataset.prompt)));
$('#sendButton').addEventListener('click', () => sendMessage());
$('#messageInput').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});
$('#messageInput').addEventListener('input', (event) => {
    event.target.style.height = 'auto';
    event.target.style.height = `${Math.min(event.target.scrollHeight, 140)}px`;
});
$('#uploadButton').addEventListener('click', () => $('#imageInput').click());
$('#imageInput').addEventListener('change', (event) => selectImage(event.target.files[0], 'chat'));
$('#removeUpload').addEventListener('click', () => {
    attachedImage = null;
    $('#uploadPreview').hidden = true;
    $('#imageInput').value = '';
});
$('#diseaseInput').addEventListener('change', (event) => selectImage(event.target.files[0], 'disease'));
$('#clearDiagnosis').addEventListener('click', () => {
    $('#diagnosisPreview').hidden = true;
    $('#dropZone').hidden = false;
    $('#diseaseInput').value = '';
});
$('#reviewImage').addEventListener('click', () => {
    const image = $('#diagnosisImage').src;
    setView('chat');
    sendMessage(translations[currentLanguage].diagnosisPrompt, image);
});
$('#startOnionChat').addEventListener('click', () => {
    setView('chat');
    sendMessage(translations[currentLanguage].promptOnion);
});
$('#menuToggle').addEventListener('click', () => {
    $('#sidebar').classList.add('open');
    $('#sidebarScrim').classList.add('visible');
});
$('#closeSidebar').addEventListener('click', closeMobileSidebar);
$('#sidebarScrim').addEventListener('click', closeMobileSidebar);
$('#historyList').addEventListener('click', (event) => {
    const item = event.target.closest('[data-chat]');
    if (item) startChatFromHistory(item.dataset.chat);
});
$$('.history-page-item').forEach((item) => item.addEventListener('click', () => startChatFromHistory(item.dataset.chat)));
$('#clearHistory').addEventListener('click', () => {
    if (window.confirm(currentLanguage === 'hi' ? 'हाल की चैट हटाएँ?' : currentLanguage === 'mr' ? 'अलीकडील चॅट काढायचे?' : 'Clear recent chats?')) $('#historyList').innerHTML = '';
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.interimResults = true;
    recognition.onresult = (event) => { $('#messageInput').value = [...event.results].map((result) => result[0].transcript).join(''); };
    recognition.onend = () => {
        $('#voiceButton').classList.remove('listening');
        $('span', $('#voiceButton')).textContent = translations[currentLanguage].voice;
    };
    recognition.onerror = () => {
        $('#voiceButton').classList.remove('listening');
        $('span', $('#voiceButton')).textContent = translations[currentLanguage].voice;
    };
    $('#voiceButton').addEventListener('click', () => {
        if ($('#voiceButton').classList.contains('listening')) recognition.stop();
        else {
            recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'mr' ? 'mr-IN' : 'en-IN';
            recognition.start();
            $('#voiceButton').classList.add('listening');
            $('span', $('#voiceButton')).textContent = translations[currentLanguage].listening;
        }
    });
} else {
    $('#voiceButton').addEventListener('click', () => window.alert(translations[currentLanguage].voiceUnsupported));
}

const dropZone = $('#dropZone');
['dragenter', 'dragover'].forEach((name) => dropZone.addEventListener(name, (event) => {
    event.preventDefault();
    dropZone.classList.add('dragging');
}));
['dragleave', 'drop'].forEach((name) => dropZone.addEventListener(name, (event) => {
    event.preventDefault();
    dropZone.classList.remove('dragging');
}));
dropZone.addEventListener('drop', (event) => selectImage(event.dataTransfer.files[0], 'disease'));
document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        resetChat();
    }
    if (event.key === 'Escape') closeMobileSidebar();
});

translatePage(currentLanguage);