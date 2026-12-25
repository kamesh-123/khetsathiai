const translations = {
    en: {
        workspace: 'WORKSPACE',
        newChat: 'New Chat',
        chatHistory: 'Chat History',
        cropGuide: 'Crop Guide',
        cropSearchEmpty: 'No crops match. Try a crop name, category, or common alias.',
        emergencyGuide: 'Emergency Guide',
        emergencyShort: 'Safety',
        offlineSafety: 'OFFLINE SAFETY',
        emergencyTitle: 'Emergency crop guide',
        emergencyLead: 'Use these basic checks when the internet or AI assistant is unavailable. This is not a substitute for emergency or agricultural expertise.',
        cropCalendar: 'Crop Calendar',
        calendarShort: 'Calendar',
        farmPlanning: 'FARM PLANNING',
        calendarLead: 'Plan sowing, irrigation, field checks, and harvest. Dates are general guidance and should be adjusted for local rainfall and official recommendations.',
        stateLabel: 'State',
        cropLabel: 'Crop',
        seasonLabel: 'Season',
        savedReminders: 'SAVED REMINDERS',
        reminderTitle: 'Your field tasks',
        saveReminder: 'Save selected plan',
        marketPrices: 'Market Prices',
        marketShort: 'Market',
        marketOverview: 'MANDI MARKET',
        marketLead: 'Compare modal, minimum, and maximum mandi prices. Always verify the latest rate with the local APMC before selling.',
        marketState: 'State',
        marketDistrict: 'District',
        marketCommodity: 'Commodity',
        refreshPrices: 'Refresh',
        salePlannerKicker: 'SELLING DECISION',
        salePlannerTitle: 'Compare your estimated net sale proceeds',
        salePlannerLead: 'Enter your quantity, costs and any actual buyer offer. Estimates use the price records above unless you enter a current offer.',
        saleQuantityLabel: 'Quantity to sell (quintal)',
        saleOtherCostsLabel: 'Other costs (total ₹)',
        salePlannerHint: 'Other costs apply to every option. Enter transport and mandi fees separately for each mandi. Add a buyer’s actual offer or leave it blank to estimate from the listed modal price.',
        saleColumnMandi: 'Mandi',
        saleColumnModal: 'Listed modal / quintal',
        saleColumnOffer: 'Actual offer / quintal',
        saleColumnTransport: 'Transport / quintal',
        saleColumnFees: 'Mandi fees / quintal',
        saleColumnNet: 'Estimated net proceeds',
        saleSaveButton: 'Save this comparison',
        saleSavedTitle: 'Saved sale comparisons on this device',
        saleDisclaimer: 'Planning estimate only—not a price guarantee or recommendation to sell. Prices can be stale or vary by quality, grade, fees and timing. Confirm today’s buyer quote and all deductions with the mandi before committing.',
        saleChooseCrop: 'Choose one crop in the market filter before comparing sale proceeds.',
        saleEnterQuantity: 'Enter a positive quantity and valid costs to compare estimated proceeds.',
        saleNoRows: 'No market rows are available for this filter. Choose another crop or location.',
        saleSavedEmpty: 'No saved comparisons yet.',
        saleSavedMessage: 'Comparison saved on this device. It is an estimate, not a confirmed sale price.',
        saleInputError: 'Enter a valid quantity and check the prices before saving.',
        saleActualOffer: 'Your entered offer',
        saleListedEstimate: 'Listed modal estimate',
        saleBreakEven: 'Break-even',
        saleHighest: 'Among the prices shown,',
        saleHighestSuffix: 'gives the highest estimated net proceeds',
        saleQuantityNote: 'Estimated quantity',
        saleLiveNotice: 'Official record shown above; still verify today’s buyer quote and deductions.',
        saleReferenceNotice: 'These are reference prices, not today’s verified offers. Enter an actual buyer offer above for a more useful comparison.',
        saleQuintal: 'quintal',
        salePerQuintal: '₹/quintal',
        saleBestEstimate: 'best estimate',
        saleSavedAt: 'Saved',
        marketCrop: 'Crop',
        marketMarket: 'Market',
        marketArrivals: 'Arrivals',
        marketModal: 'Modal',
        marketRange: 'Range',
        fieldProfiles: 'Field Profiles',
        fieldsShort: 'Fields',
        fieldOverview: 'MY FIELDS',
        fieldsLead: 'Keep separate details for each field and select a field before asking the assistant for advice.',
        activeField: 'ACTIVE FIELD',
        chooseField: 'Choose a field',
        noFieldSelected: 'Not selected',
        savedFields: 'SAVED FIELDS',
        fieldDetails: 'FIELD DETAILS',
        fieldName: 'Field name',
        fieldArea: 'Area',
        fieldCrop: 'Crop',
        fieldVariety: 'Variety',
        fieldStage: 'Growth stage',
        fieldSoil: 'Soil type',
        fieldIrrigation: 'Irrigation',
        fieldSowing: 'Sowing date',
        fieldLocation: 'Village / district',
        fieldNotesLabel: 'Field notes',
        deleteField: 'Delete',
        saveField: 'Save field',
        inputCostPlanner: 'Input-Cost Planner',
        costShort: 'Costs',
        costOverview: 'CROP INPUT PLANNING',
        costLead: 'Estimate seed, fertilizer, irrigation, labour, and pesticide spending for a field. These are planning values, not purchase quotes or treatment recommendations.',
        costDetails: 'PLAN DETAILS',
        costPlanTitle: 'Build a field budget',
        costPlanName: 'Plan name',
        costCrop: 'Crop',
        costArea: 'Area',
        costSeed: 'Seed',
        costFertilizer: 'Fertilizer',
        costIrrigation: 'Irrigation',
        costLabor: 'Labour',
        costPesticide: 'Pesticide / crop protection',
        costOther: 'Other inputs',
        saveCostPlan: 'Save plan',
        costCurrency: 'Amounts in INR',
        costEstimate: 'ESTIMATE',
        savedCostPlans: 'SAVED PLANS',
        costPlanList: 'Budget plans on this device',
        clearCostPlans: 'Clear plans',
        costPlanSaved: 'Budget plan saved on this device.',
        costPlanRemoved: 'Budget plan removed.',
        costPlansCleared: 'Saved budget plans cleared.',
        costPlanNameRequired: 'Enter a plan name before saving.',
        costPlansClearConfirm: 'Clear all saved input-cost plans?',
        yieldProfitTracker: 'Yield & Profit Tracker',
        yieldShort: 'Yield',
        yieldOverview: 'HARVEST PERFORMANCE',
        yieldLead: 'Record crop yield, sale price, and expenses for one field. Results remain on this device and are planning estimates, not accounting records.',
        yieldDetails: 'SEASON RECORD',
        yieldRecordTitle: 'Add a harvest result',
        yieldFieldName: 'Field / plan name',
        yieldCrop: 'Crop',
        yieldSeason: 'Season',
        yieldQuantity: 'Harvest quantity',
        yieldSalePrice: 'Average sale price',
        yieldExpenses: 'Total expenses',
        saveYieldRecord: 'Save record',
        yieldEstimate: 'ESTIMATE',
        yieldGrossLabel: 'Estimated sales',
        yieldNetProfit: 'Net estimate',
        savedYieldRecords: 'SAVED RECORDS',
        yieldRecordList: 'Season results on this device',
        clearYieldRecords: 'Clear records',
        yieldNameRequired: 'Enter a field or plan name.',
        yieldRecordSaved: 'Harvest record saved on this device.',
        yieldRecordRemoved: 'Harvest record removed.',
        yieldRecordsCleared: 'Saved harvest records cleared.',
        yieldClearConfirm: 'Clear all saved yield and profit records?',
        governmentSchemes: 'Government Schemes',
        schemesShort: 'Schemes',
        schemesOverview: 'OFFICIAL BENEFITS',
        schemesLead: 'Start with official government portals for PM-Kisan, crop insurance, farm credit, and state benefits. Eligibility and application dates must be confirmed on the current portal.',
        schemeSearch: 'Search schemes',
        schemeCategory: 'Category',
        schemeDisclaimer: 'KhetSathi does not determine eligibility or submit applications. Use official services and verify notices with your district agriculture office or bank.',
        communityReports: 'Community Reports',
        communityShort: 'Community',
        communityOverview: 'NEIGHBORHOOD FIELD WATCH',
        communityLead: 'Share general, non-personal observations about pests, rainfall, or crop conditions. This first version keeps reports on this device and does not publish them publicly.',
        communityDetails: 'NEW REPORT',
        communityFormTitle: 'Add a field observation',
        communityType: 'Observation type',
        communityCrop: 'Crop',
        communityPlace: 'Village / district',
        communityObservation: 'What did you observe?',
        saveCommunityReport: 'Save observation',
        communityPrivacyTitle: 'Local-only in this pilot',
        communityPrivacyCopy: 'Reports are stored only in this browser. Do not include names, phone numbers, exact house locations, or sensitive information.',
        savedCommunityReports: 'SAVED ON THIS DEVICE',
        communityListTitle: 'Recent observations',
        clearCommunityReports: 'Clear reports',
        communityObservationRequired: 'Describe the observation before saving.',
        communityReportSaved: 'Observation saved on this device.',
        communityReportRemoved: 'Observation removed.',
        communityReportsCleared: 'Saved observations cleared.',
        communityClearConfirm: 'Clear all saved community observations?',
        accountAndSync: 'Account & Sync',
        syncShort: 'Sync',
        syncOverview: 'PRIVATE DEVICE BACKUP',
        syncLead: 'Sign in with Supabase if you have an account. Saved fields, plans, alerts, diagnosis history, and community observations remain on this device; signing in does not sync them to the cloud.',
        syncExportTitle: 'Export data',
        syncExportCopy: 'Download a JSON backup file for this browser.',
        exportData: 'Export backup',
        syncImportTitle: 'Restore data',
        syncImportCopy: 'Choose a previously exported KhetSathi backup.',
        importData: 'Restore backup',
        syncClearTitle: 'Clear local app data',
        syncClearCopy: 'Remove saved plans and records from this device.',
        clearAppData: 'Clear data',
        adminDashboard: 'Admin Dashboard',
        adminOverview: 'LOCAL PILOT OVERVIEW',
        adminLead: 'View non-networked, device-local usage counts for the pilot. No farmer conversations or personal records are uploaded to this dashboard.',
        adminFields: 'Saved fields',
        adminCostPlans: 'Cost plans',
        adminYieldRecords: 'Yield records',
        adminCommunity: 'Community reports',
        adminDiagnosis: 'Diagnosis cases',
        adminReminders: 'Saved reminders',
        adminPrivacyTitle: 'Private pilot metrics',
        adminPrivacyCopy: 'Counts are calculated in this browser and reset only if the stored records or browser data are cleared.',
        weatherAlerts: 'Weather Alerts',
        alertsShort: 'Alerts',
        alertOverview: 'WEATHER WARNING',
        alertsLead: 'Review rain, heat, wind, thunderstorm, and frost risk near your selected location. Refresh data before making urgent field decisions.',
        refreshAlerts: 'Refresh alerts',
        alertPreferences: 'ALERT TYPES',
        alertPreferenceTitle: 'Choose warnings to show',
        expertConsultation: 'Expert Consultation',
        plansLabel: 'Plans & Pilot',
        businessLabel: 'Farm Business',
        plansOverview: 'PILOT PRICING',
        plansLead: 'A draft offer to test with farmers and FPOs. This preview collects no payment and does not send your interest to KhetSathi.',
        plansValueTitle: 'Farm value comes first',
        plansValueCopy: 'Farmers should pay only when the service helps them make a better field decision, avoid wasted inputs, or sell with better information.',
        plansPilotBadge: 'PROPOSED FARMER PILOT',
        plansSeasonTitle: 'Season Pack',
        plansSeasonUnit: '/ season · test price',
        plansSeasonCopy: 'A season-long bundle for one farmer to organize crop decisions and keep useful field records.',
        plansSeasonFeature1: 'Crop questions and photo case history',
        plansSeasonFeature2: 'Crop calendar and weather alerts',
        plansSeasonFeature3: 'Input-cost and harvest-profit records',
        plansSeasonFeature4: 'Prepare a case summary for an agriculture expert',
        plansSeasonFeature5: 'Compare estimated sale proceeds after mandi and transport costs',
        plansFarmerCta: 'Share pilot interest',
        plansPartnerBadge: 'FPO / NGO / COOPERATIVE',
        plansPartnerTitle: 'Group Pilot',
        plansCustomPrice: 'Custom',
        plansPartnerUnit: 'partner-funded',
        plansPartnerCopy: 'A sponsored rollout can keep farmer access free while the organization funds onboarding and local-language support.',
        plansPartnerFeature1: 'Start with one crop and a small farmer group',
        plansPartnerFeature2: 'Local-language onboarding and field feedback',
        plansPartnerFeature3: 'Agree success measures before the season',
        plansPartnerFeature4: 'Review results before expanding',
        plansPartnerCta: 'Share partner interest',
        plansProofTitle: 'Prove value before charging',
        plansProof1: 'Pilot with 50-100 farmers in one crop and a defined area.',
        plansProof2: 'Track field decisions, input spend, market outcomes, and repeat usage.',
        plansProof3: 'Ask farmers if the verified benefit is worth the proposed price.',
        plansNotice: 'This is a pricing proposal only. Online checkout, subscriptions, refunds, and business contact routing are not set up yet. Do not promise savings, expert response times, or treatment outcomes.',
        plansShareFarmer: 'I am interested in the KhetSathi Season Pack pilot (proposed test price: ₹299 per season). Please share details about eligibility, features, and start date.',
        plansSharePartner: 'Our organization is interested in discussing a KhetSathi group pilot for farmers. Please share the proposed scope, onboarding plan, and pricing.',
        plansShareSuccess: 'Pilot interest message is ready to share.',
        plansShareError: 'Could not open sharing or copy the message. Please try again.',
        expertOverview: 'OFFICIAL EXPERT SUPPORT',
        expertLead: 'Prepare a clear question for an agricultural expert, then continue through ICAR’s Kisan Sarathi service.',
        officialSourceTitle: 'Official ICAR-linked service',
        officialSourceCopy: 'ICAR Farmers’ Corner points farmers to Kisan Sarathi for personalized advice from agricultural experts and scientists at ICAR institutes and Krishi Vigyan Kendras.',
        verifySource: 'View ICAR Farmers’ Corner',
        expertSafety: 'For pesticide exposure, severe illness, fire, or immediate danger, seek local emergency help now; do not wait for an online consultation.',
        caseDetails: 'CASE DETAILS',
        prepareQuestion: 'Prepare your question',
        privateDraft: 'Draft stays in this page until you choose to copy it',
        expertCrop: 'Crop',
        expertStage: 'Growth stage',
        expertState: 'State',
        expertDistrict: 'District',
        expertQuestion: 'What do you need help with?',
        prepareSummary: 'Prepare summary',
        caseSummary: 'Consultation summary',
        copySummary: 'Copy summary',
        openKisanSarathi: 'Open Kisan Sarathi',
        expertDisclaimer: 'This app does not verify individual experts, transmit this draft, or book an appointment. Use Kisan Sarathi to check current availability and submit your request directly.',
        expertCopySuccess: 'Summary copied. Paste it into the official Kisan Sarathi form if you choose.',
        expertCopyManual: 'Summary selected. Copy it with Ctrl+C or your device’s copy command.',
        expertCopyError: 'Could not copy the summary. Select the text and copy it manually.',
        diseaseDetection: 'Disease Detection',
        recentChats: 'RECENT CHATS',
        fieldStatus: 'Your field is looking good',
        farmer: 'Farmer',
        season: 'CROP ADVISORY · INDIA',
        farmName: 'YOUR FARM',
        locationNotSet: 'Location not set',
        greeting: 'Namaskar.<br><em>Your crop, our focus.</em>',
        welcomeCopy: 'Crop health, soil, irrigation, pests, and harvest—share your crop, growth stage, and district for practical farm guidance.',
        suggestions: 'A FEW THINGS WE CAN FIGURE OUT',
        promptOnion: 'Get a crop check-up',
        promptWeather: "Plan around this week's weather",
        promptPests: 'Pest and pesticide guidance',
        promptPlan: 'Fertilizer and crop nutrition',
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
        growthStageUnset: 'Growth stage not set',
        fieldSelected: 'Selected',
        vegetative: 'Vegetative',
        planting: 'Planting',
        bulbing: 'Bulbing',
        harvest: 'Harvest',
        partlyCloudy: 'Partly cloudy',
        rainNote: 'Light showers possible tomorrow afternoon',
        defaultWeatherNote: 'Default Nashik forecast until you choose a location.',
        currentWeatherNote: 'Weather for your selected location.',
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
        wateringCopy: 'Check soil before irrigating. Keep moisture even and avoid standing water around the crop.',
        inspect: 'INSPECT',
        inspectTitle: 'Look closely at leaves',
        inspectCopy: 'Inspect new growth, leaves, and stems for unusual marks, insects, wilting, or color changes.',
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
        diagnosisFormTitle: 'Add details to guide the review',
        diagnosisFormPrivacy: 'On the deployed app, details and photo are sent to AI only when you choose Review. The local demo uses a canned reply.',
        diagnosisCrop: 'Crop',
        diagnosisStage: 'Growth stage',
        diagnosisArea: 'Approximate affected area',
        diagnosisSymptoms: 'Symptoms observed',
        diagnosisCropPlaceholder: 'e.g. tomato',
        diagnosisStagePlaceholder: 'e.g. flowering',
        diagnosisAreaPlaceholder: 'e.g. 3 plants or 10% of field',
        diagnosisSymptomsPlaceholder: 'Describe what changed and when it started.',
        diagnosisMissingSymptoms: 'Describe the symptoms before reviewing this photo.',
        diagnosisHistoryEyebrow: 'ON THIS DEVICE',
        diagnosisHistoryTitle: 'Recent diagnosis cases',
        diagnosisHistoryCopy: 'Your last five cases, with reduced-size photos, stay in this browser.',
        clearDiagnosisHistory: 'Clear history',
        diagnosisHistoryEmpty: 'No saved cases yet. Reviewed cases will appear here.',
        diagnosisHistorySaved: 'Case saved on this device.',
        diagnosisHistoryError: 'Could not save this case on this device. Your review can still continue.',
        diagnosisHistoryStorageError: 'Could not read local diagnosis history. Check this browser’s storage settings.',
        diagnosisHistoryContinue: 'This case could not be saved in local history. Continue and send the photo and details to the AI service?',
        diagnosisHistoryLoaded: 'Saved case loaded. Review it again or update its details.',
        diagnosisHistoryCleared: 'Diagnosis history cleared from this device.',
        diagnosisHistoryClearError: 'Could not clear local diagnosis history. Check this browser’s storage settings.',
        diagnosisHistoryClearConfirm: 'Clear all saved diagnosis cases from this device?',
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
        voiceReady: 'Speak now. Your question will send when you finish.',
        voiceDenied: 'Microphone access was denied. Allow it in your browser settings.',
        voiceNoSpeech: 'No speech detected. Try again.',
        voiceNetwork: 'Voice recognition needs an internet connection in this browser.',
        voiceError: 'Voice input could not start. Please try again.',
        speakReply: 'Read this reply aloud',
        stopSpeaking: 'Stop reading',
        speechUnsupported: 'Speech playback is not available in this browser.',
        speechError: 'Could not play speech. Check that your browser has a voice for this language.',
        emptyMessage: 'Type a question or choose one of the suggestions to get started.',
        diagnosisPrototype: 'This local demo does not analyze photos with AI. Treat the image and symptom details as clues, not a diagnosis, and verify concerns with a local agriculture officer.',
        cropGuideResponse: 'For your red onion, use the following low-risk checks based on a possible vegetative-stage problem.\n\n**What to check**\n- Test soil moisture 5-10 cm deep before irrigation; onion roots need even moisture, not waterlogging.\n- Inspect several plants for silvery streaks, insects, leaf yellowing, soft necks, or bulb spots.\n- Compare affected plants with healthy plants and note when symptoms began.\n\n**What to avoid**\nDo not apply a pesticide or fertilizer until the cause and local approved guidance are confirmed.\n\n**Useful details**\n1. Growth stage and variety\n2. District and recent weather\n3. Symptoms, affected area, soil type, and treatments already used',
        weatherResponse: 'The local snapshot shows light showers are possible tomorrow afternoon. Check a current local forecast before irrigating; skip irrigation if useful rain arrives and the soil stays moist.',
        genericResponse: 'Let us narrow this down carefully from safe observations.\n\n**First checks**\n- Inspect 3-5 plants in several parts of the field.\n- Compare healthy and affected plants.\n- Note symptom start date, affected area, soil moisture, recent weather, and treatments already used.\n\n**Do not assume**\nWater stress, nutrient deficiency, insects, fungi, viruses, and weather damage can look similar.\n\n**Please share**\n1. Crop, variety, and growth stage\n2. District and soil type\n3. Visible symptoms and any product already used',
        diagnosisPrompt: 'Please describe possible visible signs in this crop photo. Do not treat this as a confirmed diagnosis.',
        assistantError: 'The assistant is temporarily unavailable. Please try again.'
    },
    hi: {
        workspace: 'कार्यस्थान',
        newChat: 'नई चैट',
        chatHistory: 'चैट इतिहास',
        cropGuide: 'फसल मार्गदर्शिका',
        cropSearchEmpty: 'कोई फसल नहीं मिली। फसल का नाम, श्रेणी या प्रचलित नाम खोजें।',
        emergencyGuide: 'आपातकालीन मार्गदर्शिका',
        emergencyShort: 'सुरक्षा',
        offlineSafety: 'ऑफ़लाइन सुरक्षा',
        emergencyTitle: 'आपातकालीन फसल मार्गदर्शिका',
        emergencyLead: 'इंटरनेट या AI सहायक उपलब्ध न हो तब ये बुनियादी जाँचें अपनाएँ। यह आपातकालीन या कृषि विशेषज्ञ सलाह का विकल्प नहीं है।',
        cropCalendar: 'फसल कैलेंडर',
        calendarShort: 'कैलेंडर',
        farmPlanning: 'खेत की योजना',
        calendarLead: 'बुवाई, सिंचाई, खेत की जाँच और कटाई की योजना बनाएँ। स्थानीय बारिश और आधिकारिक सलाह के अनुसार तारीखें बदलें।',
        stateLabel: 'राज्य',
        cropLabel: 'फसल',
        seasonLabel: 'मौसम',
        savedReminders: 'सहेजे गए रिमाइंडर',
        reminderTitle: 'आपके खेत के काम',
        saveReminder: 'चयनित योजना सहेजें',
        marketPrices: 'बाजार भाव',
        marketShort: 'बाजार',
        marketOverview: 'मंडी बाजार',
        marketLead: 'मॉडल, न्यूनतम और अधिकतम मंडी भाव देखें। बेचने से पहले स्थानीय APMC से ताज़ा दर जाँचें।',
        marketState: 'राज्य',
        marketDistrict: 'जिला',
        marketCommodity: 'फसल',
        refreshPrices: 'ताज़ा करें',
        salePlannerKicker: 'बेचने का निर्णय',
        salePlannerTitle: 'खर्च घटाकर अनुमानित बिक्री राशि की तुलना करें',
        salePlannerLead: 'मात्रा, खर्च और खरीदार का वास्तविक भाव भरें। वास्तविक भाव न भरने पर ऊपर दिखे भाव से अनुमान बनेगा।',
        saleQuantityLabel: 'बेचने की मात्रा (क्विंटल)',
        saleOtherCostsLabel: 'अन्य खर्च (कुल ₹)',
        salePlannerHint: 'अन्य खर्च हर मंडी के लिए समान लागू होंगे। हर मंडी की ढुलाई और शुल्क अलग भरें। वास्तविक खरीदार भाव भरें या खाली छोड़कर सूची के मॉडल भाव से अनुमान लें।',
        saleColumnMandi: 'मंडी',
        saleColumnModal: 'दिखाया मॉडल भाव / क्विंटल',
        saleColumnOffer: 'खरीदार का भाव / क्विंटल',
        saleColumnTransport: 'ढुलाई / क्विंटल',
        saleColumnFees: 'मंडी शुल्क / क्विंटल',
        saleColumnNet: 'खर्च के बाद अनुमान',
        saleSaveButton: 'तुलना सहेजें',
        saleSavedTitle: 'इस डिवाइस पर सहेजी तुलना',
        saleDisclaimer: 'यह केवल योजना का अनुमान है—भाव की गारंटी या बेचने की सलाह नहीं। भाव गुणवत्ता, ग्रेड, शुल्क और समय के अनुसार बदल सकते हैं। बिक्री तय करने से पहले आज का खरीदार भाव और सभी कटौतियाँ मंडी से जाँचें।',
        saleChooseCrop: 'बिक्री राशि की तुलना करने से पहले मंडी फ़िल्टर में एक फसल चुनें।',
        saleEnterQuantity: 'अनुमान की तुलना के लिए सकारात्मक मात्रा और सही खर्च भरें।',
        saleNoRows: 'इस फ़िल्टर के लिए मंडी भाव नहीं हैं। दूसरी फसल या जगह चुनें।',
        saleSavedEmpty: 'अभी कोई तुलना सहेजी नहीं गई है।',
        saleSavedMessage: 'तुलना इस डिवाइस पर सहेजी गई। यह अनुमान है, पक्का बिक्री भाव नहीं।',
        saleInputError: 'सहेजने से पहले मात्रा सही भरें और भाव जाँचें।',
        saleActualOffer: 'आपका भरा खरीदार भाव',
        saleListedEstimate: 'दिखाए मॉडल भाव का अनुमान',
        saleBreakEven: 'लागत बराबर भाव',
        saleHighest: 'दिखाए गए भावों में',
        saleHighestSuffix: 'का अनुमानित शुद्ध बिक्री मूल्य सबसे अधिक है',
        saleQuantityNote: 'अनुमानित मात्रा',
        saleLiveNotice: 'ऊपर सरकारी रिकॉर्ड है; फिर भी आज का खरीदार भाव और कटौतियाँ जाँचें।',
        saleReferenceNotice: 'ये संदर्भ भाव हैं, आज के पक्के खरीदार भाव नहीं। बेहतर तुलना के लिए ऊपर वास्तविक खरीदार भाव भरें।',
        saleQuintal: 'क्विंटल',
        salePerQuintal: '₹/क्विंटल',
        saleBestEstimate: 'सबसे अच्छा अनुमान',
        saleSavedAt: 'सहेजा',
        marketCrop: 'फसल',
        marketMarket: 'बाजार',
        marketArrivals: 'आवक',
        marketModal: 'मॉडल',
        marketRange: 'सीमा',
        fieldProfiles: 'खेत प्रोफ़ाइल',
        fieldsShort: 'खेत',
        fieldOverview: 'मेरे खेत',
        fieldsLead: 'हर खेत की अलग जानकारी रखें और सलाह पूछने से पहले खेत चुनें।',
        savedFields: 'सहेजे गए खेत',
        fieldDetails: 'खेत की जानकारी',
        fieldName: 'खेत का नाम',
        fieldArea: 'क्षेत्रफल',
        fieldCrop: 'फसल',
        fieldVariety: 'किस्म',
        fieldSoil: 'मिट्टी का प्रकार',
        fieldIrrigation: 'सिंचाई',
        fieldSowing: 'बुवाई की तारीख',
        fieldLocation: 'गाँव / जिला',
        fieldNotesLabel: 'खेत की टिप्पणियाँ',
        deleteField: 'हटाएँ',
        saveField: 'खेत सहेजें',
        weatherAlerts: 'मौसम चेतावनी',
        alertsShort: 'चेतावनी',
        alertOverview: 'मौसम चेतावनी',
        alertsLead: 'चयनित स्थान पर बारिश, गर्मी, हवा, बिजली और पाला का जोखिम देखें। ज़रूरी खेत के फैसले से पहले मौसम ताज़ा करें।',
        refreshAlerts: 'चेतावनी ताज़ा करें',
        alertPreferences: 'चेतावनी प्रकार',
        alertPreferenceTitle: 'दिखाने हेतु चेतावनी चुनें',
        expertConsultation: 'कृषि विशेषज्ञ से सलाह',
        plansLabel: 'योजनाएँ और पायलट',
        plansOverview: 'पायलट मूल्य',
        plansLead: 'किसानों और FPO के साथ जाँचने के लिए प्रस्तावित योजना। इस पूर्वावलोकन में न भुगतान लिया जाता है, न आपकी रुचि खेतसाथी तक पहुँचती है।',
        plansValueTitle: 'पहले खेत को फायदा',
        plansValueCopy: 'किसान तभी भुगतान करें जब सेवा बेहतर खेती का निर्णय लेने, बेकार खर्च घटाने या बिक्री की बेहतर जानकारी पाने में मदद करे।',
        plansPilotBadge: 'किसानों के लिए प्रस्तावित पायलट',
        plansSeasonTitle: 'सीज़न पैक',
        plansSeasonUnit: '/ सीज़न · परीक्षण मूल्य',
        plansSeasonCopy: 'एक किसान के लिए पूरे सीज़न की फसल सलाह और खेत के उपयोगी रिकॉर्ड व्यवस्थित करने का पैक।',
        plansSeasonFeature1: 'फसल संबंधी सवाल और तस्वीरों का केस इतिहास',
        plansSeasonFeature2: 'फसल कैलेंडर और मौसम चेतावनी',
        plansSeasonFeature3: 'खेती की लागत और कटाई के लाभ का रिकॉर्ड',
        plansSeasonFeature4: 'कृषि विशेषज्ञ के लिए केस सारांश तैयार करें',
        plansSeasonFeature5: 'मंडी और ढुलाई खर्च घटाकर अनुमानित बिक्री राशि की तुलना',
        plansFarmerCta: 'पायलट में रुचि साझा करें',
        plansPartnerBadge: 'FPO / NGO / सहकारी संस्था',
        plansPartnerTitle: 'समूह पायलट',
        plansCustomPrice: 'बातचीत से',
        plansPartnerUnit: 'संस्था द्वारा प्रायोजित',
        plansPartnerCopy: 'संस्था शुरुआत और स्थानीय भाषा सहायता का खर्च दे सकती है, ताकि किसानों को सेवा मुफ्त मिले।',
        plansPartnerFeature1: 'एक फसल और छोटे किसान समूह से शुरुआत',
        plansPartnerFeature2: 'स्थानीय भाषा में शुरुआत और खेत से प्रतिक्रिया',
        plansPartnerFeature3: 'सीज़न से पहले सफलता के माप तय करें',
        plansPartnerFeature4: 'आगे बढ़ने से पहले परिणाम देखें',
        plansPartnerCta: 'साझेदारी में रुचि साझा करें',
        plansProofTitle: 'शुल्क से पहले फायदा साबित करें',
        plansProof1: 'एक फसल और तय क्षेत्र में 50-100 किसानों के साथ पायलट करें।',
        plansProof2: 'खेती के निर्णय, खर्च, बिक्री के नतीजे और दोबारा उपयोग मापें।',
        plansProof3: 'किसानों से पूछें कि साबित हुआ फायदा प्रस्तावित मूल्य के योग्य है या नहीं।',
        plansNotice: 'यह सिर्फ मूल्य प्रस्ताव है। ऑनलाइन भुगतान, सदस्यता, रिफंड और व्यापार संपर्क अभी सेट नहीं हैं। बचत, विशेषज्ञ के जवाब का समय या उपचार के नतीजे की गारंटी न दें।',
        plansShareFarmer: 'मुझे खेतसाथी सीज़न पैक पायलट में रुचि है (प्रस्तावित परीक्षण मूल्य: ₹299 प्रति सीज़न)। कृपया पात्रता, सुविधाएँ और शुरुआत की तारीख बताएँ।',
        plansSharePartner: 'हमारा संगठन किसानों के लिए खेतसाथी समूह पायलट पर चर्चा करना चाहता है। कृपया दायरा, शुरुआत की योजना और मूल्य बताएँ।',
        plansShareSuccess: 'पायलट में रुचि का संदेश साझा करने के लिए तैयार है।',
        plansShareError: 'साझा करने या संदेश कॉपी करने की सुविधा नहीं खुली। फिर कोशिश करें।',
        expertOverview: 'आधिकारिक विशेषज्ञ सहायता',
        expertLead: 'कृषि विशेषज्ञ के लिए अपना सवाल तैयार करें और ICAR की किसान सारथी सेवा से आगे बढ़ें।',
        officialSourceTitle: 'ICAR से जुड़ी आधिकारिक सेवा',
        officialSourceCopy: 'ICAR Farmers’ Corner किसानों को ICAR संस्थानों और कृषि विज्ञान केंद्रों के विशेषज्ञों से व्यक्तिगत सलाह के लिए किसान सारथी पर भेजता है।',
        verifySource: 'ICAR Farmers’ Corner देखें',
        expertSafety: 'कीटनाशक के संपर्क, गंभीर बीमारी, आग या तत्काल खतरे में ऑनलाइन सलाह की प्रतीक्षा न करें; तुरंत स्थानीय आपातकालीन सहायता लें।',
        caseDetails: 'समस्या की जानकारी',
        prepareQuestion: 'अपना सवाल तैयार करें',
        privateDraft: 'जब तक आप कॉपी न करें, यह मसौदा इसी पेज पर रहेगा',
        expertCrop: 'फसल',
        expertStage: 'विकास अवस्था',
        expertState: 'राज्य',
        expertDistrict: 'जिला',
        expertQuestion: 'आपको किस बात में मदद चाहिए?',
        prepareSummary: 'सारांश तैयार करें',
        caseSummary: 'सलाह के लिए सारांश',
        copySummary: 'सारांश कॉपी करें',
        openKisanSarathi: 'किसान सारथी खोलें',
        expertDisclaimer: 'यह ऐप व्यक्तिगत विशेषज्ञों की पुष्टि, मसौदे का प्रेषण या अपॉइंटमेंट बुक नहीं करता। उपलब्धता जाँचने और अनुरोध भेजने के लिए किसान सारथी का उपयोग करें।',
        expertCopySuccess: 'सारांश कॉपी हो गया। चाहें तो इसे आधिकारिक किसान सारथी फ़ॉर्म में पेस्ट करें।',
        expertCopyManual: 'सारांश चुना गया है। Ctrl+C या अपने डिवाइस के कॉपी विकल्प से कॉपी करें।',
        expertCopyError: 'सारांश कॉपी नहीं हुआ। टेक्स्ट चुनकर मैन्युअल रूप से कॉपी करें।',
        diseaseDetection: 'रोग पहचान',
        recentChats: 'हाल की चैट',
        fieldStatus: 'आपका खेत अच्छा दिख रहा है',
        farmer: 'किसान',
        season: 'फसल सलाह · भारत',
        farmName: 'आपका खेत',
        locationNotSet: 'स्थान सेट नहीं है',
        greeting: 'नमस्कार।<br><em>आपकी फसल, हमारा ध्यान।</em>',
        welcomeCopy: 'फसल, मिट्टी, सिंचाई, कीट और कटाई पर व्यावहारिक सलाह के लिए फसल, अवस्था और ज़िला बताएँ।',
        suggestions: 'इन बातों से शुरुआत कर सकते हैं',
        promptOnion: 'फसल की स्थिति जानें',
        promptWeather: 'इस सप्ताह के मौसम की योजना',
        promptPests: 'कीट और कीटनाशक मार्गदर्शन',
        promptPlan: 'खाद और फसल पोषण',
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
        growthStageUnset: 'विकास अवस्था सेट नहीं है',
        fieldSelected: 'चयनित',
        vegetative: 'वनस्पति अवस्था',
        planting: 'रोपाई',
        bulbing: 'कंद बनना',
        harvest: 'कटाई',
        partlyCloudy: 'आंशिक बादल',
        rainNote: 'कल दोपहर हल्की बारिश संभव',
        defaultWeatherNote: 'स्थान चुनने तक नासिक का डिफ़ॉल्ट पूर्वानुमान।',
        currentWeatherNote: 'आपके चुने हुए स्थान का मौसम।',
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
        diagnosisFormTitle: 'जाँच के लिए फसल का विवरण दें',
        diagnosisFormPrivacy: 'तैनात ऐप में तस्वीर और विवरण केवल जाँच चुनने पर AI को भेजे जाते हैं। स्थानीय डेमो तयशुदा जवाब देता है।',
        diagnosisCrop: 'फसल',
        diagnosisStage: 'विकास अवस्था',
        diagnosisArea: 'प्रभावित क्षेत्र (अनुमानित)',
        diagnosisSymptoms: 'दिखने वाले लक्षण',
        diagnosisCropPlaceholder: 'जैसे, टमाटर',
        diagnosisStagePlaceholder: 'जैसे, फूल आने की अवस्था',
        diagnosisAreaPlaceholder: 'जैसे, ३ पौधे या खेत का १०%',
        diagnosisSymptomsPlaceholder: 'क्या बदलाव दिखा और कब शुरू हुआ, बताएँ।',
        diagnosisMissingSymptoms: 'तस्वीर जाँचने से पहले लक्षण बताएँ।',
        diagnosisHistoryEyebrow: 'इस डिवाइस पर',
        diagnosisHistoryTitle: 'हाल की फसल जाँच',
        diagnosisHistoryCopy: 'पिछली पाँच जाँचें छोटी तस्वीरों के साथ इसी ब्राउज़र में रहेंगी।',
        clearDiagnosisHistory: 'इतिहास मिटाएँ',
        diagnosisHistoryEmpty: 'अभी कोई जाँच सहेजी नहीं गई है। जाँची गई तस्वीरें यहाँ दिखेंगी।',
        diagnosisHistorySaved: 'जाँच इस डिवाइस पर सहेजी गई।',
        diagnosisHistoryError: 'इस डिवाइस पर जाँच सहेजी नहीं जा सकी। आप फिर भी समीक्षा जारी रख सकते हैं।',
        diagnosisHistoryStorageError: 'इस ब्राउज़र का स्थानीय इतिहास नहीं पढ़ा जा सका। स्टोरेज सेटिंग जाँचें।',
        diagnosisHistoryContinue: 'यह जाँच स्थानीय इतिहास में नहीं सहेजी जा सकी। क्या तस्वीर और विवरण AI सेवा को भेजकर आगे बढ़ें?',
        diagnosisHistoryLoaded: 'सहेजी गई जाँच खुली। फिर से जाँचें या विवरण बदलें।',
        diagnosisHistoryCleared: 'इस डिवाइस से फसल जाँच का इतिहास मिटा दिया गया।',
        diagnosisHistoryClearError: 'स्थानीय इतिहास नहीं मिटाया जा सका। ब्राउज़र की स्टोरेज सेटिंग जाँचें।',
        diagnosisHistoryClearConfirm: 'क्या इस डिवाइस से सभी सहेजी गई जाँचें मिटानी हैं?',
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
        voiceReady: 'बोलना शुरू करें। रुकने पर आपका सवाल भेजा जाएगा।',
        voiceDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें।',
        voiceNoSpeech: 'आवाज़ नहीं मिली। फिर से कोशिश करें।',
        voiceNetwork: 'इस ब्राउज़र में आवाज़ पहचानने के लिए इंटरनेट चाहिए।',
        voiceError: 'आवाज़ इनपुट शुरू नहीं हो सका। फिर से कोशिश करें।',
        speakReply: 'जवाब सुनें',
        stopSpeaking: 'पढ़ना रोकें',
        speechUnsupported: 'इस ब्राउज़र में आवाज़ चलाना उपलब्ध नहीं है।',
        speechError: 'आवाज़ नहीं चल सकी। इस भाषा की ब्राउज़र आवाज़ जाँचें।',
        emptyMessage: 'शुरू करने के लिए सवाल लिखें या सुझाव चुनें।',
        diagnosisPrototype: 'इस स्थानीय डेमो में AI तस्वीर की जाँच नहीं करता। तस्वीर और लक्षणों को केवल संकेत मानें, पक्की पहचान नहीं; कृषि अधिकारी से जाँचें।',
        cropGuideResponse: 'लाल प्याज़ के लिए यह सुरक्षित जाँच करें।\n\n**तुरंत जाँचें**\n- सिंचाई से पहले मिट्टी को 5-10 सेंटीमीटर गहराई तक देखकर नमी जाँचें।\n- खेत के कई पौधों पर पत्तियों की सिलवरी धारियाँ, कीट, पीला पड़ना और नरम बल्ब देखें।\n- प्रभावित पौधों की स्वस्थ पौधों से तुलना करें और लक्षण कब शुरू हुए लिखें।\n\n**सावधानी**\nकारण निश्चित हुए बिना कोई दवा या उर्वरक न डालें। सटीक दवा का फैसला स्वीकृत लेबल या स्थानीय कृषि अधिकारी से करें।\n\n**ये 3 बातें बताएँ**\n1. किस्म और फसल की अवस्था\n2. जिला और हाल का मौसम\n3. लक्षण, प्रभावित क्षेत्र और पहले इस्तेमाल किया गया कोई उत्पाद',
        weatherResponse: 'यहाँ की जानकारी के अनुसार कल दोपहर हल्की बारिश संभव है। सिंचाई से पहले स्थानीय मौसम देखें; बारिश हो और मिट्टी नम रहे तो सिंचाई रोकें।',
        genericResponse: 'आइए इसे सुरक्षित निरीक्षण से समझते हैं।\n\n**पहले जाँचें**\n- खेत के अलग-अलग हिस्सों से 3-5 स्वस्थ और प्रभावित पौधे देखें।\n- लक्षण कब शुरू हुए, कितना क्षेत्र प्रभावित है और मिट्टी की नमी दर्ज करें।\n- हाल की बारिश, सिंचाई और पहले इस्तेमाल की गई दवा/खाद लिखें।\n\n**निश्चित न मानें**\nपानी की कमी, पोषक तत्व की कमी, कीट, फफूंद, वायरस और मौसम का असर देखने में समान हो सकता है।\n\n**कृपया 3 बातें बताएँ**\n1. फसल, किस्म और विकास अवस्था\n2. जिला और मिट्टी का प्रकार\n3. लक्षण और पहले इस्तेमाल किया गया उत्पाद',
        diagnosisPrompt: 'इस फसल की तस्वीर में दिखने वाले संभावित संकेत बताइए। इसे पक्की बीमारी की पहचान न मानें।',
        assistantError: 'सहायक अभी उपलब्ध नहीं है। कृपया फिर से कोशिश करें।'
    },
    mr: {
        workspace: 'कार्यस्थळ',
        newChat: 'नवीन चॅट',
        chatHistory: 'चॅट इतिहास',
        cropGuide: 'पीक मार्गदर्शक',
        cropSearchEmpty: 'कोणतेही पीक सापडले नाही. पिकाचे नाव, वर्ग किंवा प्रचलित नाव शोधा.',
        emergencyGuide: 'आपत्कालीन मार्गदर्शक',
        emergencyShort: 'सुरक्षा',
        offlineSafety: 'ऑफलाइन सुरक्षितता',
        emergencyTitle: 'आपत्कालीन पीक मार्गदर्शक',
        emergencyLead: 'इंटरनेट किंवा AI सहाय्यक उपलब्ध नसताना हे प्राथमिक तपशील वापरा. हे आपत्कालीन किंवा कृषी तज्ज्ञांच्या सल्ल्याचा पर्याय नाही.',
        cropCalendar: 'पीक दिनदर्शिका',
        calendarShort: 'दिनदर्शिका',
        farmPlanning: 'शेत नियोजन',
        calendarLead: 'पेरणी, सिंचन, शेत तपासणी आणि काढणीची योजना करा. स्थानिक पाऊस आणि अधिकृत सल्ल्यानुसार तारखा बदला.',
        stateLabel: 'राज्य',
        cropLabel: 'पीक',
        seasonLabel: 'हंगाम',
        savedReminders: 'जतन केलेले स्मरणपत्र',
        reminderTitle: 'तुमची शेतकामे',
        saveReminder: 'निवडलेली योजना जतन करा',
        marketPrices: 'बाजारभाव',
        marketShort: 'बाजार',
        marketOverview: 'मंडी बाजार',
        marketLead: 'मॉडल, किमान आणि कमाल मंडीभाव तपासा. विक्रीपूर्वी स्थानिक APMC कडून ताजे भाव निश्चित करा.',
        marketState: 'राज्य',
        marketDistrict: 'जिल्हा',
        marketCommodity: 'पीक',
        refreshPrices: 'ताजे करा',
        salePlannerKicker: 'विक्रीचा निर्णय',
        salePlannerTitle: 'खर्च वजा करून अंदाजे विक्री रकमेची तुलना करा',
        salePlannerLead: 'प्रमाण, खर्च आणि खरेदीदाराचा प्रत्यक्ष भाव भरा. प्रत्यक्ष भाव न भरल्यास वरील नोंदीतील भावावर अंदाज होईल.',
        saleQuantityLabel: 'विक्रीचे प्रमाण (क्विंटल)',
        saleOtherCostsLabel: 'इतर खर्च (एकूण ₹)',
        salePlannerHint: 'इतर खर्च प्रत्येक मंडीसाठी समान धरले जातील. प्रत्येक मंडीसाठी वाहतूक आणि शुल्क वेगळे भरा. प्रत्यक्ष खरेदीदार भाव भरा किंवा रिकामे ठेवून दाखवलेल्या मॉडेल भावाचा अंदाज घ्या.',
        saleColumnMandi: 'मंडी',
        saleColumnModal: 'दाखवलेला मॉडेल भाव / क्विंटल',
        saleColumnOffer: 'खरेदीदाराचा भाव / क्विंटल',
        saleColumnTransport: 'वाहतूक / क्विंटल',
        saleColumnFees: 'मंडी शुल्क / क्विंटल',
        saleColumnNet: 'खर्चानंतरचा अंदाज',
        saleSaveButton: 'तुलना जतन करा',
        saleSavedTitle: 'या डिव्हाइसवरील जतन केलेल्या तुलना',
        saleDisclaimer: 'हा फक्त नियोजनाचा अंदाज आहे—भावाची हमी किंवा विक्रीचा सल्ला नाही. गुणवत्ता, दर्जा, शुल्क आणि वेळेनुसार भाव बदलू शकतात. विक्री ठरवण्यापूर्वी आजचा खरेदीदार भाव आणि सर्व कपाती मंडीत तपासा.',
        saleChooseCrop: 'विक्री रकमेची तुलना करण्यापूर्वी मंडी फिल्टरमध्ये एक पीक निवडा.',
        saleEnterQuantity: 'अंदाजाची तुलना करण्यासाठी सकारात्मक प्रमाण आणि योग्य खर्च भरा.',
        saleNoRows: 'या फिल्टरसाठी मंडी भाव उपलब्ध नाहीत. दुसरे पीक किंवा ठिकाण निवडा.',
        saleSavedEmpty: 'अजून कोणतीही तुलना जतन केलेली नाही.',
        saleSavedMessage: 'तुलना या डिव्हाइसवर जतन केली. हा अंदाज आहे, निश्चित विक्री भाव नाही.',
        saleInputError: 'जतन करण्यापूर्वी प्रमाण योग्य भरा आणि भाव तपासा.',
        saleActualOffer: 'तुम्ही भरलेला प्रत्यक्ष भाव',
        saleListedEstimate: 'दाखवलेल्या मॉडेल भावाचा अंदाज',
        saleBreakEven: 'खर्च भरून निघण्याचा भाव',
        saleHighest: 'दाखवलेल्या भावांमध्ये',
        saleHighestSuffix: 'यांचा अंदाजे निव्वळ विक्री भाव सर्वाधिक आहे',
        saleQuantityNote: 'अंदाजित प्रमाण',
        saleLiveNotice: 'वर अधिकृत नोंद दाखवली आहे; तरीही आजचा खरेदीदार भाव आणि कपाती तपासा.',
        saleReferenceNotice: 'हे संदर्भ भाव आहेत, आजचे निश्चित खरेदीदार भाव नाहीत. अधिक उपयुक्त तुलनेसाठी वर प्रत्यक्ष खरेदीदार भाव भरा.',
        saleQuintal: 'क्विंटल',
        salePerQuintal: '₹/क्विंटल',
        saleBestEstimate: 'सर्वोत्तम अंदाज',
        saleSavedAt: 'जतन',
        marketCrop: 'पीक',
        marketMarket: 'बाजार',
        marketArrivals: 'आवक',
        marketModal: 'मॉडल',
        marketRange: 'दरमर्यादा',
        fieldProfiles: 'शेत प्रोफाइल',
        fieldsShort: 'शेते',
        fieldOverview: 'माझी शेते',
        fieldsLead: 'प्रत्येक शेताची स्वतंत्र माहिती ठेवा आणि सल्ला घेण्यापूर्वी शेत निवडा.',
        savedFields: 'जतन केलेली शेते',
        fieldDetails: 'शेताची माहिती',
        fieldName: 'शेताचे नाव',
        fieldArea: 'क्षेत्र',
        fieldCrop: 'पीक',
        fieldVariety: 'जाती',
        fieldSoil: 'मातीचा प्रकार',
        fieldIrrigation: 'सिंचन',
        fieldSowing: 'पेरणी तारीख',
        fieldLocation: 'गाव / जिल्हा',
        fieldNotesLabel: 'शेत नोंदी',
        deleteField: 'काढा',
        saveField: 'शेत जतन करा',
        weatherAlerts: 'हवामान इशारे',
        alertsShort: 'इशारे',
        alertOverview: 'हवामान इशारा',
        alertsLead: 'निवडलेल्या ठिकाणाजवळ पाऊस, उष्णता, वारा, गडगडाट आणि दंवाचा धोका तपासा. शेतातील महत्त्वाचे निर्णय घेण्यापूर्वी हवामान ताजे करा.',
        refreshAlerts: 'इशारे ताजे करा',
        alertPreferences: 'इशारा प्रकार',
        alertPreferenceTitle: 'दाखवायचे इशारे निवडा',
        expertConsultation: 'तज्ज्ञांचा सल्ला',
        expertOverview: 'अधिकृत तज्ज्ञ मदत',
        expertLead: 'कृषी तज्ज्ञांसाठी प्रश्न तयार करा आणि ICAR च्या किसान सारथी सेवेद्वारे पुढे जा.',
        officialSourceTitle: 'ICAR-संलग्न अधिकृत सेवा',
        officialSourceCopy: 'ICAR Farmers’ Corner शेतकऱ्यांना ICAR संस्था आणि कृषी विज्ञान केंद्रांतील तज्ज्ञ व शास्त्रज्ञांकडून वैयक्तिक सल्ल्यासाठी किसान सारथीकडे पाठवते.',
        verifySource: 'ICAR Farmers’ Corner पहा',
        expertSafety: 'कीटकनाशकाचा संपर्क, गंभीर आजार, आग किंवा तातडीचा धोका असल्यास ऑनलाइन सल्ल्याची वाट पाहू नका; त्वरित स्थानिक आपत्कालीन मदत घ्या.',
        caseDetails: 'समस्येची माहिती',
        prepareQuestion: 'तुमचा प्रश्न तयार करा',
        privateDraft: 'कॉपी करेपर्यंत मसुदा या पानावरच राहील',
        expertCrop: 'पीक',
        expertStage: 'वाढीची अवस्था',
        expertState: 'राज्य',
        expertDistrict: 'जिल्हा',
        expertQuestion: 'कशासाठी मदत हवी आहे?',
        prepareSummary: 'सारांश तयार करा',
        caseSummary: 'सल्ल्यासाठी सारांश',
        copySummary: 'सारांश कॉपी करा',
        openKisanSarathi: 'किसान सारथी उघडा',
        expertDisclaimer: 'हे ॲप वैयक्तिक तज्ज्ञांची पडताळणी, मसुदा पाठवणे किंवा भेटीची नोंदणी करत नाही. उपलब्धता तपासण्यासाठी आणि विनंती पाठवण्यासाठी किसान सारथी वापरा.',
        expertCopySuccess: 'सारांश कॉपी केला. इच्छित असल्यास तो अधिकृत किसान सारथी फॉर्ममध्ये पेस्ट करा.',
        expertCopyManual: 'सारांश निवडला आहे. Ctrl+C किंवा तुमच्या डिव्हाइसवरील कॉपी पर्याय वापरा.',
        expertCopyError: 'सारांश कॉपी करता आला नाही. मजकूर निवडून स्वतः कॉपी करा.',
        diseaseDetection: 'रोग ओळख',
        recentChats: 'अलीकडील चॅट',
        fieldStatus: 'तुमचे शेत चांगले दिसत आहे',
        farmer: 'शेतकरी',
        season: 'पीक सल्ला · भारत',
        farmName: 'तुमचे शेत',
        locationNotSet: 'स्थान सेट केलेले नाही',
        greeting: 'नमस्कार.<br><em>तुमचे पीक, आमचे लक्ष.</em>',
        welcomeCopy: 'पीक, माती, सिंचन, कीड आणि काढणीबद्दल उपयुक्त सल्ल्यासाठी पीक, वाढीची अवस्था आणि जिल्हा सांगा.',
        suggestions: 'या गोष्टींपासून सुरुवात करूया',
        promptOnion: 'पिकाची स्थिती तपासा',
        promptWeather: 'या आठवड्याच्या हवामानाचे नियोजन',
        promptPests: 'कीड आणि कीटकनाशक मार्गदर्शन',
        promptPlan: 'खत आणि पीक पोषण',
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
        growthStageUnset: 'वाढीची अवस्था सेट केलेली नाही',
        fieldSelected: 'निवडले',
        vegetative: 'वाढीची अवस्था',
        planting: 'लागवड',
        bulbing: 'कंद वाढ',
        harvest: 'काढणी',
        partlyCloudy: 'अंशतः ढगाळ',
        rainNote: 'उद्या दुपारी हलका पाऊस शक्य',
        defaultWeatherNote: 'स्थान निवडेपर्यंत नाशिकचा डिफॉल्ट अंदाज.',
        currentWeatherNote: 'तुमच्या निवडलेल्या स्थानाचे हवामान.',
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
        diagnosisFormTitle: 'तपासणीसाठी पिकाची माहिती द्या',
        diagnosisFormPrivacy: 'लाइव्ह ॲपमध्ये तपासणी निवडल्यानंतरच फोटो आणि माहिती AI कडे पाठवली जाते. स्थानिक डेमो ठरलेले उत्तर देतो.',
        diagnosisCrop: 'पीक',
        diagnosisStage: 'वाढीची अवस्था',
        diagnosisArea: 'बाधित क्षेत्र (अंदाजे)',
        diagnosisSymptoms: 'दिसणारी लक्षणे',
        diagnosisCropPlaceholder: 'उदा. टोमॅटो',
        diagnosisStagePlaceholder: 'उदा. फुलोऱ्याची अवस्था',
        diagnosisAreaPlaceholder: 'उदा. ३ रोपे किंवा शेताचा १०%',
        diagnosisSymptomsPlaceholder: 'काय बदलले आणि ते कधी सुरू झाले ते सांगा.',
        diagnosisMissingSymptoms: 'फोटो तपासण्यापूर्वी लक्षणे लिहा.',
        diagnosisHistoryEyebrow: 'या डिव्हाइसवर',
        diagnosisHistoryTitle: 'अलीकडील पीक तपासण्या',
        diagnosisHistoryCopy: 'मागील पाच तपासण्या लहान प्रतिमांसह या ब्राउझरमध्ये राहतील.',
        clearDiagnosisHistory: 'इतिहास पुसा',
        diagnosisHistoryEmpty: 'अद्याप तपासणी जतन केलेली नाही. तपासलेले फोटो येथे दिसतील.',
        diagnosisHistorySaved: 'तपासणी या डिव्हाइसवर जतन केली.',
        diagnosisHistoryError: 'या डिव्हाइसवर तपासणी जतन करता आली नाही. तरीही तुम्ही पुढे जाऊ शकता.',
        diagnosisHistoryStorageError: 'या ब्राउझरमधील स्थानिक इतिहास वाचता आला नाही. स्टोरेज सेटिंग तपासा.',
        diagnosisHistoryContinue: 'ही तपासणी स्थानिक इतिहासात जतन झाली नाही. फोटो आणि माहिती AI सेवेकडे पाठवून पुढे जायचे?',
        diagnosisHistoryLoaded: 'जतन केलेली तपासणी उघडली. पुन्हा तपासा किंवा माहिती बदला.',
        diagnosisHistoryCleared: 'या डिव्हाइसवरील पीक तपासणी इतिहास पुसला.',
        diagnosisHistoryClearError: 'स्थानिक इतिहास पुसता आला नाही. ब्राउझरची स्टोरेज सेटिंग तपासा.',
        diagnosisHistoryClearConfirm: 'या डिव्हाइसवरील सर्व जतन केलेल्या तपासण्या पुसायच्या?',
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
        voiceReady: 'बोलायला सुरुवात करा. बोलणे थांबल्यावर प्रश्न पाठवला जाईल.',
        voiceDenied: 'मायक्रोफोनची परवानगी नाकारली. ब्राउझर सेटिंगमध्ये परवानगी द्या.',
        voiceNoSpeech: 'आवाज ऐकू आला नाही. पुन्हा प्रयत्न करा.',
        voiceNetwork: 'या ब्राउझरमध्ये आवाज ओळखण्यासाठी इंटरनेट आवश्यक आहे.',
        voiceError: 'आवाज इनपुट सुरू झाले नाही. पुन्हा प्रयत्न करा.',
        speakReply: 'उत्तर ऐका',
        stopSpeaking: 'वाचन थांबवा',
        speechUnsupported: 'या ब्राउझरमध्ये आवाज प्लेबॅक उपलब्ध नाही.',
        speechError: 'आवाज सुरू झाला नाही. या भाषेसाठी ब्राउझरमधील आवाज तपासा.',
        emptyMessage: 'सुरुवात करण्यासाठी प्रश्न लिहा किंवा सूचना निवडा.',
        diagnosisPrototype: 'या स्थानिक डेमोमध्ये AI फोटो तपासत नाही. फोटो आणि लक्षणांना केवळ संकेत समजा, निश्चित निदान नाही; कृषी अधिकाऱ्यांकडून खात्री करून घ्या.',
        cropGuideResponse: 'तुमचा लाल कांदा सध्या वाढीच्या अवस्थेत आहे. पाणी देण्यापूर्वी मातीतील ओलावा तपासा, पानांवरील चंदेरी रेघा पाहा आणि स्थानिक मार्गदर्शन व लेबल तपासल्याशिवाय औषध वापरू नका.',
        weatherResponse: 'उद्या दुपारी हलका पाऊस शक्य असल्याचे स्थानिक माहिती दर्शवते. पाणी देण्यापूर्वी ताजा अंदाज तपासा; पाऊस झाल्यास आणि माती ओली राहिल्यास सिंचन टाळा.',
        genericResponse: 'चला, हे नीट समजून घेऊ. शेतातील वेगवेगळ्या भागांतील काही रोपे तपासा, बदल कधी सुरू झाला ते नोंदवा आणि बाधित रोपांची निरोगी रोपांशी तुलना करा. पीक, वाढीची अवस्था आणि दिसणारी लक्षणे सांगा.',
        diagnosisPrompt: 'या पिकाच्या फोटोमध्ये दिसणारी संभाव्य लक्षणे सांगा. याला निश्चित रोगनिदान समजू नका.',
        assistantError: 'सहाय्यक सध्या उपलब्ध नाही. कृपया पुन्हा प्रयत्न करा.'
    }
};

Object.assign(translations, {
    ta: { ...translations.en,
        workspace: 'பணியிடம்', newChat: 'புதிய அரட்டை', chatHistory: 'அரட்டை வரலாறு', cropGuide: 'பயிர் வழிகாட்டி',
        diseaseDetection: 'நோய் கண்டறிதல்', recentChats: 'சமீபத்திய அரட்டைகள்', greeting: 'நமஸ்காரம்.<br><em>இன்று உங்கள் விவசாயத்திற்கு நான் எவ்வாறு உதவலாம்?</em>',
        welcomeCopy: 'உங்கள் பயிர்கள், காலநிலை அல்லது அடுத்த படிகள் பற்றி கேளுங்கள்.', composerPlaceholder: 'பயிர், மண், பூச்சிகள் அல்லது திட்டம் பற்றி கேளுங்கள்...',
        addPhoto: 'புகைப்படம் சேர்க்க', voice: 'குரல்', assistant: 'கேட்சதி', you: 'நீங்கள்',
        voiceUnsupported: 'இந்த உலாவியில் குரல் உள்ளீடு கிடைக்காது.', listening: 'கேட்கிறது… நிறுத்த தட்டவும்',
        emptyMessage: 'கேள்வி எழுதி அல்லது பரிந்துரையைத் தேர்ந்தெடுக்கவும்.', attachment: 'புகைப்படம் இணைக்கப்பட்டது',
        genericResponse: 'சரியாக ஆராய்வோம். வயலில் சில செடிகளைச் சரிபார்த்து, அறிகுறி எப்போது தொடங்கியது என்பதை நினைவில் வைத்து, பாதிக்கப்பட்ட செடிகளை ஆரோக்கியமான செடிகளுடன் ஒப்பிடுங்கள்.'
    },
    te: { ...translations.en,
        workspace: 'కార్యస్థలం', newChat: 'కొత్త చాట్', chatHistory: 'చాట్ చరిత్ర', cropGuide: 'పంట మార్గదర్శి',
        diseaseDetection: 'వ్యాధి గుర్తింపు', recentChats: 'ఇటీవలి చాట్లు', greeting: 'నమస్కారం.<br><em>ఈరోజు మీ పొలానికి నేను ఎలా సహాయం చేయగలను?</em>',
        welcomeCopy: 'పంటలు, వాతావరణం లేదా తరువాతి పనుల గురించి అడగండి.', composerPlaceholder: 'పంట, నేలం, పురుగులు లేదా ప్లాన్ గురించి అడగండి...',
        addPhoto: 'ఫోటో జోడించండి', voice: 'వాయిస్', assistant: 'ఖేత్సాథీ', you: 'మీరు',
        voiceUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్పుట్ అందుబాటులో లేదు.', listening: 'వింటోంది… ఆపడానికి నొక్కండి',
        emptyMessage: 'ప్రశ్న టైప్ చేయండి లేదా సూచనను ఎంచుకోండి.', attachment: 'ఫోటో జోడించబడింది',
        genericResponse: 'మనది జాగ్రత్తగా పరిశీలిద్దాం. పొలంలో కొన్ని మొక్కలను చూడండి, మార్పు ఎప్పుడు మొదలైందో గుర్తించండి, ప్రభావిత మొక్కలను ఆరోగ్యవంతమైన వాటితో పోల్చండి.'
    },
    bn: { ...translations.en,
        workspace: 'কাজের স্থান', newChat: 'নতুন চ্যাট', chatHistory: 'চ্যাট ইতিহাস', cropGuide: 'ফসল সহায়িকা',
        diseaseDetection: 'রোগ শনাক্তকরণ', recentChats: 'সাম্প্রতিক চ্যাট', greeting: 'নমস্কার।<br><em>আজ আমি আপনার খেতে কীভাবে সাহায্য করতে পারি?</em>',
        welcomeCopy: 'ফসল, আবহাওয়া বা পরের কাজ সম্পর্কে যেকোনো প্রশ্ন করুন।', composerPlaceholder: 'ফসল, মাটি, পোকা বা পরিকল্পনা সম্পর্কে জিজ্ঞাসা করুন...',
        addPhoto: 'ছবি যোগ করুন', voice: 'ভয়েস', assistant: 'খেতসাথী', you: 'আপনি',
        voiceUnsupported: 'এই ব্রাউজারে ভয়েস ইনপুট উপলভ্য নয়।', listening: 'শোনা হচ্ছে… থামাতে ট্যাপ করুন',
        emptyMessage: 'প্রশ্ন লিখুন বা একটি পরামর্শ বেছে নিন।', attachment: 'ছবি সংযুক্ত',
        genericResponse: 'আসুন সাবধানে পরীক্ষা করি। মাঠের কয়েকটি গাছ দেখুন, পরিবর্তন কখন শুরু হয়েছিল তা নোট করুন এবং আক্রান্ত গাছের সঙ্গে সুস্থ গাছ তুলনা করুন.'
    },
    gu: { ...translations.en,
        workspace: 'કાર્યસ્થળ', newChat: 'નવો ચેટ', chatHistory: 'ચેટ ઇતિહાસ', cropGuide: 'પાક માર્ગદર્શિકા',
        diseaseDetection: 'રોગ ઓળખ', recentChats: 'તાજેતરના ચેટ', greeting: 'નમસ્કાર.<br><em>આજે હું તમારા ખેતરમાં કેવી રીતે મદદ કરી શકું?</em>',
        welcomeCopy: 'પાક, હવામાન અથવા આગળના પગલાં વિશે પૂછો.', composerPlaceholder: 'પાક, જમીન, જીવાત અથવા યોજના વિશે પૂછો...',
        addPhoto: 'ફોટો ઉમેરો', voice: 'વૉઇસ', assistant: 'ખેતસાથી', you: 'તમે',
        voiceUnsupported: 'આ બ્રાઉઝરમાં વૉઇસ ઇનપુટ ઉપલબ્ધ નથી.', listening: 'સાંભળી રહ્યું છે… રોકવા ટેપ કરો',
        emptyMessage: 'પ્રશ્ન લખો અથવા સૂચન પસંદ કરો.', attachment: 'ફોટો જોડાયો',
        genericResponse: 'ચાલો ધ્યાનથી તપાસીએ. ખેતરમાં કેટલાક છોડ જુઓ, ફેરફાર ક્યારે શરૂ થયો તે નોંધો અને અસરગ્રસ્ત છોડને તંદુરસ્ત છોડ સાથે સરખાવો.'
    },
    kn: { ...translations.en,
        workspace: 'ಕಾರ್ಯಸ್ಥಳ', newChat: 'ಹೊಸ ಚಾಟ್', chatHistory: 'ಚಾಟ್ ಇತಿಹಾಸ', cropGuide: 'ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ',
        diseaseDetection: 'ರೋಗ ಪತ್ತೆ', recentChats: 'ಇತ್ತೀಚಿನ ಚಾಟ್ಗಳು', greeting: 'ನಮಸ್ಕಾರ.<br><em>ಇಂದು ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?</em>',
        welcomeCopy: 'ಬೆಳೆ, ಹವಾಮಾನ ಅಥವಾ ಮುಂದಿನ ಕೆಲಸದ ಬಗ್ಗೆ ಕೇಳಿ.', composerPlaceholder: 'ಬೆಳೆ, ಮಣ್ಣು, ಕೀಟಗಳು ಅಥವಾ ಯೋಜನೆ ಬಗ್ಗೆ ಕೇಳಿ...',
        addPhoto: 'ಫೋಟೋ ಸೇರಿಸಿ', voice: 'ಧ್ವನಿ', assistant: 'ಖೇತ್ಸಾಥಿ', you: 'ನೀವು',
        voiceUnsupported: 'ಈ ಬ್ರೌಸರ್ಗಳಲ್ಲಿ ಧ್ವನಿ ಇನ್ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ.', listening: 'ಆಲಿಸಲಾಗುತ್ತಿದೆ… ನಿಲ್ಲಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
        emptyMessage: 'ಪ್ರಶ್ನೆ ಬರೆದು ಅಥವಾ ಸಲಹೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.', attachment: 'ಫೋಟೋ ಲಗತ್ತಿಸಲಾಗಿದೆ',
        genericResponse: 'ಒಟ್ಟಾಗಿ सावधानीಯಿಂದ ಪರಿಶೀಲಿಸುವಾ. ಹೊಲದ ಹಲವಾರು ಗಿಡಗಳನ್ನು ನೋಡಿ, ಬದಲಾವಣೆ ಯಾವಾಗ ಆರಂಭವಾಯಿತು ಎಂದು ಗಮನಿಸಿ ಮತ್ತು ಪೀಡಿತ ಗಿಡವನ್ನು ಆರೋಗ್ಯಕರ ಗಿಡಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ.'
    },
    ml: { ...translations.en,
        workspace: 'വർക്ക്‌സ്‌പെയ്‌സ്', newChat: 'പുതിയ ചാറ്റ്', chatHistory: 'ചാറ്റ് ചരിത്രം', cropGuide: 'വിളവരിക്കൽ मार्गദർശി',
        diseaseDetection: 'രോഗനിർണയം', recentChats: 'സമീപകാല ചാറ്റുകൾ', greeting: 'നമസ്കാരം.<br><em>ഇന്ന് നിങ്ങളുടെ പാടത്തിന് എനിക്ക് എങ്ങനെ സഹായിക്കാം?</em>',
        welcomeCopy: 'വിളകൾ, കാലാവസ്ഥ അല്ലെങ്കിൽ അടുത്ത പണി എന്നിവ ചോദിക്കുക.', composerPlaceholder: 'വിള, മണ്ണ്, കീടങ്ങൾ അല്ലെങ്കിൽ പദ്ധതി എന്നിവയെപ്പറ്റി ചോദിക്കുക...',
        addPhoto: 'ഫോട്ടോ ചേർക്കുക', voice: 'വോയ്സ്', assistant: 'ഖേത്സാത്തി', you: 'നിങ്ങൾ',
        voiceUnsupported: 'ഈ ബ്രൗസറിൽ വോയ്സ് ഇൻപുട്ട് ലഭ്യമല്ല.', listening: 'കേൾക്കുന്നു… നിർത്താൻ ടാപ്പ് ചെയ്യുക',
        emptyMessage: 'ചോദ്യം ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ ഒരു നിർദേശം തിരഞ്ഞെടുക്കുക.', attachment: 'ഫോട്ടോ ലഗത്താക്കി',
        genericResponse: 'നമുക്ക് ശ്രദ്ധയോടെ പരിശോധിക്കാം. വയലിലെ ചില ചെടികൾ പരിശോധിച്ച് മാറ്റം എപ്പോൾ തുടങ്ങിയെന്നു ശ്രദ്ധിക്കുക; ബാധിച്ച ചെടികളെ ആരോഗ്യവത്തായ ചെടികളുമായി താരതമ്യം ചെയ്യുക.'
    },
    pa: { ...translations.en,
        workspace: 'ਕੰਮ ਕਾਨਾ', newChat: 'ਨਵੀਂ ਚੈਟ', chatHistory: 'ਚੈਟ ਇਤਿਹਾਸ', cropGuide: 'ਫਸਲ ਗਾਈਡ',
        diseaseDetection: 'ਰੋਗ ਪਛਾਣ', recentChats: 'ਹਾਲੀਆ ਚੈਟਾਂ', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।<br><em>ਅੱਜ ਮੈਂ ਤੁਹਾਡੇ ਖੇਤ ਲਈ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ/ਸਕਦੀ ਹਾਂ?</em>',
        welcomeCopy: 'ਫਸਲ, ਮੌਸਮ ਜਾਂ ਅਗਲੇ ਕੰਮ ਬਾਰੇ ਪੂੱਛੋ।', composerPlaceholder: 'ਫਸਲ, ਮਿੱਟੀ, ਕੀੜੇ ਜਾਂ ਯੋਜਨਾ ਬਾਰੇ ਪੂੱਛੋ...',
        addPhoto: 'ਫੋਟੋ ਜੋੜੋ', voice: 'ਆਵਾਜ਼', assistant: 'ਖੇਤਸਾਥੀ', you: 'ਤੁਸੀਂ',
        voiceUnsupported: 'ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਆਵਾਜ਼ ਇਨਪੁੱਟ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।', listening: 'ਸੁਣ ਰਿਹਾ ਹੈ… ਰੋਕਣ ਲਈ ਟੈਪ ਕਰੋ',
        emptyMessage: 'ਸਵਾਲ ਲਿਖੋ ਜਾਂ ਸਲਾਹ ਚੁਣੋ।', attachment: 'ਫੋਟੋ ਜੋੜੀ ਗਈ',
        genericResponse: 'ਚਲੋ ਧਿਆਨ ਨਾਲ ਵੇਖਦੇ ਹਾਂ। ਖੇਤ ਵਿੱਚ ਕੁਝ ਪੌਦਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ, ਤਬਦੀਲੀ ਕਦੋਂ ਸ਼ੁਰੂ ਹੋਈ ਲਿਖੋ ਅਤੇ ਪ੍ਰਭਾਵਿਤ ਪੌਦਿਆਂ ਦੀ ਸਿਹਤਮੰਦ ਪੌਦਿਆਂ ਨਾਲ ਤੁਲਨਾ ਕਰੋ.'
    },
    or: { ...translations.en,
        workspace: 'କାର୍ଯ୍ୟସ୍ଥଳ', newChat: 'ନୂଆ ଚାଟ୍', chatHistory: 'ଚାଟ୍ ଇତିହାସ', cropGuide: 'ଫସଲ ମାର୍ଗଦର୍ଶକ',
        diseaseDetection: 'ରୋଗ ଚିହ୍ନଟ', recentChats: 'ସମ୍ପ୍ରତି ଚାଟ୍', greeting: 'ନମସ୍କାର।<br><em>ଆଜି ଆପଣଙ୍କ ଖେତକୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?</em>',
        composerPlaceholder: 'ଫସଲ, ମାଟି, କୀଟ କିମ୍ବା ଯୋଜନା ବିଷୟରେ ପଚାରନ୍ତୁ...', addPhoto: 'ଛବି ଯୋଡ଼ନ୍ତୁ', voice: 'କଣ୍ଠ',
        assistant: 'କେତସାଥୀ', you: 'ଆପଣ', emptyMessage: 'ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ କିମ୍ବା ପରାମର୍ଶ ବାଛନ୍ତୁ।', attachment: 'ଛବି ସଂଲଗ୍ନ'
    },
    ur: { ...translations.en,
        workspace: 'ورک اسپیس', newChat: 'نئی چیٹ', chatHistory: 'چیٹ تاریخ', cropGuide: 'فصل رہنمائی',
        diseaseDetection: 'بیماری کی شناخت', recentChats: 'حالیہ چیٹیں', greeting: 'السلام علیکم۔<br><em>آج میں آپ کے کھیت کی کیسے مدد کر سکتا ہوں؟</em>',
        composerPlaceholder: 'فصل، مٹی، کیڑوں یا منصوبے کے بارے میں پوچھیں...', addPhoto: 'تصویر شامل کریں', voice: 'آواز',
        assistant: 'کھیت ساتھی', you: 'آپ', listening: 'سن رہا ہے… روکنے کے لیے دبائیں', voiceUnsupported: 'اس براؤزر میں آواز کا ان پٹ دستیاب نہیں ہے۔',
        emptyMessage: 'سوال لکھیں یا کوئی تجویز منتخب کریں۔', attachment: 'تصویر شامل کر دی گئی'
    },
    as: { ...translations.en,
        workspace: 'কৰ্মস্থান', newChat: 'নতুন চ্চাট', chatHistory: 'চ্চাট ইতিহাস', cropGuide: 'শস্য পথপ্ৰদৰ্শক',
        diseaseDetection: 'ৰোগ চিনাক্তকৰণ', recentChats: 'শেহতীয়া চ্চাট', greeting: 'নমস্কাৰ।<br><em>আজি আপোনাৰ খেতিৰ বাবে মই কেনেকৈ সহায় কৰিম?</em>',
        composerPlaceholder: 'শস্য, মাটি, পোক বা পৰিকল্পনা সম্পর্কে সোধক...', addPhoto: 'ফটো যোগ কৰক', voice: 'কণ্ঠ',
        assistant: 'খেতসাথী', you: 'আপুনি', emptyMessage: 'প্ৰশ্ন লিখক বা এটা পৰামৰ্শ বাছনি কৰক।', attachment: 'ফটো সংলগ্ন'
    }
});

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let currentLanguage = localStorage.getItem('khetsathi-language') || 'en';
let selectedChat = null;
let attachedImage = null;
let recognition = null;
let conversationMessages = [];
let currentLocation = null;
let currentWeatherContext = null;
let currentMarketContext = null;
let currentMarketRows = [];
let messageRequestInFlight = false;
let currentMarketSource = 'Reference prices — verify before selling';
const SALE_PLANS_KEY = 'khetsathi-sale-plans';
let weatherRequestId = 0;
const LANGUAGE_LOCALES = {
    en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN', bn: 'bn-IN', gu: 'gu-IN', kn: 'kn-IN',
    ml: 'ml-IN', or: 'or-IN', pa: 'pa-IN', ta: 'ta-IN', te: 'te-IN', ur: 'ur-IN', as: 'as-IN'
};

const INDIA_CROPS = [
    ['Cereals', 'Rice', 'Paddy; kharif and irrigated varieties'],
    ['Cereals', 'Wheat', 'Rabi cereal; irrigated and rainfed'],
    ['Cereals', 'Maize', 'Kharif, rabi and spring maize'],
    ['Cereals', 'Sorghum', 'Jowar; grain and fodder'],
    ['Cereals', 'Pearl millet', 'Bajra; drought-tolerant cereal'],
    ['Cereals', 'Finger millet', 'Ragi; rainfed millet'],
    ['Cereals', 'Barley', 'Rabi cereal'],
    ['Cereals', 'Foxtail millet', 'Kangni / navane'],
    ['Cereals', 'Little millet', 'Kutki / samai'],
    ['Cereals', 'Kodo millet', 'Kodra / varagu'],
    ['Cereals', 'Barnyard millet', 'Sanwa / kuthiravali'],
    ['Cereals', 'Proso millet', 'Cheena / panivaragu'],
    ['Pulses', 'Chickpea', 'Gram; Bengal gram'],
    ['Pulses', 'Pigeon pea', 'Tur / arhar'],
    ['Pulses', 'Green gram', 'Moong'],
    ['Pulses', 'Black gram', 'Urad'],
    ['Pulses', 'Lentil', 'Masoor'],
    ['Pulses', 'Pea', 'Green and field pea'],
    ['Pulses', 'Kidney bean', 'Rajma'],
    ['Pulses', 'Horse gram', 'Kulthi'],
    ['Pulses', 'Moth bean', 'Matki'],
    ['Pulses', 'Cowpea', 'Lobia / chawli'],
    ['Oilseeds', 'Groundnut', 'Peanut'],
    ['Oilseeds', 'Soybean', 'Oilseed and protein crop'],
    ['Oilseeds', 'Mustard', 'Rapeseed-mustard'],
    ['Oilseeds', 'Sunflower', 'Oilseed; irrigated or rainfed'],
    ['Oilseeds', 'Sesame', 'Til / gingelly'],
    ['Oilseeds', 'Linseed', 'Flaxseed'],
    ['Oilseeds', 'Safflower', 'Kusum / kardi'],
    ['Oilseeds', 'Castor', 'Castor bean'],
    ['Oilseeds', 'Niger seed', 'Ramtil'],
    ['Cash Crops', 'Cotton', 'Fibre crop'],
    ['Cash Crops', 'Sugarcane', 'Tropical and subtropical cane'],
    ['Cash Crops', 'Jute', 'Natural fibre'],
    ['Cash Crops', 'Mesta', 'Kenaf fibre'],
    ['Cash Crops', 'Tobacco', 'Flue-cured and other types'],
    ['Plantation', 'Tea', 'Plantation crop'],
    ['Plantation', 'Coffee', 'Arabica and robusta'],
    ['Plantation', 'Rubber', 'Natural rubber'],
    ['Plantation', 'Coconut', 'Tropical plantation crop'],
    ['Plantation', 'Arecanut', 'Betel nut'],
    ['Plantation', 'Cocoa', 'Cacao'],
    ['Plantation', 'Cashew', 'Cashew nut'],
    ['Spices', 'Black pepper', 'Kalimirch'],
    ['Spices', 'Cardamom', 'Small and large cardamom'],
    ['Spices', 'Turmeric', 'Haldi'],
    ['Spices', 'Ginger', 'Adrak'],
    ['Spices', 'Chilli', 'Green and dry chilli'],
    ['Spices', 'Coriander', 'Dhania'],
    ['Spices', 'Cumin', 'Jeera'],
    ['Spices', 'Fennel', 'Saunf'],
    ['Spices', 'Fenugreek', 'Methi'],
    ['Spices', 'Garlic', 'Lehsun'],
    ['Vegetables', 'Onion', 'Red, white and yellow onion'],
    ['Vegetables', 'Potato', 'Kharif and rabi potato'],
    ['Vegetables', 'Tomato', 'Greenhouse and field tomato'],
    ['Vegetables', 'Brinjal', 'Eggplant'],
    ['Vegetables', 'Okra', 'Bhindi / ladyfinger'],
    ['Vegetables', 'Cauliflower', 'Cole crop'],
    ['Vegetables', 'Cabbage', 'Cole crop'],
    ['Vegetables', 'Carrot', 'Root vegetable'],
    ['Vegetables', 'Radish', 'Root vegetable'],
    ['Vegetables', 'Beetroot', 'Root vegetable'],
    ['Vegetables', 'Spinach', 'Leafy vegetable'],
    ['Vegetables', 'Green chilli', 'Vegetable and spice'],
    ['Vegetables', 'Bottle gourd', 'Lauki'],
    ['Vegetables', 'Bitter gourd', 'Karela'],
    ['Vegetables', 'Pumpkin', 'Kaddu'],
    ['Vegetables', 'Cucumber', 'Khira'],
    ['Vegetables', 'Snake gourd', 'Chichinda'],
    ['Vegetables', 'Ash gourd', 'Petha'],
    ['Vegetables', 'Drumstick', 'Moringa'],
    ['Fruits', 'Mango', 'Major fruit crop'],
    ['Fruits', 'Banana', 'Dwarf and tall varieties'],
    ['Fruits', 'Grapes', 'Table and wine grapes'],
    ['Fruits', 'Pomegranate', 'Anar'],
    ['Fruits', 'Guava', 'Amrud'],
    ['Fruits', 'Papaya', 'Papita'],
    ['Fruits', 'Orange', 'Mandarin and sweet orange'],
    ['Fruits', 'Sweet lime', 'Mosambi'],
    ['Fruits', 'Lemon', 'Kagzi and other lime types'],
    ['Fruits', 'Apple', 'Temperate fruit'],
    ['Fruits', 'Pear', 'Temperate fruit'],
    ['Fruits', 'Peach', 'Temperate fruit'],
    ['Fruits', 'Plum', 'Temperate fruit'],
    ['Fruits', 'Cherry', 'Temperate fruit'],
    ['Fruits', 'Litchi', 'Lychee'],
    ['Fruits', 'Sapota', 'Chikoo'],
    ['Fruits', 'Jackfruit', 'Kathal'],
    ['Fruits', 'Pineapple', 'Ananas'],
    ['Fruits', 'Coconut', 'Fruit and plantation crop'],
    ['Fruits', 'Amla', 'Indian gooseberry'],
    ['Fruits', 'Ber', 'Indian jujube'],
    ['Fruits', 'Jamun', 'Java plum'],
    ['Fruits', 'Dragon fruit', 'Pitahaya'],
    ['Fodder', 'Berseem', 'Winter legume fodder'],
    ['Fodder', 'Lucerne', 'Alfalfa'],
    ['Fodder', 'Napier grass', 'Perennial fodder'],
    ['Fodder', 'Maize fodder', 'Green fodder'],
    ['Fodder', 'Sorghum fodder', 'Single-cut and multi-cut']
];

const OFFLINE_EMERGENCY_GUIDE = [
    {
        category: 'Weather',
        title: { en: 'Heavy rain or flood risk', hi: 'भारी बारिश या बाढ़ का खतरा', mr: 'जोरदार पाऊस किंवा पूर धोका' },
        steps: {
            en: ['Stop irrigation and field movement during lightning.', 'Move livestock and fuel to higher ground; isolate electrical equipment.', 'Create safe drainage channels only if they will not affect neighbors.', 'Do not enter flooded wells, canals, or low areas.', 'After flooding, inspect soil, seedlings, and irrigation pipes before restarting.'],
            hi: ['बिजली गरजने पर सिंचाई और खेत में चलना बंद करें।', 'पशु और ईंधन ऊँचे सुरक्षित स्थान पर ले जाएँ; बिजली उपकरण अलग करें।', 'सिर्फ़ सुरक्षित नाली बनाएँ जिससे पड़ोसी को नुकसान न हो।', 'भरे हुए कुएँ, नहर या निचले हिस्से में न जाएँ।', 'बाढ़ के बाद मिट्टी, पौधे और पाइप जाँचकर ही काम शुरू करें।'],
            mr: ['गडगडाट किंवा विजा पडत असताना सिंचन व शेतात फिरणे थांबवा.', 'जनावरे आणि इंधन सुरक्षित उंच जागेत हलवा; विज उपकरण अलग करा.', 'शेजाऱ्याला त्रास न होईल अशा सुरक्षित नाल्या तयार करा.', 'भरलेल्या विहिरी, कालवे किंवा निचळ भागात उतरणे टाळा.', 'पूर ओसरल्यानंतर माती, रोपे आणि पाईप तपासूनच काम सुरू करा.']
        }
    },
    {
        category: 'Pest',
        title: { en: 'Sudden pest outbreak', hi: 'कीटों का अचानक प्रकोप', mr: 'कीडांचा अचानक प्रादुर्भाव' },
        steps: {
            en: ['Check several plants in at least five field locations.', 'Count visible insects or damaged plants before action.', 'Remove severely infested plant parts in a closed bag when safe.', 'Do not mix or spray an unknown product without an approved label.', 'Take clear photos and contact a local KVK or agriculture officer.'],
            hi: ['कम से कम पाँच जगहों के पौधे जाँचें।', 'दिखने वाले कीट या नुकसान की संख्या नोट करें।', 'जहाँ सुरक्षित हो, अधिक संक्रमित हिस्से बंद थैले में हटाएँ।', 'मान्य लेबल के बिना कोई अनजान दवा मिलाकर छिड़काव न करें।', 'साफ़ फोटो लेकर स्थानीय कृषि विज्ञान केंद्र या अधिकारी को दिखाएँ।'],
            mr: ['किमान पाच ठिकाणी रोपांची तपासणी करा.', 'दिसणाऱ्या कीडांची किंवा नुकसानग्रस्त रोपांची संख्या नोंदवा.', 'सुरक्षित असल्यास तितक्या बाधित रोपाचे भाग बंद पिशवीत काढा.', 'मान्य लेबल शिवाय कोणतेही अज्ञात औषध मिसळून फवारू नका.', 'स्पष्ट फोटो काढून स्थानिक कृषी विज्ञान केंद्र किंवा अधिकाऱ्याला संपर्क करा.']
        }
    },
    {
        category: 'Crop',
        title: { en: 'Wilting or dry-looking crop', hi: 'फसल का मुरझाना या सूखना', mr: 'पिकाचे कोमेजणे किंवा वाळलेले दिसणे' },
        steps: {
            en: ['Check soil moisture 10–15 cm below the surface.', 'Test one wilting plant by cutting or gently pulling the root zone.', 'Check for clogged emitters, blocked channels, or pump failure.', 'Do not immediately increase fertilizer or pesticide.', 'If roots are waterlogged or damaged, improve drainage and reduce watering.'],
            hi: ['मिट्टी की सतह से १०–१५ सेमी नीचे नमी जाँचें।', 'एक मुरझाए पौधे की जड़ के पास जाँच करें।', 'छोटे छिद्र, नाली या पंप खराबी देखें।', 'तुरंत खाद या दवा बढ़ाने से बचें।', 'जड़ें गीली या खराब हों तो नाली सुधारें और पानी कम करें।'],
            mr: ['मातीच्या पृष्ठभागाखाली १०–१५ सेमी नमी तपासा.', 'एक कोमेजलेले रोपाच्या मुळाजवळ तपासणी करा.', 'ठोकलेले निब, नाली किंवा पंपची बिघाड तपासा.', 'झटपट खत किंवा औषध वाढवू नका.', 'मुळे पाण्यात गढूळ किंवा खराब असतील तर निचरा सुधारून पाणी कमी करा.']
        }
    },
    {
        category: 'Heat',
        title: { en: 'Extreme heat', hi: 'अत्यधिक गर्मी', mr: 'अत्याधिक उष्णता' },
        steps: {
            en: ['Avoid spraying or field work from late morning through afternoon.', 'Use shade, shade nets, mulch, or windbreaks where practical.', 'Increase irrigation frequency only if soil moisture is low and drainage is adequate.', 'Give workers water, rest, and cool shaded work areas.', 'Watch for heat stress: dizziness, weakness, confusion, or fainting.'],
            hi: ['दोपहर की तेज़ गर्मी में छिड़काव या खेत का काम न करें।', 'जहाँ संभव हो छाया, शेड-नेट, मल्च या पवन अवरोध लगाएँ।', 'सिर्फ़ मिट्टी सूखी हो और नाली ठीक हो तो सिंचाई का समय समायोजित करें।', 'मजदूरों को पानी, आराम और ठंडी छाँव दें।', 'चक्कर, कमजोरी, भ्रम या बेहोशी होने पर तुरंत चिकित्सा सहायता लें।'],
            mr: ['दुपारच्या प्रचंड उष्णतेत फवारणी किंवा शेतकाम टाळा.', 'साध्य असल्यास सावली, शेड नेट, आच्छादन किंवा वारा अडथळा वापरा.', 'माती कोरडी व निचरा योग्य असेल तेव्हाच सिंचनाचा वेळ समायोजित करा.', 'कामगारांना पाणी, विश्रांती आणि सावली द्या.', 'चक्कर, कमजोरी, गोंधळ किंवा बेशुद्धी झाल्यास लगेच वैद्यकीय मदत घ्या.']
        }
    },
    {
        category: 'Chemical Safety',
        title: { en: 'Pesticide spill or exposure', hi: 'कीटनाशक फैलना या संपर्क', mr: 'कीटकनाशक सांडणे किंवा संपर्क' },
        steps: {
            en: ['Stop work and keep people and animals away.', 'Move away from fumes and follow the product label emergency instructions.', 'Remove contaminated clothing and rinse exposed skin or eyes with clean water.', 'Do not induce vomiting or give anything by mouth.', 'Call the poison control or emergency medical service and preserve the label.'],
            hi: ['काम रोकें और लोगों व पशुओं को दूर रखें।', 'धुएँ से दूर जाएँ और लेबल की आपातकालीन सूचना पढ़ें।', 'दूषित कपड़े हटाकर त्वचा या आँख को साफ़ पानी से धोएँ।', 'उल्टी न करवाएँ और मुंह से कुछ न दें।', 'पोइज़न कंट्रोल या आपातकालीन चिकित्सा सेवा को कॉल करें और लेबल सुरक्षित रखें।'],
            mr: ['काम थांबवा आणि लोक व जनावरे दूर ठेवा.', 'वायूंपासून दूर जा आणि लेबलवरील आपत्कालीन सूचना पाळा.', 'दूषित कपडे काढून त्वचा किंवा डोळे स्वच्छ पाण्याने धुवा.', 'ओकारी येऊ देऊ नका किंवा तोंडाने काही देऊ नका.', 'पॉयझन कंट्रोल किंवा आपत्कालीन वैद्यकीय सेवा बोलवा आणि लेबल जपून ठेवा.']
        }
    },
    {
        category: 'Livestock',
        title: { en: 'Animal trapped or sick', hi: 'पशु फँसना या बीमार होना', mr: 'जनावर अडकणे किंवा आजारी पडणे' },
        steps: {
            en: ['Keep the animal and handler away from roads or unstable structures.', 'Do not enter water, wells, or collapsed enclosures alone.', 'Stop movement and call a veterinarian for poisoning or severe symptoms.', 'Remove obvious hazards only if it is safe.', 'Record symptoms and time of first change.'],
            hi: ['पशु और संचालक को सड़क या अस्थिर ढाँचे से दूर रखें।', 'अकेले पानी, कुएँ या ढहे बाड़ में न जाएँ।', 'जहर या गंभीर लक्षण हों तो तुरंत पशु चिकित्सक को बुलाएँ।', 'सुरक्षित होने पर ही स्पष्ट खतरा हटाएँ।', 'लक्षण और बदलाव का समय लिखें।'],
            mr: ['जनावर आणि चालकाला रस्ता किंवा अस्थिर बांधकामापासून दूर ठेवा.', 'पाणी, विहीर किंवा ढासळलेल्या बंदिस्त जागेत एकटे जा नका.', 'विषबाधा किंवा गंभीर लक्षण असल्यास लगेच पशुवैद्याला बोलवा.', 'सुरक्षित असेल तेव्हाच स्पष्ट धोका दूर करा.', 'लक्षणे आणि बदल झाल्याची वेळ नोंदवा.']
        }
    }
];

const CROP_CALENDAR = {
    Rice: {
        Kharif: ['June–July: Nursery sowing or direct seeding', 'July–August: Transplanting and first field observation', 'August–September: Irrigation and nutrient check', 'October–November: Water management and harvest preparation'],
        Rabi: ['November–December: Nursery sowing', 'December–January: Transplanting', 'January–March: Irrigation and crop check', 'March–April: Harvest preparation'],
        Zaid: ['February–March: Nursery sowing', 'March–April: Transplanting', 'April–May: Frequent moisture check', 'May–June: Harvest']
    },
    Wheat: {
        Rabi: ['October–November: Prepare field and sow', 'November–December: Germination check', 'December–January: Irrigation and nitrogen check', 'March–April: Maturity and harvest']
    },
    Maize: {
        Kharif: ['June–July: Sowing', 'July–August: Gap filling and weed control', 'August–September: Ear development check', 'September–November: Harvest preparation'],
        Rabi: ['October–November: Sowing', 'December–January: Irrigation and nutrient check', 'February: Tasseling and silk stage check', 'March–April: Harvest']
    },
    Cotton: {
        Kharif: ['May–June: Land preparation and sowing', 'June–July: Germination and weed check', 'July–September: Boll development and pest check', 'October–February: Picking']
    },
    Sugarcane: {
        Kharif: ['January–March: Pre-season planting or ratoon start', 'March–May: Tillering and water check', 'June–October: Active growth and weed check', 'October–March: Harvest']
    },
    Soybean: {
        Kharif: ['June–July: Sowing', 'July–August: Weed and insect check', 'August–September: Pod formation check', 'September–November: Harvest']
    },
    Groundnut: {
        Kharif: ['June–July: Sowing', 'July–August: Germination and weed check', 'August–September: Pegging and pod check', 'October–November: Harvest'],
        Rabi: ['November–December: Sowing', 'December–February: Irrigation and pod check', 'February–April: Harvest']
    },
    Chickpea: {
        Rabi: ['October–November: Field preparation and sowing', 'November–December: Germination check', 'December–February: Moisture and disease check', 'February–March: Harvest']
    },
    Onion: {
        Rabi: ['October–November: Nursery sowing', 'November–December: Transplanting', 'December–February: Irrigation and leaf check', 'March–April: Bulb maturity and harvest'],
        Kharif: ['June–July: Nursery sowing', 'July–August: Transplanting', 'August–October: Moisture and disease check', 'November–December: Harvest']
    }
};

const REFERENCE_MARKET_PRICES = [
    { state: 'Maharashtra', district: 'Nashik', market: 'Lasalgaon APMC', commodity: 'Onion', arrivals: 4820, min: 900, modal: 1450, max: 2100, date: 'Reference' },
    { state: 'Maharashtra', district: 'Nashik', market: 'Nashik APMC', commodity: 'Onion', arrivals: 3180, min: 850, modal: 1380, max: 2050, date: 'Reference' },
    { state: 'Maharashtra', district: 'Pune', market: 'Pune APMC', commodity: 'Tomato', arrivals: 2600, min: 700, modal: 1250, max: 1800, date: 'Reference' },
    { state: 'Maharashtra', district: 'Nagpur', market: 'Nagpur APMC', commodity: 'Chickpea', arrivals: 1850, min: 5200, modal: 5650, max: 6100, date: 'Reference' },
    { state: 'Maharashtra', district: 'Ahmednagar', market: 'Ahmednagar APMC', commodity: 'Cotton', arrivals: 2200, min: 6900, modal: 7300, max: 7600, date: 'Reference' },
    { state: 'Maharashtra', district: 'Solapur', market: 'Solapur APMC', commodity: 'Soybean', arrivals: 1700, min: 4300, modal: 4650, max: 5000, date: 'Reference' },
    { state: 'Maharashtra', district: 'Kolhapur', market: 'Kolhapur APMC', commodity: 'Banana', arrivals: 1450, min: 1400, modal: 2200, max: 3200, date: 'Reference' },
    { state: 'Karnataka', district: 'Nashik', market: 'Bengaluru APMC', commodity: 'Rice', arrivals: 2100, min: 2800, modal: 3350, max: 3900, date: 'Reference' },
    { state: 'Gujarat', district: 'Pune', market: 'Ahmedabad APMC', commodity: 'Wheat', arrivals: 3100, min: 2450, modal: 2700, max: 2950, date: 'Reference' },
    { state: 'Rajasthan', district: 'Pune', market: 'Jaipur APMC', commodity: 'Groundnut', arrivals: 1600, min: 5600, modal: 6100, max: 6500, date: 'Reference' },
    { state: 'Punjab', district: 'Nashik', market: 'Ludhiana APMC', commodity: 'Wheat', arrivals: 5200, min: 2350, modal: 2475, max: 2600, date: 'Reference' },
    { state: 'Haryana', district: 'Nashik', market: 'Hisar APMC', commodity: 'Cotton', arrivals: 2600, min: 6800, modal: 7150, max: 7450, date: 'Reference' },
    { state: 'Uttar Pradesh', district: 'Pune', market: 'Lucknow APMC', commodity: 'Potato', arrivals: 3900, min: 950, modal: 1250, max: 1600, date: 'Reference' },
    { state: 'Madhya Pradesh', district: 'Nagpur', market: 'Indore APMC', commodity: 'Soybean', arrivals: 4700, min: 4400, modal: 4750, max: 5100, date: 'Reference' },
    { state: 'Tamil Nadu', district: 'Nashik', market: 'Chennai APMC', commodity: 'Maize', arrivals: 2900, min: 2100, modal: 2350, max: 2600, date: 'Reference' }
];

function translatePage(language) {
    currentLanguage = translations[language] ? language : 'en';
    if (activeSpeechButton && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        resetSpeechButton(activeSpeechButton);
    }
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
    $$('.speak-button').forEach((button) => {
        button.setAttribute('aria-label', translations[currentLanguage].speakReply);
        $('span', button).textContent = translations[currentLanguage].speakReply;
    });
    $('#languageSelect').value = currentLanguage;
    updateFarmLocationLabels();
    const weatherSourceLabel = $('#weatherSourceLabel');
    if (weatherSourceLabel) {
        const languageCopy = translations[currentLanguage] || translations.en;
        weatherSourceLabel.textContent = currentLocation
            ? (languageCopy.currentWeatherNote || translations.en.currentWeatherNote)
            : (languageCopy.defaultWeatherNote || translations.en.defaultWeatherNote);
    }
    $('#voiceButton').setAttribute('aria-label', translations[currentLanguage].voice);
    if (currentVoiceStatusKey) setVoiceStatus(currentVoiceStatusKey);
    if ($('#emergencyCatalog')) renderEmergencyGuide();
    if ($('#diagnosisHistoryList')) renderDiagnosisHistory();
    if (recognition) recognition.lang = LANGUAGE_LOCALES[currentLanguage] || 'en-IN';
    const saleRows = $('#saleComparisonRows');
    if (saleRows) {
        renderSaleComparison();
        saleRows.querySelectorAll('[data-sale-offer]').forEach((input) => {
            const market = currentMarketRows[Number(input.dataset.saleOffer)]?.market || 'mandi';
            input.setAttribute('aria-label', `${saleText('saleColumnOffer')}: ${market}`);
            input.placeholder = saleText('saleListedEstimate');
        });
        saleRows.querySelectorAll('[data-sale-transport]').forEach((input) => {
            const market = currentMarketRows[Number(input.dataset.saleTransport)]?.market || 'mandi';
            input.setAttribute('aria-label', `${saleText('saleColumnTransport')}: ${market}`);
        });
        saleRows.querySelectorAll('[data-sale-fees]').forEach((input) => {
            const market = currentMarketRows[Number(input.dataset.saleFees)]?.market || 'mandi';
            input.setAttribute('aria-label', `${saleText('saleColumnFees')}: ${market}`);
        });
        saleRows.querySelectorAll('tr[data-sale-row-key] td:nth-child(2) small').forEach((unit) => {
            unit.textContent = saleText('salePerQuintal');
        });
        renderSavedSalePlans();
    }
    if ($('#dashboardCropName')) renderSelectedFieldDashboard();
    refreshIcons();
}

function detectMessageLanguage(text) {
    if (!text) return null;
    if (/[\u0900-\u097F]/.test(text)) {
        return /महाराष्ट्र|कांदा|बाजारभाव|पीक|पाऊस|खत|कीड|शेतकरी/.test(text) ? 'mr' : 'hi';
    }
    if (/[\u0980-\u09FF]/.test(text)) {
        return /অসমীয়া|অসম|আমি|কৃষি|কাষ|পানী/.test(text) ? 'as' : 'bn';
    }
    if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
    if (/[\u0A00-\u0A7F]/.test(text)) return 'pa';
    if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
    if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
    if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
    if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
    if (/[\u0B00-\u0B7F]/.test(text)) return 'or';
    if (/[\u0600-\u06FF]/.test(text)) return 'ur';
    if (/मराठी|महाराष्ट्र|कांदा|पाऊस|पीक|शेत/.test(text)) return 'mr';
    if (/हिन्दी|हिंदी|फसल|प्याज|मिट्टी|किसान/.test(text)) return 'hi';
    return null;
}

function refreshIcons() {
    if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
}

function weatherCodeLabel(code) {
    if (!Number.isFinite(code)) return 'Current conditions';
    if (code === 0) return 'Clear';
    if (code <= 3) return 'Partly cloudy';
    if (code <= 48) return 'Foggy';
    if (code <= 57) return 'Light drizzle';
    if (code <= 67) return 'Rain';
    if (code <= 77) return 'Snow';
    if (code <= 82) return 'Showers';
    if (code <= 99) return 'Thunderstorm';
    return 'Current conditions';
}

async function loadWeather(latitude, longitude) {
    const requestId = ++weatherRequestId;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=precipitation_probability_max,precipitation_sum,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2`;
    currentWeatherContext = null;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Weather unavailable');
        const data = await response.json();
        if (requestId !== weatherRequestId) return;
        const languageCopy = translations[currentLanguage] || translations.en;
        const hasSelectedLocation = currentLocation
            && Number.isFinite(currentLocation.latitude)
            && Number.isFinite(currentLocation.longitude);
        const weatherSourceLabel = $('#weatherSourceLabel');
        if (weatherSourceLabel) {
            weatherSourceLabel.textContent = hasSelectedLocation
                ? (languageCopy.currentWeatherNote || translations.en.currentWeatherNote)
                : (languageCopy.defaultWeatherNote || translations.en.defaultWeatherNote);
        }
        const current = data.current || {};
        const daily = data.daily || {};
        currentWeatherContext = {
            latitude,
            longitude,
            fetchedAt: new Date().toISOString(),
            observedAt: current.time || '',
            temperatureC: current.temperature_2m,
            apparentTemperatureC: current.apparent_temperature,
            humidityPercent: current.relative_humidity_2m,
            precipitationMm: current.precipitation,
            windSpeedKmh: current.wind_speed_10m,
            weatherCode: current.weather_code,
            forecast: (daily.time || []).slice(0, 2).map((date, index) => ({
                date,
                rainProbabilityPercent: daily.precipitation_probability_max?.[index],
                precipitationMm: daily.precipitation_sum?.[index],
                maxTemperatureC: daily.temperature_2m_max?.[index],
                minTemperatureC: daily.temperature_2m_min?.[index]
            }))
        };
        const temperature = Number.isFinite(current.temperature_2m) ? Math.round(current.temperature_2m) : null;
        const humidity = Number.isFinite(current.relative_humidity_2m) ? Math.round(current.relative_humidity_2m) : null;
        const wind = Number.isFinite(current.wind_speed_10m) ? Math.round(current.wind_speed_10m) : null;
        if (temperature !== null) $('#weatherTemperature').innerHTML = `${temperature}°<small>C</small>`;
        if (humidity !== null) $('#weatherHumidity').textContent = `${humidity}%`;
        if (wind !== null) $('#weatherWind').textContent = `${wind} km/h`;
        $('#weatherCondition').textContent = weatherCodeLabel(current.weather_code);
        const rainChance = data.daily?.precipitation_probability_max?.[1];
        const todayRain = data.daily?.precipitation_probability_max?.[0];
        if (Number.isFinite(rainChance) && rainChance >= 40) {
            $('#weatherNote').textContent = `Rain chance tomorrow: ${rainChance}%. Recheck forecast before irrigation.`;
        } else if (Number.isFinite(todayRain) && todayRain >= 40) {
            $('#weatherNote').textContent = `Rain chance today: ${todayRain}%. Plan field work carefully.`;
        } else if (!Number.isFinite(rainChance) && !Number.isFinite(todayRain)) {
            $('#weatherNote').textContent = 'Rain forecast unavailable. Check a current local forecast.';
        } else {
            $('#weatherNote').textContent = 'Low rain probability nearby. Check soil moisture before irrigation.';
        }
    } catch {
        if (requestId !== weatherRequestId) return;
        currentWeatherContext = null;
        $('#weatherTemperature').textContent = '—';
        $('#weatherHumidity').textContent = '—';
        $('#weatherWind').textContent = '—';
        $('#weatherCondition').textContent = 'Live weather unavailable';
        $('#weatherNote').textContent = 'Use location again to refresh weather.';
        const weatherSourceLabel = $('#weatherSourceLabel');
        if (weatherSourceLabel) weatherSourceLabel.textContent = 'Weather source unavailable.';
    }
}

let activeCropCategory = 'All';

function normalizeSearchText(value) {
    return String(value || '')
        .normalize('NFKC')
        .toLocaleLowerCase()
        .replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ')
        .trim();
}

function createSearchIndex(items, getPrimaryText, getSearchableText) {
    return items.map((item, index) => ({
        item,
        index,
        primary: normalizeSearchText(getPrimaryText(item)),
        searchable: normalizeSearchText(getSearchableText(item))
    }));
}

function createSearchQuery(query) {
    const normalizedQuery = normalizeSearchText(query);
    const tokens = normalizedQuery.split(/\s+/);
    return (entry) => {
        if (!normalizedQuery) return 1;
        const searchable = `${entry.primary} ${entry.searchable}`;
        if (!tokens.every((token) => searchable.includes(token))) return 0;

        let score = entry.primary === normalizedQuery ? 100 : entry.primary.includes(normalizedQuery) ? 50 : 0;
        tokens.forEach((token) => {
            score += entry.primary.startsWith(token) ? 12 : entry.primary.includes(token) ? 8 : 2;
        });
        return score;
    };
}

const CROP_SEARCH_INDEX = createSearchIndex(
    INDIA_CROPS,
    (crop) => crop[1],
    (crop) => `${crop[0]} ${crop[2]}`
);
const EMERGENCY_SEARCH_INDEX = createSearchIndex(
    OFFLINE_EMERGENCY_GUIDE,
    (entry) => Object.values(entry.title).join(' '),
    (entry) => `${entry.category} ${Object.values(entry.steps).flat().join(' ')}`
);

function renderCropCatalog() {
    const catalog = $('#cropCatalog');
    if (!catalog) return;
    const matchesSearch = createSearchQuery($('#cropSearch')?.value || '');
    const visible = CROP_SEARCH_INDEX
        .map((entry) => ({ entry, index: entry.index, score: matchesSearch(entry) }))
        .filter(({ entry, score }) => (activeCropCategory === 'All' || entry.item[0] === activeCropCategory) && score > 0)
        .sort((a, b) => b.score - a.score || a.index - b.index);
    catalog.innerHTML = visible.length ? visible.map(({ entry: { item: [, name, description] } }) => `
        <button class="crop-card" type="button" data-crop-name="${name}">
            <strong>${name}</strong>
            <span>${description}</span>
        </button>
    `).join('') : `<p class="crop-empty">${translations[currentLanguage].cropSearchEmpty || translations.en.cropSearchEmpty}</p>`;
    $('#cropCount').textContent = `${visible.length} crop${visible.length === 1 ? '' : 's'}`;
}

function initializeCropGuide() {
    const categories = ['All', ...new Set(INDIA_CROPS.map(([category]) => category))];
    const categoryContainer = $('#cropCategories');
    if (!categoryContainer) return;
    categoryContainer.innerHTML = categories.map((category) => `
        <button class="crop-category${category === activeCropCategory ? ' active' : ''}" type="button" data-category="${category}">${category}</button>
    `).join('');
    renderCropCatalog();
}

let activeEmergencyCategory = 'All';

function emergencyText(value) {
    if (!value) return '';
    return value[currentLanguage] || value.en || '';
}

function renderEmergencyGuide() {
    const catalog = $('#emergencyCatalog');
    if (!catalog) return;
    const matchesSearch = createSearchQuery($('#emergencySearch')?.value || '');
    const language = ['hi', 'mr'].includes(currentLanguage) ? currentLanguage : 'en';
    const visible = EMERGENCY_SEARCH_INDEX
        .map((entry) => ({
            entry,
            index: entry.index,
            score: matchesSearch(entry)
        }))
        .filter(({ entry, score }) => (activeEmergencyCategory === 'All' || entry.item.category === activeEmergencyCategory) && score > 0)
        .sort((a, b) => b.score - a.score || a.index - b.index);
    catalog.innerHTML = visible.map(({ entry: { item: entry } }) => {
        const steps = entry.steps[language] || entry.steps.en;
        return `
            <article class="emergency-card">
                <span class="emergency-category">${entry.category}</span>
                <h2>${emergencyText(entry.title)}</h2>
                <ol>${steps.map((step) => `<li>${step}</li>`).join('')}</ol>
            </article>
        `;
    }).join('');
    if (!visible.length) {
        catalog.innerHTML = `<div class="emergency-empty">${language === 'hi' ? 'इस विषय से जुड़ा कोई गाइड नहीं मिला। अपना सवाल बदलें।' : language === 'mr' ? 'या विषयासाठी मार्गदर्शक सापडला नाही. वेगळी माहिती शोधा.' : 'No matching guide found. Try a different search.'}</div>`;
    }
}

function initializeEmergencyGuide() {
    const categories = ['All', ...new Set(OFFLINE_EMERGENCY_GUIDE.map((entry) => entry.category))];
    const container = $('#emergencyCategories');
    if (!container) return;
    container.innerHTML = categories.map((category) => `
        <button class="emergency-category${category === activeEmergencyCategory ? ' active' : ''}" type="button" data-emergency-category="${category}">${category}</button>
    `).join('');
    renderEmergencyGuide();
}

function updateOfflineStatus() {
    const status = $('#offlineStatus');
    if (!status) return;
    status.classList.toggle('offline', !navigator.onLine);
    $('span', status).textContent = navigator.onLine
        ? 'Internet connected — emergency guide is also available offline.'
        : 'Offline — emergency guide remains available.';
}

function calendarPlanKey() {
    return `${$('#calendarState').value}|${$('#calendarCrop').value}|${$('#calendarSeason').value}`;
}

function renderCropCalendar() {
    const crop = $('#calendarCrop').value;
    const season = $('#calendarSeason').value;
    const state = $('#calendarState').value;
    const plan = CROP_CALENDAR[crop]?.[season];
    const summary = $('#calendarSummary');
    const timeline = $('#calendarTimeline');
    if (!summary || !timeline) return;

    if (!plan) {
        summary.innerHTML = `<strong>${crop}</strong><span>${season} plan unavailable for this crop</span>`;
        timeline.innerHTML = '<div class="calendar-empty">Try another compatible season for this crop.</div>';
        return;
    }

    summary.innerHTML = `
        <div><span>STATE</span><strong>${state}</strong></div>
        <div><span>CROP</span><strong>${crop}</strong></div>
        <div><span>SEASON</span><strong>${season}</strong></div>
    `;
    timeline.innerHTML = plan.map((item, index) => {
        const [dates, action] = item.includes(':') ? item.split(': ', 2) : [item, 'Field check'];
        return `
            <article class="calendar-event">
                <span class="calendar-step">${String(index + 1).padStart(2, '0')}</span>
                <div><small>${dates}</small><strong>${action}</strong></div>
            </article>
        `;
    }).join('');
}

function getSavedCalendarReminders() {
    try {
        return JSON.parse(localStorage.getItem('khetsathi-calendar-reminders')) || [];
    } catch {
        return [];
    }
}

function renderCalendarReminders() {
    const list = $('#calendarReminderList');
    if (!list) return;
    const reminders = getSavedCalendarReminders();
    if (!reminders.length) {
        list.innerHTML = '<div class="calendar-empty">No calendar plans saved yet.</div>';
        return;
    }
    list.innerHTML = reminders.map((reminder, index) => `
        <article class="calendar-reminder">
            <span class="reminder-icon"><i data-lucide="calendar-check"></i></span>
            <div><strong>${reminder.crop} · ${reminder.season}</strong><small>${reminder.state} · ${reminder.savedAt}</small></div>
            <button type="button" class="icon-button small-icon remove-calendar-reminder" data-reminder-index="${index}" aria-label="Remove reminder"><i data-lucide="trash-2"></i></button>
        </article>
    `).join('');
    refreshIcons();
}

function saveCalendarReminder() {
    const reminders = getSavedCalendarReminders();
    const key = calendarPlanKey();
    if (reminders.some((reminder) => reminder.key === key)) {
        renderCalendarReminders();
        return;
    }
    reminders.unshift({
        key,
        state: $('#calendarState').value,
        crop: $('#calendarCrop').value,
        season: $('#calendarSeason').value,
        savedAt: new Date().toLocaleDateString()
    });
    localStorage.setItem('khetsathi-calendar-reminders', JSON.stringify(reminders.slice(0, 20)));
    renderCalendarReminders();
}

function getCropCycle() { try { return JSON.parse(localStorage.getItem('khetsathi-crop-cycle')) || null; } catch { return null; } }
function renderDailyCoach() {
    const cycle = getCropCycle(), title = $('#dailyCoachTitle'), task = $('#dailyCoachTask'), play = $('#playDailyCoach');
    if (!title || !task) return;
    if (!cycle) { play.hidden = true; return; }
    const start = new Date(`${cycle.startDate}T00:00:00`), today = new Date(); today.setHours(0,0,0,0);
    const day = Math.max(1, Math.floor((today - start) / 86400000) + 1), plan = CROP_CALENDAR[cycle.crop]?.[cycle.season] || [];
    const item = plan[Math.min(day - 1, Math.max(plan.length - 1, 0))] || 'Check your crop, soil moisture, and weather today';
    const action = item.includes(':') ? item.split(': ', 2)[1] : item;
    title.textContent = `${cycle.crop} · Day ${day}`; task.textContent = action; play.hidden = false;
    play.dataset.speech = `Namaskar. Today is day ${day} of your ${cycle.crop} crop cycle. ${action}. Check local weather and your field before taking action.`;
    $('#cycleStartDate').value = cycle.startDate; $('#cycleReminderTime').value = cycle.time || '07:00';
}
function saveCropCycle() {
    const startDate = $('#cycleStartDate')?.value; if (!startDate) { $('#cycleStartDate')?.focus(); return; }
    localStorage.setItem('khetsathi-crop-cycle', JSON.stringify({ startDate, time: $('#cycleReminderTime').value, crop: $('#calendarCrop').value, season: $('#calendarSeason').value, state: $('#calendarState').value }));
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); renderDailyCoach();
}
const FALLBACK_SHOPS = [{ shop_name: 'Kisan Seva Kendra', village_taluka: 'Pune Taluka', phone_number: '919876543210' }, { shop_name: 'Maha Agro Centre', village_taluka: 'Nashik Taluka', phone_number: '919812345678' }];
let krishiShops = FALLBACK_SHOPS;
async function loadKrishiShops() { const select = $('#krishiShopSelect'); if (!select) return; try { const response = await fetch(`/api/shops?state=${encodeURIComponent($('#calendarState')?.value || '')}`); const data = await response.json(); if (data.shops?.length) krishiShops = data.shops; } catch {} select.innerHTML = krishiShops.map((shop, i) => `<option value="${i}">${shop.shop_name} · ${shop.village_taluka}</option>`).join(''); }
function askKrishiKendra() { const shop = krishiShops[Number($('#krishiShopSelect')?.value) || 0]; if (!shop) return; const task = $('#dailyCoachTask')?.textContent || 'aaj ka crop calendar task'; const message = `Namaste ${shop.shop_name}, KhetSathi calendar ke hisaab se aaj ${$('#calendarCrop')?.value || 'fasal'} ke liye: ${task}. Kripya current rate, stock aur approved product batayein. Gaon/Taluka: ${shop.village_taluka}. Dhanyavaad.`; window.open(`https://wa.me/${String(shop.phone_number).replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank', 'noopener'); }
function runDailyCoachNotification() {
    const cycle = getCropCycle(); if (!cycle) return; const now = new Date();
    if (`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}` !== (cycle.time || '07:00')) return;
    const key = `khetsathi-coach-${new Date().toISOString().slice(0,10)}`; if (localStorage.getItem(key)) return; localStorage.setItem(key, '1');
    if ('Notification' in window && Notification.permission === 'granted') new Notification(`KhetSathi · ${cycle.crop}`, { body: $('#dailyCoachTask')?.textContent || 'Check your crop today.', icon: 'pitch-hero.png' });
}

function formatMarketPrice(value) {
    return `₹${Number(value).toLocaleString('en-IN')}`;
}

const MAHARASHTRA_DISTRICTS = ['Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Osmanabad', 'Palghar', 'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal'];

function updateMarketDistricts() {
    const state = $('#marketState')?.value;
    const select = $('#marketDistrict');
    if (!select) return;
    const current = select.value;
    const districts = state === 'Maharashtra' ? MAHARASHTRA_DISTRICTS : ['All districts'];
    select.innerHTML = districts.map((district) => `<option value="${district === 'All districts' ? '' : district}">${district}</option>`).join('');
    if (districts.includes(current)) select.value = current;
}

function getMarketRows() {
    const state = $('#marketState')?.value;
    const district = $('#marketDistrict')?.value;
    const commodity = $('#marketCommodity')?.value;
    let rows = REFERENCE_MARKET_PRICES.filter((row) => {
        const stateMatch = !state || row.state === state;
        const districtMatch = !district || row.district === district;
        return stateMatch && districtMatch;
    });
    if (!rows.length) {
        rows = REFERENCE_MARKET_PRICES.filter((row) => !state || row.state === state);
    }
    if (commodity && commodity !== 'All') {
        const commodityRows = rows.filter((row) => row.commodity === commodity);
        if (commodityRows.length) rows = commodityRows;
        else rows = REFERENCE_MARKET_PRICES.filter((row) => row.commodity === commodity).slice(0, 6);
    }
    return rows;
}

function renderMarketPrices(rows = getMarketRows(), sourceLabel = 'Reference prices — verify before selling') {
    const body = $('#marketTableBody');
    const summary = $('#marketSummary');
    const status = $('#marketStatus');
    if (!body || !summary) return;
    currentMarketRows = rows.slice(0, 12);
    currentMarketSource = sourceLabel;
    if (!rows.length) {
        body.innerHTML = '<tr><td colspan="5">No price records matched these filters.</td></tr>';
        summary.innerHTML = '';
        renderSaleComparison();
        return;
    }
    const modalValues = rows.map((row) => Number(row.modal)).filter(Number.isFinite);
    const average = modalValues.length ? Math.round(modalValues.reduce((sum, value) => sum + value, 0) / modalValues.length) : 0;
    const arrivals = rows.reduce((sum, row) => sum + (Number(row.arrivals) || 0), 0);
    summary.innerHTML = `
        <div><span>RECORDS</span><strong>${rows.length}</strong></div>
        <div><span>AVG MODAL</span><strong>${formatMarketPrice(average)}</strong></div>
        <div><span>TOTAL ARRIVALS</span><strong>${arrivals.toLocaleString('en-IN')} quintal</strong></div>
    `;
    body.innerHTML = rows.map((row) => `
        <tr>
            <td><strong>${row.commodity}</strong><small>${row.date || ''}</small></td>
            <td><strong>${row.market}</strong><small>${row.district}, ${row.state}</small></td>
            <td>${Number(row.arrivals).toLocaleString('en-IN')}</td>
            <td><strong>${formatMarketPrice(row.modal)}</strong></td>
            <td>${formatMarketPrice(row.min)} – ${formatMarketPrice(row.max)}</td>
        </tr>
    `).join('');
    if (status) {
        $('span', status).textContent = sourceLabel;
        refreshIcons();
    }
    renderSaleComparison();
}

function saleText(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

function getSalePlanRecords() {
    try {
        const records = JSON.parse(localStorage.getItem(SALE_PLANS_KEY) || '[]');
        return Array.isArray(records) ? records : [];
    } catch {
        return [];
    }
}

function readSaleComparison() {
    if ($('#marketCommodity')?.value === 'All') return null;
    const quantity = Number($('#saleQuantity')?.value);
    const otherCosts = Number($('#saleOtherCosts')?.value);
    if (!Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(otherCosts) || otherCosts < 0) return null;
    const comparisons = currentMarketRows.map((row, index) => {
        const offerInput = $(`[data-sale-offer="${index}"]`);
        const transportInput = $(`[data-sale-transport="${index}"]`);
        const feesInput = $(`[data-sale-fees="${index}"]`);
        const hasEnteredOffer = Boolean(offerInput && offerInput.value.trim() !== '');
        const enteredOffer = hasEnteredOffer ? Number(offerInput.value) : null;
        const transportPerQuintal = Number(transportInput?.value || 0);
        const feesPerQuintal = Number(feesInput?.value || 0);
        if (hasEnteredOffer && (!Number.isFinite(enteredOffer) || enteredOffer <= 0)) return null;
        const pricePerQuintal = enteredOffer !== null && Number.isFinite(enteredOffer) && enteredOffer > 0
            ? enteredOffer
            : Number(row.modal);
        if (!Number.isFinite(pricePerQuintal) || pricePerQuintal <= 0
            || !Number.isFinite(transportPerQuintal) || transportPerQuintal < 0
            || !Number.isFinite(feesPerQuintal) || feesPerQuintal < 0) return null;
        const net = pricePerQuintal * quantity - otherCosts - (transportPerQuintal + feesPerQuintal) * quantity;
        if (!Number.isFinite(net)) return null;
        return {
            index,
            market: row.market || 'Mandi',
            district: row.district || '',
            commodity: row.commodity || $('#marketCommodity')?.value || '',
            recordDate: row.date || 'Date unavailable',
            pricePerQuintal,
            listedModal: Number(row.modal) || 0,
            usesActualOffer: enteredOffer !== null && Number.isFinite(enteredOffer) && enteredOffer > 0,
            transportPerQuintal,
            feesPerQuintal,
            net
        };
    });
    return comparisons.every(Boolean) ? comparisons : null;
}

function renderSaleComparison() {
    const tbody = $('#saleComparisonRows');
    const summary = $('#saleResultSummary');
    if (!tbody || !summary) return;
    if (!currentMarketRows.length) {
        tbody.innerHTML = `<tr><td colspan="6">${escapeHtml(saleText('saleNoRows'))}</td></tr>`;
        summary.textContent = '';
        return;
    }
    const previousInputs = new Map();
    tbody.querySelectorAll('[data-sale-row-key]').forEach((rowElement) => {
        previousInputs.set(rowElement.dataset.saleRowKey, {
            offer: $('[data-sale-offer]', rowElement)?.value || '',
            transport: $('[data-sale-transport]', rowElement)?.value || '0',
            fees: $('[data-sale-fees]', rowElement)?.value || '0'
        });
    });
    const rowSignature = JSON.stringify(currentMarketRows.map((row) => [row.market, row.district, row.commodity, row.modal, row.date]));
    if (!tbody.children.length || tbody.dataset.rowSignature !== rowSignature) {
        tbody.dataset.rowSignature = rowSignature;
        tbody.innerHTML = currentMarketRows.map((row, index) => {
            const rowKey = [row.commodity, row.market, row.district].join('|');
            const previous = previousInputs.get(rowKey);
            return `
            <tr data-sale-row-key="${escapeHtml(rowKey)}">
                <td><strong>${escapeHtml(row.market || 'Mandi')}</strong><small>${escapeHtml(row.district || '')}, ${escapeHtml(row.state || '')} · ${escapeHtml(row.date || 'Date unavailable')}</small></td>
                <td>${formatMarketPrice(row.modal)}<small>${escapeHtml(saleText('salePerQuintal'))}</small></td>
                <td><input type="number" min="0.01" step="1" inputmode="decimal" aria-label="${escapeHtml(saleText('saleColumnOffer'))}: ${escapeHtml(row.market || 'mandi')}" placeholder="${escapeHtml(saleText('saleListedEstimate'))}" value="${escapeHtml(previous?.offer || '')}" data-sale-offer="${index}"></td>
                <td><input type="number" min="0" step="1" value="${escapeHtml(previous?.transport || '0')}" inputmode="numeric" aria-label="${escapeHtml(saleText('saleColumnTransport'))}: ${escapeHtml(row.market || 'mandi')}" data-sale-transport="${index}"></td>
                <td><input type="number" min="0" step="1" value="${escapeHtml(previous?.fees || '0')}" inputmode="numeric" aria-label="${escapeHtml(saleText('saleColumnFees'))}: ${escapeHtml(row.market || 'mandi')}" data-sale-fees="${index}"></td>
                <td><strong data-sale-net="${index}">—</strong><small data-sale-basis="${index}"></small></td>
            </tr>`;
        }).join('');
    }
    const comparisons = readSaleComparison();
    if (!comparisons || !comparisons.length) {
        summary.textContent = $('#marketCommodity').value === 'All'
            ? saleText('saleChooseCrop')
            : saleText('saleEnterQuantity');
        currentMarketRows.forEach((_, index) => {
            const net = $(`[data-sale-net="${index}"]`);
            const basis = $(`[data-sale-basis="${index}"]`);
            if (net) net.textContent = '—';
            if (basis) basis.textContent = '';
        });
        return;
    }
    const ranked = comparisons.slice().sort((a, b) => b.net - a.net);
    const highest = ranked[0];
    comparisons.forEach((comparison) => {
        const index = comparison.index;
        const net = $(`[data-sale-net="${index}"]`);
        const basis = $(`[data-sale-basis="${index}"]`);
        if (net) net.textContent = formatRupees(comparison.net);
        const breakEven = comparison.transportPerQuintal + comparison.feesPerQuintal
            + (Number($('#saleOtherCosts').value) / Number($('#saleQuantity').value));
        if (basis) basis.textContent = `${saleText(comparison.usesActualOffer ? 'saleActualOffer' : 'saleListedEstimate')} · ${saleText('saleBreakEven')} ${formatMarketPrice(breakEven)}/${saleText('saleQuintal')}`;
    });
    const liveRecord = /AGMARKNET via data\.gov\.in/i.test(currentMarketSource);
    summary.textContent = `${saleText('saleHighest')} ${highest.market}${highest.district ? ` (${highest.district})` : ''} ${saleText('saleHighestSuffix')}: ${formatRupees(highest.net)}. ${saleText('saleQuantityNote')}: ${Number($('#saleQuantity').value).toLocaleString('en-IN')} ${saleText('saleQuintal')}. ${saleText(liveRecord ? 'saleLiveNotice' : 'saleReferenceNotice')}`;
}

function renderSavedSalePlans() {
    const container = $('#savedSalePlans');
    if (!container) return;
    const plans = getSalePlanRecords();
    container.innerHTML = plans.length ? plans.map((plan, index) => `
        <article class="saved-sale-plan">
            <span><strong>${escapeHtml(plan.commodity || 'Crop')}</strong> · ${Number(plan.quantity).toLocaleString('en-IN')} ${saleText('saleQuintal')} · ${saleText('saleBestEstimate')} ${formatRupees(plan.bestEstimatedNet)}<small>${saleText('saleSavedAt')} ${new Date(plan.savedAt).toLocaleDateString()} · ${escapeHtml(plan.priceSource)}</small></span>
            <button class="icon-button small-icon" type="button" aria-label="Delete saved sale comparison" data-sale-plan-index="${index}"><i data-lucide="trash-2"></i></button>
        </article>        `).join('') : `<p class="sale-planner-status">${escapeHtml(saleText('saleSavedEmpty'))}</p>`;
    refreshIcons();
}

function saveSaleComparison() {
    const comparisons = readSaleComparison();
    const quantity = Number($('#saleQuantity').value);
    if (!comparisons || !comparisons.length) {
        $('#salePlannerStatus').textContent = saleText('saleInputError');
        return;
    }
    const best = comparisons.reduce((highest, current) => current.net > highest.net ? current : highest);
    const plan = {
        commodity: $('#marketCommodity').value,
        state: $('#marketState').value,
        district: $('#marketDistrict').value,
        quantity,
        otherCosts: Number($('#saleOtherCosts').value),
        comparisons,
        bestEstimatedNet: best.net,
        priceSource: currentMarketSource,
        savedAt: new Date().toISOString()
    };
    const plans = getSalePlanRecords();
    plans.unshift(plan);
    localStorage.setItem(SALE_PLANS_KEY, JSON.stringify(plans.slice(0, 20)));
    $('#salePlannerStatus').textContent = saleText('saleSavedMessage');
    renderSavedSalePlans();
}

async function refreshMarketPrices() {
    const status = $('#marketStatus');
    const button = $('#refreshMarketPrices');
    const filters = {
        state: $('#marketState')?.value,
        district: $('#marketDistrict')?.value,
        commodity: $('#marketCommodity')?.value
    };
    currentMarketContext = null;
    if (status) $('span', status).textContent = 'Checking official market source...';
    if (button) button.disabled = true;
    try {
        const response = await fetch('/api/market-prices', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(filters)
        });
        if (!response.ok) {
            const errorBody = await response.json().catch(() => null);
            throw new Error(errorBody?.error || 'Live market source unavailable');
        }
        const result = await response.json();
        if (!Array.isArray(result.records) || !result.records.length) throw new Error('No live records');
        if (filters.state !== $('#marketState')?.value
            || filters.district !== $('#marketDistrict')?.value
            || filters.commodity !== $('#marketCommodity')?.value) return;
        currentMarketContext = {
            fetchedAt: result.fetchedAt || result.updatedAt,
            records: result.records.slice(0, 20)
        };
        renderMarketPrices(result.records, `AGMARKNET via data.gov.in — fetched ${result.fetchedAt || result.updatedAt || 'recently'}`);
    } catch (error) {
        const message = error instanceof Error ? error.message : '';
        renderMarketPrices(
            getMarketRows(),
            message === 'Official market API key is not configured.'
                ? 'Reference prices — live API key not configured'
                : 'Reference prices — official source unavailable'
        );
    } finally {
        if (button) button.disabled = false;
    }
}

function getSavedFields() {
    try {
        const fields = JSON.parse(localStorage.getItem('khetsathi-fields'));
        return Array.isArray(fields) ? fields : [];
    } catch {
        return [];
    }
}

function getSelectedFieldId() {
    return localStorage.getItem('khetsathi-selected-field') || '';
}

function getSelectedField() {
    const selectedId = getSelectedFieldId();
    return getSavedFields().find((field) => field.id === selectedId) || null;
}

function getFieldDays(field) {
    if (!field?.sowing) return '';
    const sowingDate = new Date(`${field.sowing}T00:00:00`);
    if (Number.isNaN(sowingDate.getTime())) return '';
    return Math.max(0, Math.floor((Date.now() - sowingDate.getTime()) / 86400000));
}

function getFieldStageProgress(stage) {
    return {
        Planting: 16,
        Vegetative: 42,
        Bulbing: 68,
        'Flowering / fruiting': 82,
        Harvest: 100
    }[stage] || 0;
}

function renderActiveFieldPicker() {
    const select = $('#activeFieldSelect');
    if (!select) return;
    const fields = getSavedFields();
    const selectedId = getSelectedFieldId();
    select.innerHTML = [
        `<option value="">${escapeHtml(translations[currentLanguage].chooseField || translations.en.chooseField)}</option>`,
        ...fields.map((field) => `<option value="${escapeHtml(field.id)}">${escapeHtml(field.name || field.crop || 'Field')}</option>`)
    ].join('');
    select.value = fields.some((field) => field.id === selectedId) ? selectedId : '';
    select.disabled = !fields.length;
}

function renderSelectedFieldDashboard() {
    renderActiveFieldPicker();
    const field = getSelectedField();
    const setupCallout = $('#fieldSetupCallout');
    if (setupCallout) setupCallout.hidden = Boolean(field);
    const days = getFieldDays(field);
    const stage = field?.stage || '';
    const crop = field?.crop || '';
    const cropLabel = crop || translations[currentLanguage].chooseField || translations.en.chooseField;
    const languageCopy = translations[currentLanguage] || translations.en;
    const stageLabel = stage || languageCopy.growthStageUnset || translations.en.growthStageUnset;
    const areaLabel = field ? `${field.area} ${field.areaUnit}` : '—';
    const daysLabel = days === '' ? '—' : `${days} ${days === 1 ? 'day' : 'days'} in`;

    $('#dashboardCropName').textContent = cropLabel;
    $('#dashboardAreaValue').textContent = areaLabel;
    $('#dashboardDaysValue').textContent = daysLabel;
    $('#dashboardGrowthStage').textContent = stageLabel;
    $('#dashboardGrowthProgress').style.width = `${getFieldStageProgress(stage)}%`;
    $('#dashboardFieldStatus').textContent = field
        ? (languageCopy.fieldSelected || translations.en.fieldSelected)
        : (languageCopy.chooseField || translations.en.chooseField);

    const image = $('#guideCropImage');
    const isOnion = /onion/i.test(crop);
    if (image) {
        image.src = isOnion
            ? 'https://images.unsplash.com/photo-1683355739329-cea18ba93f02?auto=format&fit=crop&w=900&q=85'
            : 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85';
        image.alt = field ? `${cropLabel} field` : 'Green agricultural fields';
    }
    $('#guideCropTitle').textContent = field ? `Growing ${cropLabel.toLowerCase()}` : 'Choose a field to begin';
    $('#guideCropCopy').textContent = field
        ? `A stage-by-stage companion for ${cropLabel.toLowerCase()} decisions, irrigation, and harvest planning.`
        : 'Create or select a field profile to personalize this crop guide.';
    $('#guideAskLabel').textContent = field ? `Ask about ${cropLabel.toLowerCase()}` : 'Choose a field first';
    $('#guideStageLabel').textContent = field
        ? (stage ? stage.toUpperCase() : 'GROWTH STAGE NOT SET')
        : 'SELECT A FIELD';
    updateFarmLocationLabels();
}

function saveSavedFields(fields) {
    localStorage.setItem('khetsathi-fields', JSON.stringify(fields.slice(0, 50)));
}

function resetFieldForm() {
    $('#fieldProfileId').value = '';
    $('#fieldProfileForm').reset();
    $('#fieldFormTitle').textContent = 'Add a field';
    $('#deleteFieldButton').hidden = true;
}

function renderFieldProfiles() {
    const fields = getSavedFields();
    const selectedId = getSelectedFieldId();
    renderActiveFieldPicker();
    $('#fieldCount').textContent = `${fields.length} field${fields.length === 1 ? '' : 's'}`;
    const cards = $('#fieldProfileCards');
    if (!cards) return;
    if (!fields.length) {
        cards.innerHTML = '<div class="field-empty">No fields saved yet.</div>';
        renderSelectedFieldDashboard();
        return;
    }
    cards.innerHTML = fields.map((field) => `
        <button type="button" class="field-profile-card${field.id === selectedId ? ' selected' : ''}" data-field-id="${field.id}">
            <span class="field-card-icon"><i data-lucide="sprout"></i></span>
            <span><strong>${field.name}</strong><small>${field.crop} · ${field.area} ${field.areaUnit}</small><em>${field.location || 'Location not added'}</em></span>
            ${field.id === selectedId ? '<i data-lucide="check" class="field-selected-check"></i>' : ''}
        </button>
    `).join('');
    refreshIcons();
    renderSelectedFieldDashboard();
}

function openFieldProfile(fieldId = '') {
    const field = getSavedFields().find((item) => item.id === fieldId);
    if (!field) {
        resetFieldForm();
        return;
    }
    $('#fieldProfileId').value = field.id;
    $('#fieldFormTitle').textContent = field.name;
    $('#fieldName').value = field.name;
    $('#fieldArea').value = field.area;
    $('#fieldAreaUnit').value = field.areaUnit;
    $('#fieldCrop').value = field.crop;
    $('#fieldVariety').value = field.variety;
    $('#fieldStage').value = field.stage || '';
    $('#fieldSoil').value = field.soil;
    $('#fieldIrrigation').value = field.irrigation;
    $('#fieldSowing').value = field.sowing;
    $('#fieldLocation').value = field.location;
    $('#fieldNotes').value = field.notes;
    $('#deleteFieldButton').hidden = false;
}

function saveFieldProfile(event) {
    event.preventDefault();
    const fields = getSavedFields();
    const id = $('#fieldProfileId').value || `field-${Date.now()}`;
    const field = {
        id,
        name: $('#fieldName').value.trim(),
        area: $('#fieldArea').value,
        areaUnit: $('#fieldAreaUnit').value,
        crop: $('#fieldCrop').value,
        variety: $('#fieldVariety').value.trim(),
        stage: $('#fieldStage').value,
        soil: $('#fieldSoil').value,
        irrigation: $('#fieldIrrigation').value,
        sowing: $('#fieldSowing').value,
        location: $('#fieldLocation').value.trim(),
        notes: $('#fieldNotes').value.trim()
    };
    const existingIndex = fields.findIndex((item) => item.id === id);
    if (existingIndex >= 0) fields[existingIndex] = field;
    else fields.unshift(field);
    saveSavedFields(fields);
    localStorage.setItem('khetsathi-selected-field', id);
    openFieldProfile(id);
    renderFieldProfiles();
    renderSelectedFieldDashboard();
}

function deleteFieldProfile() {
    const id = $('#fieldProfileId').value;
    if (!id) return;
    const fields = getSavedFields().filter((field) => field.id !== id);
    saveSavedFields(fields);
    if (getSelectedFieldId() === id) localStorage.removeItem('khetsathi-selected-field');
    resetFieldForm();
    renderFieldProfiles();
    renderSelectedFieldDashboard();
}

function getSelectedFieldContext() {
    const field = getSelectedField();
    if (!field) return '';
    return ` Selected field context: ${field.name}; crop ${field.crop}${field.variety ? ` (${field.variety})` : ''}; growth stage ${field.stage || 'not set'}; area ${field.area} ${field.areaUnit}; soil ${field.soil}; irrigation ${field.irrigation}; sowing date ${field.sowing || 'not set'}; location ${field.location || 'not set'}; notes ${field.notes || 'none'}.`;
}

function initializeExpertConsultation() {
    const field = getSelectedField();
    if (!field) return;
    $('#expertCrop').value = field.crop || '';
    $('#expertStage').value = field.stage || '';
    if (field.location) {
        const parts = field.location.split(/[,·]/).map((part) => part.trim()).filter(Boolean);
        $('#expertDistrict').value = parts[parts.length - 1] || field.location;
    }
}

function prepareExpertSummary(event) {
    event.preventDefault();
    const language = ['hi', 'mr'].includes(currentLanguage) ? currentLanguage : 'en';
    const values = {
        crop: $('#expertCrop').value.trim(),
        stage: $('#expertStage').value.trim(),
        state: $('#expertState').value.trim(),
        district: $('#expertDistrict').value.trim(),
        question: $('#expertQuestion').value.trim()
    };
    const labels = language === 'hi'
        ? { title: 'कृषि विशेषज्ञ के लिए सवाल', crop: 'फसल', stage: 'विकास अवस्था', state: 'राज्य', district: 'जिला', question: 'समस्या और सवाल', missing: 'नहीं बताया' }
        : language === 'mr'
            ? { title: 'कृषी तज्ज्ञांसाठी प्रश्न', crop: 'पीक', stage: 'वाढीची अवस्था', state: 'राज्य', district: 'जिल्हा', question: 'समस्या आणि प्रश्न', missing: 'दिलेली नाही' }
            : { title: 'Question for an agricultural expert', crop: 'Crop', stage: 'Growth stage', state: 'State', district: 'District', question: 'Problem and question', missing: 'Not provided' };
    const summary = [
        labels.title,
        `${labels.crop}: ${values.crop || labels.missing}`,
        `${labels.stage}: ${values.stage || labels.missing}`,
        `${labels.state}: ${values.state || labels.missing}`,
        `${labels.district}: ${values.district || labels.missing}`,
        `${labels.question}: ${values.question}`
    ].join('\n');
    $('#expertSummary').value = summary;
    $('#expertSummaryWrap').hidden = false;
    $('#expertStatus').textContent = '';
}

function saveExpertSummary() {
    const summary = $('#expertSummary').value.trim();
    if (!summary) return;
    const draft = {
        savedAt: new Date().toISOString(),
        summary
    };
    localStorage.setItem('khetsathi-expert-draft', JSON.stringify(draft));
    $('#expertStatus').textContent = translations[currentLanguage].expertDraftSaved || 'Consultation draft saved on this device.';
}

async function copyExpertSummary() {
    const summary = $('#expertSummary').value;
    try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
            $('#expertSummary').focus();
            $('#expertSummary').select();
            $('#expertStatus').textContent = translations[currentLanguage].expertCopyManual;
            return;
        }
        await navigator.clipboard.writeText(summary);
        $('#expertStatus').textContent = translations[currentLanguage].expertCopySuccess;
    } catch {
        $('#expertSummary').focus();
        $('#expertSummary').select();
        $('#expertStatus').textContent = translations[currentLanguage].expertCopyError;
    }
}

let cachedWeatherAlerts = null;

function getAlertPreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem('khetsathi-alert-preferences'));
        return saved && typeof saved === 'object' ? saved : null;
    } catch {
        return null;
    }
}

function saveAlertPreferences() {
    const preferences = {};
    $$('[data-alert-type]').forEach((input) => {
        preferences[input.dataset.alertType] = input.checked;
    });
    localStorage.setItem('khetsathi-alert-preferences', JSON.stringify(preferences));
    renderWeatherAlerts();
}

function initializeAlertPreferences() {
    const saved = getAlertPreferences();
    $$('[data-alert-type]').forEach((input) => {
        if (saved && typeof saved[input.dataset.alertType] === 'boolean') {
            input.checked = saved[input.dataset.alertType];
        }
    });
}

function alertIcon(type) {
    return type === 'heat' ? 'thermometer-sun'
        : type === 'rain' ? 'cloud-rain'
            : type === 'wind' ? 'wind'
                : type === 'thunder' ? 'cloud-lightning'
                    : type === 'frost' ? 'snowflake'
                        : 'cloud-sun';
}

function buildWeatherAlerts(data) {
    const alerts = [];
    const daily = data.daily || {};
    const dates = daily.time || [];
    const rain = daily.precipitation_probability_max || [];
    const rainAmount = daily.precipitation_sum || [];
    const maxTemp = daily.temperature_2m_max || [];
    const minTemp = daily.temperature_2m_min || [];
    const wind = daily.wind_speed_10m_max || [];
    const weatherCodes = daily.weather_code || [];

    dates.slice(0, 7).forEach((date, index) => {
        const probability = Number(rain[index]) || 0;
        const amount = Number(rainAmount[index]) || 0;
        const high = Number(maxTemp[index]);
        const low = Number(minTemp[index]);
        const windSpeed = Number(wind[index]) || 0;
        const code = Number(weatherCodes[index]);

        if (probability >= 70 || amount >= 15) alerts.push({ type: 'rain', level: amount >= 30 || probability >= 85 ? 'High' : 'Moderate', date, title: 'Heavy rain risk', detail: `${probability}% rain probability${amount ? ` · ${amount.toFixed(1)} mm expected` : ''}. Pause irrigation and protect channels.` });
        if (Number.isFinite(high) && high >= 38) alerts.push({ type: 'heat', level: high >= 42 ? 'High' : 'Moderate', date, title: 'Extreme heat', detail: `Maximum temperature ${Math.round(high)}°C. Protect workers and avoid midday spraying.` });
        if (windSpeed >= 30) alerts.push({ type: 'wind', level: windSpeed >= 45 ? 'High' : 'Moderate', date, title: 'Strong wind', detail: `Wind gust context may reach ${Math.round(windSpeed)} km/h. Avoid spraying and secure nets.` });
        if (code >= 95) alerts.push({ type: 'thunder', level: 'High', date, title: 'Thunderstorm risk', detail: 'Storm conditions are forecast. Stop field work and move away from open equipment.' });
        if (Number.isFinite(low) && low <= 4) alerts.push({ type: 'frost', level: low <= 1 ? 'High' : 'Moderate', date, title: 'Frost risk', detail: `Minimum temperature ${Math.round(low)}°C. Protect sensitive seedlings and monitor dew.` });
    });
    return alerts;
}

function enabledAlertType(type) {
    const preferences = getAlertPreferences();
    return preferences ? preferences[type] !== false : true;
}

function renderWeatherAlerts() {
    const activeContainer = $('#activeAlerts');
    const forecastContainer = $('#forecastAlerts');
    if (!activeContainer || !forecastContainer) return;
    if (!cachedWeatherAlerts) {
        activeContainer.innerHTML = '<div class="weather-alert-empty">Refresh to load forecast warnings for this location.</div>';
        forecastContainer.innerHTML = '';
        return;
    }
    const alerts = cachedWeatherAlerts.filter((alert) => enabledAlertType(alert.type));
    if (!alerts.length) {
        activeContainer.innerHTML = '<div class="weather-alert-empty safe">No selected weather warning for the forecast period.</div>';
    } else {
        activeContainer.innerHTML = alerts.slice(0, 3).map((alert) => `
            <article class="active-alert-card ${alert.level.toLowerCase()}">
                <span class="active-alert-icon"><i data-lucide="${alertIcon(alert.type)}"></i></span>
                <div><span>${alert.level} · ${alert.date}</span><strong>${alert.title}</strong><p>${alert.detail}</p></div>
            </article>
        `).join('');
    }
    const grouped = {};
    alerts.forEach((alert) => {
        if (!grouped[alert.date]) grouped[alert.date] = [];
        grouped[alert.date].push(alert);
    });
    const entries = Object.entries(grouped).slice(0, 7);
    forecastContainer.innerHTML = entries.length ? entries.map(([date, dayAlerts]) => `
        <article class="forecast-alert-card">
            <strong>${new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</strong>
            ${dayAlerts.map((alert) => `<span><i data-lucide="${alertIcon(alert.type)}"></i>${alert.title}</span>`).join('')}
        </article>
    `).join('') : '<div class="weather-alert-empty">No forecast cards match your alert preferences.</div>';
    refreshIcons();
}

async function refreshWeatherAlerts() {
    const latitude = currentLocation?.latitude || 19.9975;
    const longitude = currentLocation?.longitude || 73.7898;
    const activeContainer = $('#activeAlerts');
    const button = $('#refreshWeatherAlerts');
    if (activeContainer) activeContainer.innerHTML = '<div class="weather-alert-empty">Checking forecast warnings...</div>';
    if (button) button.disabled = true;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto&forecast_days=7`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Weather alert source unavailable');
        const data = await response.json();
        cachedWeatherAlerts = buildWeatherAlerts(data);
        $('#alertLocationName').textContent = currentLocation?.name || 'Nashik, Maharashtra';
        renderWeatherAlerts();
    } catch {
        if (activeContainer) activeContainer.innerHTML = '<div class="weather-alert-empty">Weather alerts are temporarily unavailable. Check an official India weather warning source before field work.</div>';
        $('#forecastAlerts').innerHTML = '';
    } finally {
        if (button) button.disabled = false;
    }
}

const COST_PLANS_KEY = 'khetsathi-input-cost-plans';

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[character]);
}

function getCostPlans() {
    try {
        const plans = JSON.parse(localStorage.getItem(COST_PLANS_KEY));
        return Array.isArray(plans) ? plans : [];
    } catch {
        return [];
    }
}

function saveCostPlans(plans) {
    localStorage.setItem(COST_PLANS_KEY, JSON.stringify(plans.slice(0, 20)));
}

function readCostPlan() {
    const numericIds = ['costSeed', 'costFertilizer', 'costIrrigation', 'costLabor', 'costPesticide', 'costOther'];
    const costs = {};
    numericIds.forEach((id) => {
        costs[id.replace('cost', '').toLowerCase()] = Math.max(0, Number($(('#' + id)).value) || 0);
    });
    return {
        id: String(Date.now()),
        name: $('#costPlanName').value.trim(),
        crop: $('#costCrop').value.trim(),
        area: Math.max(0.01, Number($('#costArea').value) || 0.01),
        unit: $('#costAreaUnit').value,
        costs,
        savedAt: new Date().toISOString()
    };
}

function calculateCostPlan(plan) {
    const values = plan.costs || {};
    const total = ['seed', 'fertilizer', 'irrigation', 'labor', 'pesticide', 'other']
        .reduce((sum, key) => sum + (Number(values[key]) || 0), 0);
    return { total, perArea: total / (Number(plan.area) || 1) };
}

function formatRupees(value) {
    return '₹' + Math.round(value).toLocaleString('en-IN');
}

function updateCostEstimate() {
    const plan = readCostPlan();
    const { total, perArea } = calculateCostPlan(plan);
    $('#costTotal').textContent = formatRupees(total);
    $('#costPerArea').textContent = `${formatRupees(perArea)} per ${plan.unit}`;
    const labels = {
        seed: translations[currentLanguage].costSeed,
        fertilizer: translations[currentLanguage].costFertilizer,
        irrigation: translations[currentLanguage].costIrrigation,
        labor: translations[currentLanguage].costLabor,
        pesticide: translations[currentLanguage].costPesticide,
        other: translations[currentLanguage].costOther
    };
    $('#costBreakdown').innerHTML = Object.entries(labels).map(([key, label]) => {
        const value = Number(plan.costs[key]) || 0;
        const percent = total > 0 ? Math.round((value / total) * 100) : 0;
        return `<div class="cost-breakdown-row"><span>${label}</span><b>${formatRupees(value)}</b><div class="cost-bar"><span style="width:${percent}%"></span></div></div>`;
    }).join('');
}

function renderCostPlans() {
    const plans = getCostPlans();
    const list = $('#costPlanList');
    if (!plans.length) {
        list.innerHTML = '<p class="cost-empty">No saved cost plans yet.</p>';
        return;
    }
    list.innerHTML = plans.map((plan) => {
        const { total, perArea } = calculateCostPlan(plan);
        return `<article class="cost-plan-card" data-cost-id="${plan.id}">
            <div><strong>${escapeHtml(plan.name || 'Unnamed plan')}</strong><span>${escapeHtml(plan.crop || 'Crop')} · ${plan.area} ${escapeHtml(plan.unit)}</span></div>
            <div class="cost-plan-values"><strong>${formatRupees(total)}</strong><span>${formatRupees(perArea)} / ${escapeHtml(plan.unit)}</span></div>
            <button class="icon-button small-icon cost-load-plan" type="button" aria-label="Open plan" data-cost-id="${plan.id}"><i data-lucide="folder-open"></i></button>
            <button class="icon-button small-icon cost-delete-plan" type="button" aria-label="Delete plan" data-cost-id="${plan.id}"><i data-lucide="trash-2"></i></button>
        </article>`;
    }).join('');
    refreshIcons();
}

function loadCostPlan(id) {
    const plan = getCostPlans().find((item) => item.id === id);
    if (!plan) return;
    $('#costPlanName').value = plan.name || '';
    $('#costCrop').value = plan.crop || '';
    $('#costArea').value = plan.area || 1;
    $('#costAreaUnit').value = plan.unit || 'acre';
    const numericIds = { seed: 'costSeed', fertilizer: 'costFertilizer', irrigation: 'costIrrigation', labor: 'costLabor', pesticide: 'costPesticide', other: 'costOther' };
    Object.entries(numericIds).forEach(([key, id]) => {
        $(('#' + id)).value = plan.costs?.[key] || 0;
    });
    updateCostEstimate();
    $('#costPlanStatus').textContent = 'Saved plan loaded.';
}

const COMMUNITY_REPORTS_KEY = 'khetsathi-community-reports';

function getCommunityReports() {
    try {
        const reports = JSON.parse(localStorage.getItem(COMMUNITY_REPORTS_KEY));
        return Array.isArray(reports) ? reports : [];
    } catch {
        return [];
    }
}

function saveCommunityReports(reports) {
    localStorage.setItem(COMMUNITY_REPORTS_KEY, JSON.stringify(reports.slice(0, 50)));
}

function renderCommunityReports() {
    const reports = getCommunityReports();
    const list = $('#communityReportList');
    if (!reports.length) {
        list.innerHTML = '<p class="community-empty">No saved observations yet.</p>';
        return;
    }
    list.innerHTML = reports.map((report) => `
        <article class="community-report-card">
            <div><span class="community-type">${escapeHtml(report.type)}</span><strong>${escapeHtml(report.crop || 'General observation')}</strong><small>${escapeHtml(report.place || 'Location not specified')} · ${new Date(report.savedAt).toLocaleDateString()}</small></div>
            <p>${escapeHtml(report.observation)}</p>
            <button class="icon-button small-icon community-delete-report" type="button" aria-label="Delete report" data-community-id="${report.id}"><i data-lucide="trash-2"></i></button>
        </article>`).join('');
    refreshIcons();
}

const GOVERNMENT_SCHEMES = [
    { category: 'income', name: 'PM-KISAN', summary: 'Central income-support benefit for eligible landholding farmer families.', documents: 'Aadhaar, bank passbook, land record / 7-12 Utara', link: 'https://pmkisan.gov.in/', source: 'PM-KISAN official portal' },
    { category: 'insurance', name: 'Pradhan Mantri Fasal Bima Yojana', summary: 'Crop insurance for notified crops against eligible yield and other risks.', documents: 'Aadhaar, bank passbook, land record / 7-12 Utara, sowing details', link: 'https://pmfby.gov.in/', source: 'PMFBY official portal' },
    { category: 'credit', name: 'Kisan Credit Card', summary: 'Working-credit support through participating banks for farming needs.', documents: 'Aadhaar, PAN, bank passbook, land record / 7-12 Utara', link: 'https://www.myscheme.gov.in/schemes/kcc', source: 'MyScheme information portal' },
    { category: 'irrigation', name: 'PMKSY / Per Drop More Crop', summary: 'Micro-irrigation and water-use-efficiency support, subject to state implementation.', documents: 'Aadhaar, bank passbook, land record / 7-12 Utara, quotation', link: 'https://pmksy.gov.in/', source: 'PMKSY official portal' },
    { category: 'insurance', name: 'Weather-based crop insurance', summary: 'Insurance linked to weather indices in notified areas and crop seasons.', documents: 'Aadhaar, bank passbook, land record / 7-12 Utara', link: 'https://pmfby.gov.in/', source: 'PMFBY official portal' }
];

const SCHEME_SEARCH_INDEX = createSearchIndex(
    GOVERNMENT_SCHEMES,
    (scheme) => scheme.name,
    (scheme) => `${scheme.category} ${scheme.summary} ${scheme.source}`
);

function renderSchemes() {
    const matchesSearch = createSearchQuery($('#schemeSearch')?.value || '');
    const category = $('#schemeCategory')?.value || 'all';
    const schemes = SCHEME_SEARCH_INDEX
        .map((entry) => ({ entry, index: entry.index, score: matchesSearch(entry) }))
        .filter(({ entry, score }) => (category === 'all' || entry.item.category === category) && score > 0)
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .map(({ entry }) => entry.item);
    $('#schemeList').innerHTML = schemes.length ? schemes.map((scheme) => `
        <article class="scheme-card">
            <span class="scheme-category">${escapeHtml(scheme.category)}</span>
            <h2>${escapeHtml(scheme.name)}</h2><button class="listen-button scheme-listen" type="button" data-speak="${escapeHtml(`${scheme.name}. ${scheme.summary}. जरूरी कागज़: ${scheme.documents || 'आधार, बैंक पासबुक और जमीन का कागज़'}`)}" aria-label="योजना की जानकारी सुनें"><i data-lucide="volume-2"></i><span>सुनें</span></button>
            <p>${escapeHtml(scheme.summary)}</p><div class="scheme-documents"><strong>Zaroori Documents</strong><span>${escapeHtml(scheme.documents || 'Aadhaar, bank passbook, land record')}</span></div>
            <a class="outline-action" href="${scheme.link}" target="_blank" rel="noopener noreferrer">Open official portal <i data-lucide="external-link"></i></a>
            <small>${escapeHtml(scheme.source)}</small>
        </article>`).join('') : '<p class="scheme-empty">No matching scheme found.</p>';
    refreshIcons();
}
const FALLBACK_CSC = [{ operator_name: 'Sahyog CSC Centre', village_taluka: 'Pune Taluka', phone_number: '919876543210', operator_type: 'CSC' }, { operator_name: 'Maha e-Seva Kendra', village_taluka: 'Nashik Taluka', phone_number: '919812345678', operator_type: 'Maha e-Seva' }];
let cscOperators = FALLBACK_CSC;
async function loadCscOperators() { const select = $('#cscOperatorSelect'); if (!select) return; try { const response = await fetch(`/api/csc-operators?state=${encodeURIComponent($('#calendarState')?.value || '')}`); const data = await response.json(); if (data.operators?.length) cscOperators = data.operators; } catch {} select.innerHTML = cscOperators.map((item, i) => `<option value="${i}">${item.operator_name} · ${item.village_taluka}</option>`).join(''); }
function selectedScheme() { const query = createSearchQuery($('#schemeSearch')?.value || ''); return GOVERNMENT_SCHEMES.find((scheme) => query(scheme) > 0) || GOVERNMENT_SCHEMES[0]; }
function speakText(text) { if (!('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN'; utterance.rate = 0.85; window.speechSynthesis.speak(utterance); }
document.addEventListener('click', (event) => { const button = event.target.closest('[data-speak]'); if (button) speakText(button.dataset.speak); });
function askCscWhatsapp() { const operator = cscOperators[Number($('#cscOperatorSelect')?.value) || 0]; const scheme = selectedScheme(); if (!operator || !scheme) return; const message = `Namaste ${operator.operator_name}, mujhe ${scheme.name} ka form bharwana hai. Kripya eligibility, zaroori documents aur charges batayein. Documents: ${scheme.documents}. Gaon/Taluka: ${operator.village_taluka}.`; window.open(`https://wa.me/${String(operator.phone_number).replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank', 'noopener'); }
function callCsc() { const operator = cscOperators[Number($('#cscOperatorSelect')?.value) || 0]; if (operator) window.location.href = `tel:${String(operator.phone_number).replace(/\D/g, '')}`; }

const YIELD_RECORDS_KEY = 'khetsathi-yield-records';

function getYieldRecords() {
    try {
        const records = JSON.parse(localStorage.getItem(YIELD_RECORDS_KEY));
        return Array.isArray(records) ? records : [];
    } catch {
        return [];
    }
}

function saveYieldRecords(records) {
    localStorage.setItem(YIELD_RECORDS_KEY, JSON.stringify(records.slice(0, 20)));
}

function readYieldRecord() {
    return {
        id: String(Date.now()),
        name: $('#yieldFieldName').value.trim(),
        crop: $('#yieldCrop').value.trim(),
        season: $('#yieldSeason').value,
        quantity: Math.max(0, Number($('#yieldQuantity').value) || 0),
        quantityUnit: $('#yieldQuantityUnit').value,
        price: Math.max(0, Number($('#yieldSalePrice').value) || 0),
        priceUnit: $('#yieldPriceUnit').value,
        expenses: Math.max(0, Number($('#yieldExpenses').value) || 0),
        savedAt: new Date().toISOString()
    };
}

function calculateYieldRecord(record) {
    const gross = record.quantity * record.price;
    return { gross, profit: gross - record.expenses };
}

function updateYieldEstimate() {
    const record = readYieldRecord();
    const { gross, profit } = calculateYieldRecord(record);
    $('#yieldGross').textContent = formatRupees(gross);
    $('#yieldProfit').textContent = formatRupees(profit);
}

function renderYieldRecords() {
    const records = getYieldRecords();
    const list = $('#yieldRecordList');
    if (!records.length) {
        list.innerHTML = '<p class="yield-empty">No saved harvest records yet.</p>';
        return;
    }
    list.innerHTML = records.map((record) => {
        const { gross, profit } = calculateYieldRecord(record);
        return `<article class="yield-record-card" data-yield-id="${record.id}">
            <div><strong>${escapeHtml(record.name)}</strong><span>${escapeHtml(record.crop || 'Crop')} · ${escapeHtml(record.season)}</span></div>
            <div class="yield-record-values"><strong>${record.quantity} ${escapeHtml(record.quantityUnit)}</strong><span>Sales ${formatRupees(gross)} · Net ${formatRupees(profit)}</span></div>
            <button class="icon-button small-icon yield-delete-record" type="button" aria-label="Delete record" data-yield-id="${record.id}"><i data-lucide="trash-2"></i></button>
        </article>`;
    }).join('');
    refreshIcons();
}

function resetYieldRecord() {
    $('#yieldRecordForm').reset();
    $('#yieldQuantity').value = 0;
    $('#yieldSalePrice').value = 0;
    $('#yieldExpenses').value = 0;
    $('#yieldRecordStatus').textContent = '';
    updateYieldEstimate();
}

function countStoredArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value.length : 0;
    } catch {
        return 0;
    }
}

async function refreshServiceStatus() {
    const aiStatus = $('#adminAiStatus');
    const marketStatus = $('#adminMarketStatus');
    const accountStatus = $('#adminAccountStatus');
    if (!aiStatus || !marketStatus || !accountStatus) return;
    aiStatus.textContent = 'Checking...';
    marketStatus.textContent = 'Checking...';
    accountStatus.textContent = 'Checking...';
    try {
        const response = await fetch('/api/status', { headers: { accept: 'application/json' } });
        if (!response.ok) throw new Error(`Status check failed (${response.status})`);
        const status = await response.json();
        aiStatus.textContent = status.ai ? 'Configured' : 'Not configured';
        aiStatus.dataset.state = status.ai ? 'ready' : 'missing';
        marketStatus.textContent = status.marketApi ? 'Configured' : 'Not configured';
        marketStatus.dataset.state = status.marketApi ? 'ready' : 'missing';
        accountStatus.textContent = status.accounts ? 'Configured' : 'Not configured';
        accountStatus.dataset.state = status.accounts ? 'ready' : 'missing';
    } catch (error) {
        aiStatus.textContent = 'Unavailable';
        marketStatus.textContent = 'Unavailable';
        accountStatus.textContent = 'Unavailable';
        aiStatus.dataset.state = marketStatus.dataset.state = accountStatus.dataset.state = 'missing';
    }
}

function renderAdminDashboard() {
    $('#adminFieldCount').textContent = countStoredArray('khetsathi-fields');
    $('#adminCostCount').textContent = countStoredArray(COST_PLANS_KEY);
    $('#adminYieldCount').textContent = countStoredArray(YIELD_RECORDS_KEY);
    $('#adminCommunityCount').textContent = countStoredArray(COMMUNITY_REPORTS_KEY);
    $('#adminDiagnosisCount').textContent = countStoredArray(DIAGNOSIS_HISTORY_KEY);
    $('#adminReminderCount').textContent = countStoredArray('khetsathi-calendar-reminders');
    $('#adminPilotLeadCount')?.replaceChildren(document.createTextNode(String(getPilotLeads().length)));
    refreshServiceStatus();
}

function exportAppData() {
    const backup = { app: 'KhetSathi', exportedAt: new Date().toISOString(), data: {} };
    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (key?.startsWith('khetsathi-')) backup.data[key] = localStorage.getItem(key);
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `khetsathi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    $('#syncStatus').textContent = 'KhetSathi backup downloaded.';
}

async function importAppData(file) {
    try {
        const backup = JSON.parse(await file.text());
        if (backup.app !== 'KhetSathi' || !backup.data || typeof backup.data !== 'object') throw new Error('Invalid backup');
        Object.entries(backup.data).forEach(([key, value]) => {
            if (key.startsWith('khetsathi-') && typeof value === 'string') localStorage.setItem(key, value);
        });
        $('#syncStatus').textContent = 'Backup restored. Reloading saved views...';
        renderCostPlans();
        renderYieldRecords();
        renderCommunityReports();
        renderCalendarReminders();
        renderFieldProfiles();
        initializeDiagnosisHistory();
        setTimeout(() => location.reload(), 500);
    } catch {
        $('#syncStatus').textContent = 'This is not a valid KhetSathi backup.';
    }
}

function clearAppData() {
    if (!window.confirm('Clear all saved KhetSathi plans and records from this device?')) return;
    const keys = [];
    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (key?.startsWith('khetsathi-') && key !== 'khetsathi-language') keys.push(key);
    }
    keys.forEach((key) => localStorage.removeItem(key));
    $('#syncStatus').textContent = 'Saved KhetSathi data cleared.';
    renderCostPlans();
    renderYieldRecords();
    renderCommunityReports();
}

function resetCostPlanner() {
    $('#costPlannerForm').reset();
    $('#costArea').value = 1;
    $('#costSeed').value = 0;
    $('#costFertilizer').value = 0;
    $('#costIrrigation').value = 0;
    $('#costLabor').value = 0;
    $('#costPesticide').value = 0;
    $('#costOther').value = 0;
    $('#costPlanStatus').textContent = '';
    updateCostEstimate();
}

function setView(name) {
    const viewId = name === 'history' ? 'historyView'
        : name === 'guide' ? 'guideView'
            : name === 'disease' ? 'diseaseView'
                : name === 'emergency' ? 'emergencyView'
                    : name === 'calendar' ? 'calendarView'
                        : name === 'market' ? 'marketView'
                        : name === 'fields' ? 'fieldsView'
                        : name === 'costs' ? 'costsView'
                        : name === 'yield' ? 'yieldView'
                        : name === 'schemes' ? 'schemesView'
                        : name === 'community' ? 'communityView'
                        : name === 'sync' ? 'syncView'
                        : name === 'admin' ? 'adminView'
                        : name === 'alerts' ? 'alertsView'
                        : name === 'expert' ? 'expertView'
                        : name === 'plans' ? 'plansView'
                        : name === 'business' ? 'businessView'
                    : 'chatView';
    $$('.view').forEach((view) => view.classList.toggle('active', view.id === viewId));
    $$('.nav-item').forEach((button) => {
        const active = button.dataset.view === name;
        button.classList.toggle('active', active);
        if (active) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
    });
    $$('.mobile-bottom-nav button').forEach((button) => {
        const active = button.dataset.view === name;
        button.classList.toggle('active', active);
        if (active) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
    });
    const titleKey = name === 'history' ? 'chatHistory'
        : name === 'guide' ? 'cropGuide'
            : name === 'disease' ? 'diseaseDetection'
                : name === 'emergency' ? 'emergencyGuide'
                    : name === 'calendar' ? 'cropCalendar'
                    : name === 'market' ? 'marketPrices'
                    : name === 'fields' ? 'fieldProfiles'
                    : name === 'costs' ? 'inputCostPlanner'
                    : name === 'yield' ? 'yieldProfitTracker'
                    : name === 'schemes' ? 'governmentSchemes'
                    : name === 'community' ? 'communityReports'
                    : name === 'sync' ? 'accountAndSync'
                    : name === 'admin' ? 'adminDashboard'
                    : name === 'alerts' ? 'weatherAlerts'
                    : name === 'expert' ? 'expertConsultation'
                    : name === 'plans' ? 'plansLabel'
                    : name === 'business' ? 'businessLabel'
                    : 'newChat';
    $('#pageTitle').dataset.i18n = titleKey;
    const resolvedTitle = translations[currentLanguage][titleKey] || translations.en[titleKey] || titleKey;
    $('#pageTitle').textContent = resolvedTitle;
    document.title = name === 'chat' ? 'KhetSathi | AI Crop Advisor for Farmers' : `${resolvedTitle} | KhetSathi`;
    // The document, rather than #mainContent, owns the scroll position in this
    // layout. Reset both so view changes always land at the start of the page
    // on desktop, mobile, and browsers that expose a scrolling <main> element.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    $('#mainContent').scrollTop = 0;
    if (name === 'admin') renderAdminDashboard();
    if (name === 'business') renderBusinessView();
    closeMobileSidebar();
    refreshIcons();
}

function renderBusinessView() {
    let fields = [];
    try { fields = JSON.parse(localStorage.getItem('khetsathi-fields')) || []; } catch (error) { fields = []; }
    const costs = getCostPlans ? getCostPlans() : [];
    const sales = getSalePlanRecords ? getSalePlanRecords() : [];
    const margin = sales.reduce((sum, item) => sum + (Number(item.net) || 0), 0) - costs.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
    $('#businessFields').textContent = fields.length;
    $('#businessCosts').textContent = costs.length;
    $('#businessSales').textContent = sales.length;
    $('#businessMargin').textContent = Number.isFinite(margin) && margin ? `₹${Math.round(margin).toLocaleString('en-IN')}` : '₹—';
    $('#businessNext').textContent = fields.length ? (sales.length ? 'Sell' : 'Price') : 'Plan';
    $('#businessHeadline').textContent = fields.length ? `${fields.length} field${fields.length === 1 ? '' : 's'} ready for a better season` : 'Build your first field plan';
    $('#businessSubhead').textContent = fields.length ? 'Use your saved records to decide what to buy, when to sell, and which partner to approach.' : 'Add a field and record costs to see your margin opportunity.';
}

async function sharePilotInterest(type) {
    const key = type === 'partner' ? 'plansSharePartner' : 'plansShareFarmer';
    const message = translations[currentLanguage][key] || translations.en[key];
    const status = $('#plansShareStatus');
    status.textContent = '';
    try {
        if (navigator.share) {
            await navigator.share({ text: message });
        } else {
            await navigator.clipboard.writeText(message);
        }
        status.textContent = translations[currentLanguage].plansShareSuccess || translations.en.plansShareSuccess;
    } catch (error) {
        if (error.name === 'AbortError') return;
        status.textContent = translations[currentLanguage].plansShareError || translations.en.plansShareError;
    }
}

function getPilotLeads() {
    try {
        const parsed = JSON.parse(localStorage.getItem('khetsathi-pilot-leads') || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function savePilotLead(event) {
    event.preventDefault();
    const lead = {
        role: $('#pilotRole').value,
        district: $('#pilotDistrict').value.trim(),
        crop: $('#pilotCrop').value.trim(),
        pilotSize: Number($('#pilotSize').value),
        consentSavedLocally: $('#pilotConsent').checked,
        savedAt: new Date().toISOString()
    };
    if (!lead.role || !lead.district || !lead.crop || !lead.pilotSize || !lead.consentSavedLocally) {
        $('#pilotRegistrationStatus').textContent = 'Please complete every field and provide local consent.';
        return;
    }
    const leads = getPilotLeads();
    leads.push(lead);
    localStorage.setItem('khetsathi-pilot-leads', JSON.stringify(leads.slice(-500)));
    $('#pilotRegistrationStatus').textContent = `Pilot interest saved on this device. ${leads.length} local lead(s) recorded.`;
    $('#pilotRegistrationForm').reset();
}

function exportPilotLeads() {
    const leads = getPilotLeads();
    if (!leads.length) {
        $('#pilotRegistrationStatus').textContent = 'No pilot leads are saved yet.';
        return;
    }
    const header = ['savedAt', 'role', 'district', 'crop', 'pilotSize', 'consentSavedLocally'];
    const escapeCsv = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
    const csv = [
        header.join(','),
        ...leads.map((lead) => header.map((key) => escapeCsv(lead[key])).join(','))
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `khetsathi-pilot-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    $('#pilotRegistrationStatus').textContent = 'Pilot lead CSV downloaded.';
}

function closeMobileSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarScrim').classList.remove('visible');
}

function isCompactViewport() {
    return window.matchMedia('(max-width: 850px)').matches;
}

function closeSidebar() {
    if (isCompactViewport()) {
        closeMobileSidebar();
        return;
    }
    $('.app-shell').classList.add('sidebar-collapsed');
}

function isCoordinateLocationName(name) {
    return typeof name !== 'string'
        || !name.trim()
        || /^My location\s*[·-]\s*/i.test(name)
        || /^-?\d+(?:\.\d+)?,\s*-?\d+(?:\.\d+)?$/.test(name.trim());
}

function updateFarmLocationLabels() {
    const selectedField = getSelectedField();
    const fieldLocation = selectedField?.location?.trim() || '';
    const placeName = currentLocation && !isCoordinateLocationName(currentLocation.name)
        ? currentLocation.name.trim()
        : '';
    $('#farmLocationLabel').textContent = selectedField?.name || placeName || translations[currentLanguage].farmName;
    $('#farmPhotoLocation').textContent = fieldLocation || placeName || translations[currentLanguage].locationNotSet;
}

async function findLocationName(latitude, longitude) {
    const params = new URLSearchParams({
        latitude: latitude.toFixed(4),
        longitude: longitude.toFixed(4),
        language: currentLanguage
    });
    const response = await fetch(`/api/reverse-geocode?${params}`);
    let result;
    try {
        result = await response.json();
    } catch {
        throw new Error('The place-name service returned an invalid response.');
    }
    if (!response.ok || typeof result.name !== 'string' || !result.name.trim()) {
        throw new Error(result.error || 'No nearby village or area name was found.');
    }

    currentLocation.name = result.name.trim();
    $('#locationText').textContent = currentLocation.name;
    $('#locationButton').title = `${currentLocation.name}. Coordinates are used for this place-name lookup through OpenStreetMap.`;
    localStorage.setItem('khetsathi-location', JSON.stringify(currentLocation));
    updateFarmLocationLabels();
}

function useCurrentLocation() {
    const button = $('#locationButton');
    if (!navigator.geolocation) {
        $('#locationText').textContent = 'Location unavailable';
        button.title = 'This browser does not support location access.';
        return;
    }

    button.disabled = true;
    $('#locationText').textContent = 'Getting location...';
    button.title = 'Waiting for browser location permission.';
    navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        currentLocation = { latitude, longitude, name: '' };
        updateFarmLocationLabels();
        $('#locationText').textContent = 'Finding nearby area...';
        button.title = 'Coordinates are sent to OpenStreetMap to look up a nearby village or area name.';
        localStorage.setItem('khetsathi-location', JSON.stringify(currentLocation));
        loadWeather(latitude, longitude);
        findLocationName(latitude, longitude)
            .catch((error) => {
                console.error('Could not find a nearby place name:', error);
                $('#locationText').textContent = 'Area name unavailable';
                button.title = `${error.message} Select to try again.`;
            })
            .finally(() => {
                localStorage.setItem('khetsathi-location', JSON.stringify(currentLocation));
                button.disabled = false;
            });
        refreshIcons();
    }, (error) => {
        $('#locationText').textContent = error.code === error.PERMISSION_DENIED
            ? 'Location permission denied'
            : 'Location unavailable';
        button.title = error.code === error.PERMISSION_DENIED
            ? 'Allow location access in your browser settings, then try again.'
            : 'Could not get your location. Select to try again.';
        button.disabled = false;
    }, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
    });
}

function compressImage(dataUrl, maxDimension = 1280, quality = 0.82) {
    return new Promise((resolve) => {
        const image = new Image();
        image.onload = () => {
            const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
            const context = canvas.getContext('2d');
            if (!context) {
                resolve(dataUrl);
                return;
            }
            try {
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            } catch {
                resolve(dataUrl);
            }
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

const DIAGNOSIS_HISTORY_KEY = 'khetsathi-diagnosis-history';
const DIAGNOSIS_HISTORY_LIMIT = 5;
let diagnosisHistoryLoadFailed = false;

function readDiagnosisHistory() {
    diagnosisHistoryLoadFailed = false;
    try {
        const stored = localStorage.getItem(DIAGNOSIS_HISTORY_KEY);
        const entries = stored ? JSON.parse(stored) : [];
        if (!Array.isArray(entries)) throw new Error('Invalid diagnosis history format.');
        return entries.filter((entry) =>
            entry &&
            typeof entry.id === 'string' &&
            typeof entry.thumbnail === 'string' &&
            entry.thumbnail.startsWith('data:image/') &&
            typeof entry.savedAt === 'string'
        ).slice(-DIAGNOSIS_HISTORY_LIMIT);
    } catch {
        diagnosisHistoryLoadFailed = true;
        return [];
    }
}

function renderDiagnosisHistory(statusKey) {
    const list = $('#diagnosisHistoryList');
    if (!list) return;
    list.replaceChildren();
    const entries = readDiagnosisHistory();
    if (!entries.length) {
        const empty = document.createElement('p');
        empty.className = 'diagnosis-history-empty';
        empty.textContent = translations[currentLanguage].diagnosisHistoryEmpty;
        list.append(empty);
    } else {
        entries.slice().reverse().forEach((entry) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'diagnosis-history-card';
            card.dataset.diagnosisId = entry.id;
            card.setAttribute('aria-label', `${entry.crop || translations[currentLanguage].diagnosisCrop} · ${new Date(entry.savedAt).toLocaleDateString()}`);
            const image = document.createElement('img');
            image.src = entry.thumbnail;
            image.alt = '';
            const details = document.createElement('span');
            const crop = document.createElement('strong');
            crop.textContent = entry.crop || translations[currentLanguage].diagnosisCrop;
            const savedAt = document.createElement('small');
            savedAt.textContent = new Date(entry.savedAt).toLocaleString();
            details.append(crop, savedAt);
            card.append(image, details);
            list.append(card);
        });
    }
    const status = $('#diagnosisHistoryStatus');
    if (status) {
        status.textContent = diagnosisHistoryLoadFailed
            ? translations[currentLanguage].diagnosisHistoryStorageError
            : statusKey ? translations[currentLanguage][statusKey] : '';
    }
}

function saveDiagnosisHistory(entry) {
    const entries = readDiagnosisHistory();
    if (diagnosisHistoryLoadFailed) {
        renderDiagnosisHistory();
        return false;
    }
    try {
        const updated = [...entries.filter((item) => item.id !== entry.id), entry].slice(-DIAGNOSIS_HISTORY_LIMIT);
        localStorage.setItem(DIAGNOSIS_HISTORY_KEY, JSON.stringify(updated));
        renderDiagnosisHistory('diagnosisHistorySaved');
        return true;
    } catch {
        $('#diagnosisHistoryStatus').textContent = translations[currentLanguage].diagnosisHistoryError;
        return false;
    }
}

function loadDiagnosisHistoryEntry(id) {
    const entry = readDiagnosisHistory().find((item) => item.id === id);
    if (!entry) {
        renderDiagnosisHistory();
        return;
    }
    $('#diagnosisImage').src = entry.thumbnail;
    $('#diagnosisFilename').textContent = entry.crop || translations[currentLanguage].diagnosisCrop;
    $('#diagnosisCrop').value = entry.crop || '';
    $('#diagnosisStage').value = entry.stage || '';
    $('#diagnosisArea').value = entry.area || '';
    $('#diagnosisSymptoms').value = entry.symptoms || '';
    $('#diseaseInput').value = '';
    $('#dropZone').hidden = true;
    $('#diagnosisPreview').hidden = false;
    $('#diagnosisHistoryStatus').textContent = translations[currentLanguage].diagnosisHistoryLoaded;
}

function clearDiagnosisHistory() {
    if (!window.confirm(translations[currentLanguage].diagnosisHistoryClearConfirm)) return;
    try {
        localStorage.removeItem(DIAGNOSIS_HISTORY_KEY);
        renderDiagnosisHistory('diagnosisHistoryCleared');
    } catch {
        $('#diagnosisHistoryStatus').textContent = translations[currentLanguage].diagnosisHistoryClearError;
    }
}

function getDiagnosisDetails() {
    return {
        crop: $('#diagnosisCrop').value.trim(),
        stage: $('#diagnosisStage').value.trim(),
        area: $('#diagnosisArea').value.trim(),
        symptoms: $('#diagnosisSymptoms').value.trim()
    };
}

function diagnosisPrompt(details) {
    const labels = currentLanguage === 'hi'
        ? { crop: 'फसल', stage: 'विकास अवस्था', area: 'प्रभावित क्षेत्र', symptoms: 'लक्षण' }
        : currentLanguage === 'mr'
            ? { crop: 'पीक', stage: 'वाढीची अवस्था', area: 'बाधित क्षेत्र', symptoms: 'लक्षणे' }
            : { crop: 'Crop', stage: 'Growth stage', area: 'Approximate affected area', symptoms: 'Observed symptoms' };
    const missing = currentLanguage === 'hi' ? 'नहीं बताया' : currentLanguage === 'mr' ? 'दिलेली नाही' : 'Not provided';
    return [
        translations[currentLanguage].diagnosisPrompt,
        `${labels.crop}: ${details.crop || missing}`,
        `${labels.stage}: ${details.stage || missing}`,
        `${labels.area}: ${details.area || missing}`,
        `${labels.symptoms}: ${details.symptoms}`
    ].join('\n');
}

async function reviewDiagnosisImage() {
    const symptoms = $('#diagnosisSymptoms').value.trim();
    if (!symptoms) {
        $('#diagnosisSymptoms').focus();
        $('#diagnosisHistoryStatus').textContent = translations[currentLanguage].diagnosisMissingSymptoms;
        return;
    }
    const image = $('#diagnosisImage').src;
    const details = getDiagnosisDetails();
    let saved = false;
    try {
        const thumbnail = await compressImage(image, 800, 0.68);
        const entry = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            savedAt: new Date().toISOString(),
            thumbnail,
            ...details
        };
        saved = saveDiagnosisHistory(entry);
    } catch {
        $('#diagnosisHistoryStatus').textContent = translations[currentLanguage].diagnosisHistoryError;
    }
    if (!saved && !window.confirm(translations[currentLanguage].diagnosisHistoryContinue)) return;
    setView('chat');
    sendMessage(diagnosisPrompt(details), image);
}

function initializeDiagnosisHistory() {
    const field = getSavedFields().find((item) => item.id === getSelectedFieldId());
    if (field && field.crop && !$('#diagnosisCrop').value) $('#diagnosisCrop').value = field.crop;
    renderDiagnosisHistory();
}

function clearDiagnosisSelection() {
    $('#diagnosisPreview').hidden = true;
    $('#dropZone').hidden = false;
    $('#diseaseInput').value = '';
    $('#diagnosisStage').value = '';
    $('#diagnosisArea').value = '';
    $('#diagnosisSymptoms').value = '';
    const field = getSavedFields().find((item) => item.id === getSelectedFieldId());
    $('#diagnosisCrop').value = field ? field.crop || '' : '';
    $('#diagnosisHistoryStatus').textContent = '';
}

let activeSpeechButton = null;
let currentVoiceStatusKey = null;

function setVoiceStatus(messageKey) {
    const status = $('#voiceStatus');
    currentVoiceStatusKey = messageKey || null;
    if (status) status.textContent = messageKey ? translations[currentLanguage][messageKey] : '';
}

function resetSpeechButton(button) {
    if (!button) return;
    button.classList.remove('speaking');
    button.setAttribute('aria-label', translations[currentLanguage].speakReply);
    button.innerHTML = `<i data-lucide="volume-2"></i><span>${translations[currentLanguage].speakReply}</span>`;
    if (activeSpeechButton === button) activeSpeechButton = null;
    refreshIcons();
}

function speakReply(text, button) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
        setVoiceStatus('speechUnsupported');
        return;
    }
    if (activeSpeechButton === button && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        resetSpeechButton(button);
        return;
    }
    window.speechSynthesis.cancel();
    if (activeSpeechButton) resetSpeechButton(activeSpeechButton);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGE_LOCALES[currentLanguage] || 'en-IN';
    const languagePrefix = utterance.lang.split('-')[0].toLowerCase();
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((voice) => voice.lang.toLowerCase() === utterance.lang.toLowerCase())
        || voices.find((voice) => voice.lang.toLowerCase().startsWith(languagePrefix));
    if (matchingVoice) utterance.voice = matchingVoice;
    utterance.onend = () => resetSpeechButton(button);
    utterance.onerror = (event) => {
        resetSpeechButton(button);
        if (!['canceled', 'interrupted'].includes(event.error)) setVoiceStatus('speechError');
    };
    activeSpeechButton = button;
    button.classList.add('speaking');
    button.setAttribute('aria-label', translations[currentLanguage].stopSpeaking);
    button.innerHTML = `<i data-lucide="volume-x"></i><span>${translations[currentLanguage].stopSpeaking}</span>`;
    setVoiceStatus('');
    refreshIcons();
    window.speechSynthesis.speak(utterance);
}

function appendInlineFormatting(container, text) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    parts.forEach((part) => {
        if (/^\*\*[^*]+\*\*$/.test(part)) {
            const strong = document.createElement('strong');
            strong.textContent = part.slice(2, -2);
            container.append(strong);
        } else if (part) {
            container.append(document.createTextNode(part));
        }
    });
}

function appendFormattedReply(container, text) {
    const lines = String(text).replace(/\r/g, '').split('\n');
    let paragraph = [];
    let list = null;
    let listType = null;

    const flushParagraph = () => {
        if (!paragraph.length) return;
        const p = document.createElement('p');
        appendInlineFormatting(p, paragraph.join(' ').trim());
        container.append(p);
        paragraph = [];
    };

    const flushList = () => {
        if (list) container.append(list);
        list = null;
        listType = null;
    };

    lines.forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) {
            flushParagraph();
            flushList();
            return;
        }

        const headingMatch = trimmed.match(/^#{1,3}\s+(.+)$/);
        if (headingMatch) {
            flushParagraph();
            flushList();
            const heading = document.createElement('h3');
            appendInlineFormatting(heading, headingMatch[1]);
            container.append(heading);
            return;
        }

        const orderedMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
        const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
        if (orderedMatch || bulletMatch) {
            flushParagraph();
            const nextType = orderedMatch ? 'ol' : 'ul';
            if (listType !== nextType) {
                flushList();
                list = document.createElement(nextType);
                listType = nextType;
            }
            const item = document.createElement('li');
            appendInlineFormatting(item, orderedMatch ? orderedMatch[2] : bulletMatch[1]);
            list.append(item);
            return;
        }

        flushList();
        paragraph.push(trimmed);
    });

    flushParagraph();
    flushList();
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
    time.textContent = new Intl.DateTimeFormat(LANGUAGE_LOCALES[currentLanguage] || 'en-IN', { hour: 'numeric', minute: '2-digit' }).format(new Date());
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
    if (role === 'assistant') {
        appendFormattedReply(bubble, text);
    } else {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        bubble.append(paragraph);
    }
    if (role === 'assistant') {
        const speechButton = document.createElement('button');
        speechButton.type = 'button';
        speechButton.className = 'speak-button';
        speechButton.setAttribute('aria-label', translations[currentLanguage].speakReply);
        speechButton.innerHTML = `<i data-lucide="volume-2"></i><span>${translations[currentLanguage].speakReply}</span>`;
        speechButton.addEventListener('click', () => speakReply(text, speechButton));
        bubble.append(speechButton);
    }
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
    if (/pesticide|insecticide|fungicide|herbicide|dosage|spray|कीटनाशक|दवा|छिड़काव|किटकनाशक/.test(normalized)) {
        return 'I can help prepare a safe pesticide enquiry. Please share: crop and variety, district, growth stage, pest or disease symptoms, affected area, symptom start date, weather, and any product already used. I cannot confirm a brand, dose, mixing rate, waiting period, or exact Maharashtra combination without an official approved label or local agricultural officer.';
    }
    if (/fertilizer|fertiliser|urea|dap|npk|manure|soil test|खाद|उर्वरक|खत/.test(normalized)) {
        return 'I can help assess the information needed for a fertilizer plan. Please share: crop and variety, district, growth stage, acreage, soil type, soil-test report, previous application, irrigation source, and visible deficiency signs. For exact fertilizer brands and application quantities, confirm with a soil-testing laboratory, Maharashtra Agriculture Department, or Krishi Vigyan Kendra.';
    }
    if (/weather|rain|forecast|मौसम|बारिश|हवामान|पाऊस/.test(normalized)) return translations[currentLanguage].weatherResponse;
    if (/onion|crop|प्याज़|कांदा|पीक|फसल/.test(normalized)) return translations[currentLanguage].cropGuideResponse;
    return translations[currentLanguage].genericResponse;
}

async function getAssistantResponse(message, imageData, messages) {
    if (location.protocol === 'file:') return getDemoResponse(message, Boolean(imageData));
    const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
            messages,
            language: currentLanguage,
            imageData,
            location: currentLocation,
            fieldContext: getSelectedFieldContext(),
            weather: currentWeatherContext,
            marketData: currentMarketContext
        })
    });
    const result = await response.json();
    if (!response.ok || typeof result.reply !== 'string') throw new Error(result.error || 'Assistant request failed.');
    return result.reply;
}

async function sendMessage(text = $('#messageInput').value, imageOverride = null) {
    if (messageRequestInFlight) return;
    const message = text.trim();
    const image = imageOverride || (attachedImage ? attachedImage.url : null);
    if (!message && !image) {
        $('#messageInput').focus();
        return;
    }
    messageRequestInFlight = true;
    $('#sendButton').disabled = true;
    $('#sendButton').setAttribute('aria-busy', 'true');
    const detectedLanguage = detectMessageLanguage(message);
    if (currentLanguage === 'en' && detectedLanguage && translations[detectedLanguage]) translatePage(detectedLanguage);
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
    try {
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
    } finally {
        messageRequestInFlight = false;
        $('#sendButton').disabled = false;
        $('#sendButton').removeAttribute('aria-busy');
    }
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
$('#cropSearch')?.addEventListener('input', renderCropCatalog);
$('#cropCategories')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCropCategory = button.dataset.category;
    $$('.crop-category').forEach((item) => item.classList.toggle('active', item === button));
    renderCropCatalog();
});
$('#cropCatalog')?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-crop-name]');
    if (!card) return;
    setView('chat');
    sendMessage(`Give practical guidance for growing ${card.dataset.cropName} in India. Ask for my state, district, season, soil type, growth stage, and available irrigation before recommending field actions.`);
});
$('#emergencySearch')?.addEventListener('input', renderEmergencyGuide);
$('#emergencyCategories')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-emergency-category]');
    if (!button) return;
    activeEmergencyCategory = button.dataset.emergencyCategory;
    $$('.emergency-category').forEach((item) => item.classList.toggle('active', item === button));
    renderEmergencyGuide();
});
['#calendarState', '#calendarCrop', '#calendarSeason'].forEach((selector) => {
    $(selector)?.addEventListener('change', () => renderCropCalendar());
});
$('#calendarCrop')?.addEventListener('change', (event) => {
    const crop = event.target.value;
    const seasonSelect = $('#calendarSeason');
    const seasons = Object.keys(CROP_CALENDAR[crop] || {});
    if (seasons.length && !seasons.includes(seasonSelect.value)) seasonSelect.value = seasons[0];
    renderCropCalendar();
});
$('#saveCalendarReminder')?.addEventListener('click', saveCalendarReminder);
$('#saveCropCycle')?.addEventListener('click', saveCropCycle);
$('#askKrishiKendra')?.addEventListener('click', askKrishiKendra);
$('#calendarState')?.addEventListener('change', loadKrishiShops);
$('#askCscWhatsapp')?.addEventListener('click', askCscWhatsapp);
$('#callCsc')?.addEventListener('click', callCsc);
$('#playDailyCoach')?.addEventListener('click', (event) => speakReply(event.currentTarget.dataset.speech, event.currentTarget));
$('#calendarReminderList')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-reminder-index]');
    if (!button) return;
    const reminders = getSavedCalendarReminders();
    reminders.splice(Number(button.dataset.reminderIndex), 1);
    localStorage.setItem('khetsathi-calendar-reminders', JSON.stringify(reminders));
    renderCalendarReminders();
});
['#marketState', '#marketDistrict', '#marketCommodity'].forEach((selector) => {
    $(selector)?.addEventListener('change', () => {
        currentMarketContext = null;
        renderMarketPrices();
    });
});
$('#refreshMarketPrices')?.addEventListener('click', refreshMarketPrices);
$('#marketState')?.addEventListener('change', updateMarketDistricts);
updateMarketDistricts();
$('#saleQuantity')?.addEventListener('input', renderSaleComparison);
$('#saleOtherCosts')?.addEventListener('input', renderSaleComparison);
$('#saleComparisonRows')?.addEventListener('input', renderSaleComparison);
$('#saveSalePlan')?.addEventListener('click', saveSaleComparison);
$('#savedSalePlans')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sale-plan-index]');
    if (!button) return;
    const plans = getSalePlanRecords();
    plans.splice(Number(button.dataset.salePlanIndex), 1);
    localStorage.setItem(SALE_PLANS_KEY, JSON.stringify(plans));
    renderSavedSalePlans();
});
$('#addFieldButton')?.addEventListener('click', resetFieldForm);
$('#setupFieldButton')?.addEventListener('click', () => {
    setView('fields');
    resetFieldForm();
    $('#fieldName')?.focus();
});
$('#resetFieldForm')?.addEventListener('click', resetFieldForm);
$('#fieldProfileForm')?.addEventListener('submit', saveFieldProfile);
$('#deleteFieldButton')?.addEventListener('click', deleteFieldProfile);
$('#fieldProfileCards')?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-field-id]');
    if (!card) return;
    localStorage.setItem('khetsathi-selected-field', card.dataset.fieldId);
    openFieldProfile(card.dataset.fieldId);
    renderFieldProfiles();
});
$('#activeFieldSelect')?.addEventListener('change', (event) => {
    if (event.target.value) localStorage.setItem('khetsathi-selected-field', event.target.value);
    else localStorage.removeItem('khetsathi-selected-field');
    renderFieldProfiles();
    initializeExpertConsultation();
});
$$('[data-alert-type]').forEach((input) => input.addEventListener('change', saveAlertPreferences));
$('#refreshWeatherAlerts')?.addEventListener('click', refreshWeatherAlerts);
$('#expertCaseForm')?.addEventListener('submit', prepareExpertSummary);
$('#copyExpertSummary')?.addEventListener('click', copyExpertSummary);
$('#saveExpertSummary')?.addEventListener('click', saveExpertSummary);
$('#refreshServiceStatus')?.addEventListener('click', refreshServiceStatus);
$$('[data-share-pilot]').forEach((button) => button.addEventListener('click', () => sharePilotInterest(button.dataset.sharePilot)));
$('#pilotRegistrationForm')?.addEventListener('submit', savePilotLead);
$('#exportPilotLeads')?.addEventListener('click', exportPilotLeads);
$('#locationButton').addEventListener('click', useCurrentLocation);
$$('[data-view]').forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.view === 'chat' && button.classList.contains('nav-item')) resetChat();
    else setView(button.dataset.view);
}));
$$('[data-business-action]').forEach((button) => button.addEventListener('click', () => {
    const messages = { inputs: 'Input brief ready: use the Input-Cost Planner to turn this field into a supplier-ready demand list.', buyers: 'Harvest listing ready: use Market Prices and the selling planner to prepare quantity, timing, grade, and net-price details.', finance: 'Partner brief ready: export your field, cost, and yield records before approaching a lender, insurer, or FPO.' };
    $('#businessStatus').textContent = messages[button.dataset.businessAction] || 'Brief ready.';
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
$('#clearDiagnosis').addEventListener('click', clearDiagnosisSelection);
$('#reviewImage').addEventListener('click', reviewDiagnosisImage);
$('#clearDiagnosisHistory').addEventListener('click', clearDiagnosisHistory);
$('#diagnosisHistoryList').addEventListener('click', (event) => {
    const card = event.target.closest('[data-diagnosis-id]');
    if (card) loadDiagnosisHistoryEntry(card.dataset.diagnosisId);
});
$('#costPlannerForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const plan = readCostPlan();
    if (!plan.name) {
        $('#costPlanStatus').textContent = translations[currentLanguage].costPlanNameRequired;
        $('#costPlanName').focus();
        return;
    }
    const plans = getCostPlans();
    plans.unshift(plan);
    saveCostPlans(plans);
    renderCostPlans();
    $('#costPlanStatus').textContent = translations[currentLanguage].costPlanSaved;
});
['costPlanName', 'costCrop', 'costArea', 'costAreaUnit', 'costSeed', 'costFertilizer', 'costIrrigation', 'costLabor', 'costPesticide', 'costOther'].forEach((id) => {
    $('#' + id).addEventListener('input', updateCostEstimate);
    $('#' + id).addEventListener('change', updateCostEstimate);
});
$('#resetCostPlan').addEventListener('click', resetCostPlanner);
$('#costPlanList').addEventListener('click', (event) => {
    const loadButton = event.target.closest('.cost-load-plan');
    if (loadButton) loadCostPlan(loadButton.dataset.costId);
    const deleteButton = event.target.closest('.cost-delete-plan');
    if (deleteButton) {
        const plans = getCostPlans().filter((plan) => plan.id !== deleteButton.dataset.costId);
        saveCostPlans(plans);
        renderCostPlans();
        $('#costPlanStatus').textContent = translations[currentLanguage].costPlanRemoved;
    }
});
$('#clearCostPlans').addEventListener('click', () => {
    if (!window.confirm(translations[currentLanguage].costPlansClearConfirm)) return;
    saveCostPlans([]);
    renderCostPlans();
    $('#costPlanStatus').textContent = translations[currentLanguage].costPlansCleared;
});
$('#yieldRecordForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const record = readYieldRecord();
    if (!record.name) {
        $('#yieldRecordStatus').textContent = translations[currentLanguage].yieldNameRequired;
        $('#yieldFieldName').focus();
        return;
    }
    const records = getYieldRecords();
    records.unshift(record);
    saveYieldRecords(records);
    renderYieldRecords();
    $('#yieldRecordStatus').textContent = translations[currentLanguage].yieldRecordSaved;
});
['yieldFieldName', 'yieldCrop', 'yieldSeason', 'yieldQuantity', 'yieldQuantityUnit', 'yieldSalePrice', 'yieldPriceUnit', 'yieldExpenses'].forEach((id) => {
    $('#' + id).addEventListener('input', updateYieldEstimate);
    $('#' + id).addEventListener('change', updateYieldEstimate);
});
$('#resetYieldRecord').addEventListener('click', resetYieldRecord);
$('#yieldRecordList').addEventListener('click', (event) => {
    const deleteButton = event.target.closest('.yield-delete-record');
    if (!deleteButton) return;
    saveYieldRecords(getYieldRecords().filter((record) => record.id !== deleteButton.dataset.yieldId));
    renderYieldRecords();
    $('#yieldRecordStatus').textContent = translations[currentLanguage].yieldRecordRemoved;
});
$('#clearYieldRecords').addEventListener('click', () => {
    if (!window.confirm(translations[currentLanguage].yieldClearConfirm)) return;
    saveYieldRecords([]);
    renderYieldRecords();
    $('#yieldRecordStatus').textContent = translations[currentLanguage].yieldRecordsCleared;
});
$('#schemeSearch').addEventListener('input', renderSchemes);
$('#schemeCategory').addEventListener('change', renderSchemes);
$('#communityReportForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const observation = $('#communityObservation').value.trim();
    if (!observation) {
        $('#communityStatus').textContent = translations[currentLanguage].communityObservationRequired;
        $('#communityObservation').focus();
        return;
    }
    const report = {
        id: String(Date.now()),
        type: $('#communityType').value,
        crop: $('#communityCrop').value.trim(),
        place: $('#communityPlace').value.trim(),
        observation,
        savedAt: new Date().toISOString()
    };
    const reports = getCommunityReports();
    reports.unshift(report);
    saveCommunityReports(reports);
    $('#communityReportForm').reset();
    renderCommunityReports();
    $('#communityStatus').textContent = translations[currentLanguage].communityReportSaved;
});
$('#communityReportList').addEventListener('click', (event) => {
    const deleteButton = event.target.closest('.community-delete-report');
    if (!deleteButton) return;
    saveCommunityReports(getCommunityReports().filter((report) => report.id !== deleteButton.dataset.communityId));
    renderCommunityReports();
    $('#communityStatus').textContent = translations[currentLanguage].communityReportRemoved;
});
$('#clearCommunityReports').addEventListener('click', () => {
    if (!window.confirm(translations[currentLanguage].communityClearConfirm)) return;
    saveCommunityReports([]);
    renderCommunityReports();
    $('#communityStatus').textContent = translations[currentLanguage].communityReportsCleared;
});
$('#exportAppData').addEventListener('click', exportAppData);
$('#importAppDataButton').addEventListener('click', () => $('#importAppDataInput').click());
$('#importAppDataInput').addEventListener('change', (event) => {
    if (event.target.files[0]) importAppData(event.target.files[0]);
});
$('#clearAppData').addEventListener('click', clearAppData);
$('.photo-expand')?.addEventListener('click', () => {
    const image = $('.farm-photo img');
    if (!image?.src) return;
    const popup = window.open(image.src, '_blank', 'noopener,noreferrer');
    if (popup) popup.opener = null;
});
$('#startOnionChat').addEventListener('click', () => {
    const field = getSelectedField();
    if (!field) {
        setView('fields');
        resetFieldForm();
        return;
    }
    setView('chat');
    sendMessage(`Give practical guidance for my ${field.crop} field. Use my selected field details and ask for any missing observations before suggesting next steps.`);
});
$('#menuToggle').addEventListener('click', () => {
    $('.app-shell').classList.remove('sidebar-collapsed');
    if (isCompactViewport()) {
        $('#sidebar').classList.add('open');
        $('#sidebarScrim').classList.add('visible');
    }
});
$('#closeSidebar').addEventListener('click', closeSidebar);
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
    recognition.continuous = false;
    let hasFinalTranscript = false;
    let voiceFailureKey = null;
    recognition.onstart = () => {
        voiceFailureKey = null;
        $('#voiceButton').classList.add('listening');
        $('#voiceButton').setAttribute('aria-pressed', 'true');
        $('#voiceButton').setAttribute('aria-label', translations[currentLanguage].listening);
        $('span', $('#voiceButton')).textContent = translations[currentLanguage].listening;
        setVoiceStatus('voiceReady');
    };
    recognition.onresult = (event) => {
        const results = [...event.results];
        $('#messageInput').value = results.map((result) => result[0].transcript).join('').trim();
        hasFinalTranscript = results.some((result) => result.isFinal);
    };
    recognition.onend = () => {
        $('#voiceButton').classList.remove('listening');
        $('#voiceButton').setAttribute('aria-pressed', 'false');
        $('#voiceButton').setAttribute('aria-label', translations[currentLanguage].voice);
        $('span', $('#voiceButton')).textContent = translations[currentLanguage].voice;
        if (hasFinalTranscript && $('#messageInput').value.trim()) {
            setVoiceStatus('');
            sendMessage();
        } else if (!voiceFailureKey && $('#messageInput').value.trim()) {
            setVoiceStatus('voiceNoSpeech');
        } else if (!voiceFailureKey) {
            setVoiceStatus('');
        }
        hasFinalTranscript = false;
    };
    recognition.onerror = (event) => {
        $('#voiceButton').classList.remove('listening');
        $('#voiceButton').setAttribute('aria-pressed', 'false');
        $('#voiceButton').setAttribute('aria-label', translations[currentLanguage].voice);
        $('span', $('#voiceButton')).textContent = translations[currentLanguage].voice;
        const errorKey = event.error === 'not-allowed' || event.error === 'service-not-allowed'
            ? 'voiceDenied'
            : event.error === 'network'
                ? 'voiceNetwork'
                : event.error === 'no-speech'
                    ? 'voiceNoSpeech'
                    : 'voiceError';
        voiceFailureKey = errorKey;
        setVoiceStatus(errorKey);
    };
    $('#voiceButton').addEventListener('click', () => {
        if ($('#voiceButton').classList.contains('listening')) recognition.stop();
        else {
            recognition.lang = LANGUAGE_LOCALES[currentLanguage] || 'en-IN';
            hasFinalTranscript = false;
            try {
                recognition.start();
            } catch {
                setVoiceStatus('voiceError');
            }
        }
    });
} else {
    $('#voiceButton').addEventListener('click', () => setVoiceStatus('voiceUnsupported'));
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
    if (event.key === 'Escape' && isCompactViewport()) closeMobileSidebar();
});

translatePage(currentLanguage);
initializeCropGuide();
initializeEmergencyGuide();
renderCropCalendar();
loadKrishiShops();
loadCscOperators();
renderDailyCoach();
setInterval(runDailyCoachNotification, 30000);
renderCalendarReminders();
renderMarketPrices();
renderSavedSalePlans();
renderFieldProfiles();
openFieldProfile(getSelectedFieldId());
initializeExpertConsultation();
initializeDiagnosisHistory();
initializeAlertPreferences();
renderWeatherAlerts();
renderCostPlans();
updateCostEstimate();
renderYieldRecords();
updateYieldEstimate();
renderSchemes();
renderCommunityReports();
updateOfflineStatus();
window.addEventListener('online', updateOfflineStatus);
window.addEventListener('offline', updateOfflineStatus);
try {
    const savedLocation = JSON.parse(localStorage.getItem('khetsathi-location'));
    if (savedLocation && Number.isFinite(savedLocation.latitude) && Number.isFinite(savedLocation.longitude)) {
        const hasPlaceName = !isCoordinateLocationName(savedLocation.name);
        currentLocation = { ...savedLocation, name: hasPlaceName ? savedLocation.name.trim() : '' };
        updateFarmLocationLabels();
        $('#locationText').textContent = hasPlaceName ? currentLocation.name : 'Tap to show nearby area';
        $('#locationButton').title = hasPlaceName
            ? `${currentLocation.name}. Select to refresh location.`
            : 'Select to find a nearby village or area. Coordinates are sent to OpenStreetMap for the place-name lookup.';
        loadWeather(savedLocation.latitude, savedLocation.longitude);
        findLocationName(savedLocation.latitude, savedLocation.longitude).catch((error) => {
            console.warn('Could not refresh the saved place name:', error);
        });
    } else {
        updateFarmLocationLabels();
        loadWeather(19.9975, 73.7898);
    }
} catch {
    localStorage.removeItem('khetsathi-location');
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js').catch((error) => {
            console.warn('Offline service worker could not be registered:', error);
        });
    });
}

// Keep the branded splash visible briefly while the app prepares its first view.
window.setTimeout(() => {
    const splash = document.getElementById('splashScreen');
    const appShell = document.getElementById('appShell');
    if (appShell) appShell.removeAttribute('aria-hidden');
    if (splash) {
        splash.addEventListener('animationend', () => splash.remove(), { once: true });
    }
}, 2000);
