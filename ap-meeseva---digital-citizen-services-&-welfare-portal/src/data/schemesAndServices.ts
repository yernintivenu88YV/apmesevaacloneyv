import { ServiceOrScheme } from '../types';

export const SCHEMES_AND_SERVICES: ServiceOrScheme[] = [
  // 1. YSR Rythu Bharosa (Farmer Welfare)
  {
    id: 'rythu_bharosa',
    name: {
      te: 'వైఎస్సార్ రైతు భరోసా (రైతు సంక్షేమ పథకం)',
      en: 'YSR Rythu Bharosa (Farmer Welfare Scheme)',
      hi: 'वाईएसआर रैतु भरोसा (किसान कल्याण योजना)',
    },
    category: 'agriculture',
    department: 'agriculture',
    targetAudience: ['farmer', 'rural'],
    isScheme: true,
    badge: {
      te: 'రైతు సంక్షేమం',
      en: 'Farmer Welfare',
      hi: 'किसान कल्याण',
    },
    benefitAmount: {
      te: 'సంవత్సరానికి ₹13,500 పెట్టుబడి సాయం',
      en: '₹13,500 / year financial assistance',
      hi: '₹13,500 / वर्ष वित्तीय सहायता',
    },
    fee: 0,
    processingTime: {
      te: '7 రోజులలో పరిశీలన',
      en: 'Verification within 7 days',
      hi: '7 दिनों में सत्यापन',
    },
    shortSummary: {
      te: 'రైతులకు మరియు కౌలు రైతులకు పంట పెట్టుబడి కోసం ప్రభుత్వం ప్రతి సంవత్సరం ₹13,500 నేరుగా బ్యాంకు ఖాతాలో జమ చేస్తుంది.',
      en: 'Government provides ₹13,500 per year directly to bank accounts of farmers and tenant farmers for crop input costs.',
      hi: 'किसानों और काश्तकारों को फसल निवेश के लिए सरकार हर साल ₹13,500 सीधे बैंक खाते में प्रदान करती है।',
    },
    simpleExplanation: {
      te: 'మీకు వ్యవసాయ భూమి ఉంటే లేదా మీరు కౌలు రైతు అయితే, ప్రభుత్వం మీకు ప్రతి ఏటా ₹13,500 నగదు సహాయం అందిస్తుంది. ఇది 3 విడతలలో మీ బ్యాంక్ ఖాతాకు నేరుగా వస్తుంది.',
      en: 'If you have farm land or are a tenant farmer, the government gives you ₹13,500 cash every year in 3 installments directly to your bank account.',
      hi: 'यदि आपके पास कृषि भूमि है या आप काश्तकार हैं, तो सरकार आपको हर साल ₹13,500 तीन किश्तों में सीधे आपके बैंक खाते में देती है।',
    },
    officialDescription: {
      te: 'ఆంధ్రప్రదేశ్ ప్రభుత్వం వ్యవసాయ రంగ అభివృద్ధి కోసం అర్హులైన ప్రతి రైతు కుటుంబానికి పెట్టుబడి సహాయంగా సంవత్సరానికి ₹13,500 (పీఎం కిసాన్ కలిపి) అందిస్తుంది.',
      en: 'The Government of AP provides ₹13,500 per farmer family per year (inclusive of PM-KISAN) to support input costs and agricultural sustainability.',
      hi: 'आंध्र प्रदेश सरकार पात्र किसान परिवारों को कृषि लागत सहायता के रूप में प्रति वर्ष ₹13,500 प्रदान करती है।',
    },
    whoIsItFor: {
      te: 'స్వంత వ్యవసాయ భూమి ఉన్న రైతులు, కౌలు రైతులు (ఎస్సీ, ఎస్టీ, బీసీ, మైనారిటీ మరియు రోఫా భూముల రైతులు).',
      en: 'Landowning farmer families and eligible tenant farmers (SC, ST, BC, Minority & ROFR cultivators).',
      hi: 'जमीन के मालिक किसान और पात्र काश्तकार किसान (एससी, एसटी, बीसी, अल्पसंख्यक)।',
    },
    whatBenefitWillIGet: {
      te: 'ఏటా ₹13,500 ఆర్థిక సాయం (మే నెలలో ₹7,500, అక్టోబర్‌లో ₹4,000, జనవరిలో ₹2,000).',
      en: 'Annual ₹13,500 assistance disbursed across 3 installments (May: ₹7,500, Oct: ₹4,000, Jan: ₹2,000).',
      hi: 'सालाना ₹13,500 की सहायता तीन किस्तों में (मई में ₹7,500, अक्टूबर में ₹4,000, जनवरी में ₹2,000)।',
    },
    eligibilityCriteria: [
      {
        te: 'ఆంధ్రప్రదేశ్‌లో వ్యవసాయ భూమి కలిగి ఉండాలి లేదా రిజిస్టర్డ్ కౌలు రైతు ఒప్పందం ఉండాలి.',
        en: 'Must own agricultural land in AP or hold a valid CCRC tenant farmer card.',
        hi: 'आंध्र प्रदेश में कृषि भूमि होनी चाहिए या वैध काश्तकार कार्ड होना चाहिए।',
      },
      {
        te: 'ఆదాయపు పన్ను (Income Tax) చెల్లించేవారు మరియు రాజ్యాంగ పదవులు ఉన్నవారు మినహాయింపు.',
        en: 'Income tax payees and constitutional post holders are excluded.',
        hi: 'आयकरदाता और संवैधानिक पदधारक अपात्र हैं।',
      },
    ],
    documentsRequired: [
      {
        te: 'పట్టాదారు పాస్ పుస్తకం / 1B అడంగల్ భూమి రికార్డు',
        en: 'Pattadar Passbook / 1B Adangal Land Record',
        hi: 'पट्टा पासबुक / 1बी भूमि रिकॉर्ड',
      },
      {
        te: 'ఆధార్ కార్డు మరియు బ్యాంక్ పాస్ బుక్ (ఆధార్ లింక్ చేయబడినది)',
        en: 'Aadhaar Card and Aadhaar-linked Bank Account details',
        hi: 'आधार कार्ड और आधार से जुड़ा बैंक खाता',
      },
      {
        te: 'కౌలు రైతు అయితే CCRC కార్డ్',
        en: 'CCRC Card (for Tenant Farmers)',
        hi: 'काश्तकार कार्ड (काश्तकारों के लिए)',
      },
    ],
    whereCanIApply: {
      te: 'రైతు భరోసా కేంద్రం (RBK), మీ సేవ కేంద్రం లేదా ఆన్‌లైన్ పోర్టల్ ద్వారా దరఖాస్తు చేసుకోవచ్చు.',
      en: 'Apply at your local Rythu Bharosa Kendra (RBK), MeeSeva Center, or online.',
      hi: 'ग्राम रैतु भरोसा केंद्र (RBK), मीसेवा केंद्र या ऑनलाइन आवेदन करें।',
    },
    applicationSteps: [
      {
        te: '1. మీ భూమి పట్టాదారు పాస్ పుస్తకం మరియు ఆధార్ వివరాలు నమోదు చేయండి.',
        en: '1. Provide land pattadar passbook and Aadhaar details.',
        hi: '1. अपनी जमीन की पट्टा पासबुक और आधार संख्या दर्ज करें।',
      },
      {
        te: '2. గ్రామ వ్యవసాయ సహాయకుడు (VAA) చే క్షేత్రస్థాయి పరిశీలన.',
        en: '2. Field verification by Village Agriculture Assistant (VAA).',
        hi: '2. ग्राम कृषि सहायक द्वारा सत्यापन।',
      },
      {
        te: '3. ఆమోదం పొందిన తర్వాత నేరుగా బ్యాంక్ ఖాతాలో డబ్బు జమ అవుతుంది.',
        en: '3. Upon approval, funds are credited directly via DBT to your bank account.',
        hi: '3. मंजूरी के बाद डीबीटी द्वारा सीधे बैंक खाते में राशि आएगी।',
      },
    ],
    voiceNarration: {
      te: 'వైఎస్సార్ రైతు భరోసా పథకం ద్వారా రైతులకు ప్రభుత్వం ప్రతి సంవత్సరం పదమూడు వేల ఐదు వందల రూపాయల పెట్టుబడి సహాయం అందిస్తుంది. పట్టాదారు పాస్ పుస్తకం మరియు ఆధార్ కార్డు ఉంటే సరిపోతుంది.',
      en: 'Under YSR Rythu Bharosa, eligible farmers receive thirteen thousand five hundred rupees per year as crop assistance directly into their bank account.',
      hi: 'वाईएसआर रैतु भरोसा योजना के तहत पात्र किसानों को हर साल 13,500 रुपये की सीधी वित्तीय सहायता बैंक खाते में मिलती है।',
    },
  },

  // 2. YSR Pension Kanuka (Old Age, Widow, Disability)
  {
    id: 'pension_kanuka',
    name: {
      te: 'వైఎస్సార్ పింఛను కానుక (వృద్ధాప్య, వితంతు, దివ్యాంగుల పింఛను)',
      en: 'YSR Pension Kanuka (Social Security Pension)',
      hi: 'वाईएसआर पेंशन कानुका (सामाजिक सुरक्षा पेंशन)',
    },
    category: 'senior_citizen',
    department: 'social_welfare',
    targetAudience: ['senior', 'woman', 'disability'],
    isScheme: true,
    badge: {
      te: 'సామాజిక భద్రత',
      en: 'Social Security',
      hi: 'सामाजिक सुरक्षा',
    },
    benefitAmount: {
      te: 'నెలకు ₹3,000 నుండి ₹6,000 వరకు నేరుగా ఇంటి వద్దే',
      en: '₹3,000 to ₹6,000 / month delivered at doorstep',
      hi: '₹3,000 से ₹6,000 / माह सीधे घर पर',
    },
    fee: 0,
    processingTime: {
      te: '21 రోజులలో మంజూరు',
      en: 'Sanctioned within 21 days',
      hi: '21 दिनों में स्वीकृति',
    },
    shortSummary: {
      te: 'వృద్ధులు, వితంతువులు, దివ్యాంగులు మరియు ఒంటరి మహిళలకు ప్రభుత్వం ప్రతి నెలా 1వ తేదీన ఇంటి వద్దే పెన్షన్ అందిస్తుంది.',
      en: 'Government delivers monthly pensions directly at doorsteps for senior citizens, widows, disabled persons, and single women.',
      hi: 'वरिष्ठ नागरिकों, विधवाओं, दिव्यांगजनों और असहाय महिलाओं को सरकार हर महीने घर पर पेंशन पहुंचाती है।',
    },
    simpleExplanation: {
      te: 'మీ వయస్సు 60 ఏళ్లు దాటితే లేదా మీరు వితంతువు / దివ్యాంగులైతే, ప్రతి నెలా ₹3,000 (దివ్యాంగులకు ₹6,000) మీ ఇంటి వద్దే అందుతుంది. ఎలాంటి ఆఫీసుల చుట్టూ తిరగాల్సిన పనిలేదు.',
      en: 'If you are aged 60+ or are a widow / person with disability, you receive ₹3,000 per month (₹6,000 for disability) delivered right to your home.',
      hi: 'यदि आपकी आयु 60 वर्ष या अधिक है, या आप विधवा/दिव्यांग हैं, तो ₹3,000 (दिव्यांगों को ₹6,000) हर महीने सीधे आपके घर पर दिए जाते हैं।',
    },
    officialDescription: {
      te: 'సమాజంలోని బలహీన వర్గాలు, వృద్ధులు, దివ్యాంగులు గౌరవప్రదమైన జీవనం సాగించేందుకు ఆంధ్రప్రదేశ్ ప్రభుత్వం సామాజిక భద్రతా పింఛను అందజేస్తుంది.',
      en: 'Social security pensions delivered through Village/Ward Secretariats to ensure dignified livelihoods for vulnerable sections.',
      hi: 'कमजोर वर्गों, बुजुर्गों और दिव्यांगों के सम्मानजनक जीवन के लिए सामाजिक सुरक्षा पेंशन योजना।',
    },
    whoIsItFor: {
      te: '60 ఏళ్లు పైబడిన వృద్ధులు, 18 ఏళ్లు పైబడిన వితంతువులు, 40%+ వైకల్యం ఉన్న దివ్యాంగులు, చేనేత, కల్లుగీత కార్మికులు.',
      en: 'Seniors aged 60+, widows aged 18+, persons with 40%+ disability, weavers, and toddy tappers.',
      hi: '60+ आयु के बुजुर्ग, 18+ विधवाएं, 40%+ दिव्यांग, बुनकर और ताड़ी मजदूर।',
    },
    whatBenefitWillIGet: {
      te: 'వృద్ధులు, వితంతువులకు నెలకు ₹3,000; దివ్యాంగులకు నెలకు ₹6,000 నేరుగా అందుతుంది.',
      en: '₹3,000 per month for seniors/widows; ₹6,000 per month for persons with disability.',
      hi: 'बुजुर्गों और विधवाओं को ₹3,000/माह; दिव्यांगजनों को ₹6,000/माह।',
    },
    eligibilityCriteria: [
      {
        te: 'కుటుంబ వార్షిక ఆదాయం గ్రామీణ ప్రాంతాల్లో ₹1,20,000, పట్టణాల్లో ₹1,44,000 లోపు ఉండాలి.',
        en: 'Family annual income under ₹1,20,000 in rural areas and ₹1,44,000 in urban areas.',
        hi: 'ग्रामीण में आय ₹1.2 लाख और शहरी में ₹1.44 लाख से कम होनी चाहिए।',
      },
      {
        te: 'కుటుంబానికి 3 ఎకరాల మాగాణి లేదా 10 ఎకరాల మెట్ట భూమి మించరాదు.',
        en: 'Total landholding less than 3 acres wetland or 10 acres dry land.',
        hi: '3 एकड़ सिंचित या 10 एकड़ असिंचित भूमि से कम होनी चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'ఆధార్ కార్డు (వయస్సు నిర్ధారణ)',
        en: 'Aadhaar Card (Proof of Age)',
        hi: 'आधार कार्ड (आयु प्रमाण)',
      },
      {
        te: 'బియ్యం కార్డు / తెల్ల రేషన్ కార్డు',
        en: 'Rice Card / White Ration Card',
        hi: 'चावल कार्ड / सफेद राशन कार्ड',
      },
      {
        te: 'దివ్యాంగులైతే SADAREM సర్టిఫికెట్; వితంతువులైతే భర్త మరణ ధ్రువీకరణ పత్రం',
        en: 'SADAREM Certificate (for Disability) / Death Certificate of Husband (for Widow)',
        hi: 'सदारम दिव्यांग प्रमाण पत्र / पति का मृत्यु प्रमाण पत्र (विधवा पेंशन हेतु)',
      },
    ],
    whereCanIApply: {
      te: 'గ్రామ/వార్డు సచివాలయం లేదా మీ సేవ కేంద్రం ద్వారా దరఖాస్తు చేయవచ్చు.',
      en: 'Apply at your local Village/Ward Secretariat or MeeSeva Center.',
      hi: 'ग्राम/वार्ड सचिवालय या मीसेवा केंद्र में आवेदन करें।',
    },
    applicationSteps: [
      {
        te: '1. గ్రామ వాలంటీర్ లేదా సచివాలయంలో దరఖాస్తు సమర్పించండి.',
        en: '1. Submit application at Secretariat or MeeSeva.',
        hi: '1. सचिवालय या मीसेवा में आवेदन दें।',
      },
      {
        te: '2. సంక్షేమ సహాయకుడి (Welfare Assistant) ద్వారా పరిశీలన.',
        en: '2. Field verification by Welfare Assistant.',
        hi: '2. कल्याण सहायक द्वारा सत्यापन।',
      },
      {
        te: '3. ఎంపీడీవో ఆమోదం పొందిన వెంటనే పింఛను కార్డు మంజూరు.',
        en: '3. MPDO/Municipal Commissioner sanction and pension card issuance.',
        hi: '3. स्वीकृति के बाद पेंशन कार्ड जारी किया जाएगा।',
      },
    ],
    voiceNarration: {
      te: 'వైఎస్సార్ పింఛను కానుక ద్వారా వృద్ధులు మరియు వితంతువులకు నెలకు మూడు వేల రూపాయలు, దివ్యాంగులకు ఆరు వేల రూపాయల పింఛను మీ ఇంటి వద్దే అందుతుంది.',
      en: 'Under YSR Pension Kanuka, senior citizens and widows receive three thousand rupees, and disabled persons receive six thousand rupees every month at their doorstep.',
      hi: 'वाईएसआर पेंशन कानुका के तहत बुजुर्गों और विधवाओं को तीन हजार रुपये और दिव्यांगजनों को छह हजार रुपये प्रति माह घर पर दिए जाते हैं।',
    },
  },

  // 3. YSR Arogyasri Health Card (Free Medical Treatment)
  {
    id: 'arogyasri',
    name: {
      te: 'వైఎస్సార్ ఆరోగ్యశ్రీ హెల్త్ కార్డు (ఉచిత వైద్యం)',
      en: 'YSR Aarogyasri Health Scheme (Free Medical Treatment)',
      hi: 'वाईएसआर आरोग्यश्री स्वास्थ्य योजना (मुफ्त इलाज)',
    },
    category: 'health',
    department: 'health_family_welfare',
    targetAudience: ['family', 'senior', 'farmer', 'worker', 'rural'],
    isScheme: true,
    badge: {
      te: 'ఉచిత వైద్యం',
      en: 'Free Healthcare',
      hi: 'मुफ्त स्वास्थ्य',
    },
    benefitAmount: {
      te: '₹25 లక్షల వరకు కార్పొరేట్ ఆసుపత్రులలో ఉచిత చికిత్స',
      en: 'Free treatment up to ₹25 Lakhs in network hospitals',
      hi: '₹25 लाख तक का मुफ्त इलाज',
    },
    fee: 0,
    processingTime: {
      te: 'వెంటనే డిజిటల్ కార్డు జారీ',
      en: 'Instant Digital Health Card',
      hi: 'तत्काल डिजिटल स्वास्थ्य कार्ड',
    },
    shortSummary: {
      te: 'పేద మరియు మధ్యతరగతి కుటుంబాలకు 3,257 కంటే ఎక్కువ శస్త్రచికిత్సలు మరియు చికిత్సలకు ₹25 లక్షల వరకు పూర్తి ఉచిత వైద్యం.',
      en: 'Comprehensive cashless healthcare coverage up to ₹25 Lakhs covering over 3,257 medical & surgical procedures.',
      hi: 'गरीब व मध्यमवर्गीय परिवारों के लिए ₹25 लाख तक 3,257 से अधिक बीमारियों का मुफ्त कैशलेस इलाज।',
    },
    simpleExplanation: {
      te: 'మీకు ఏదైనా పెద్ద జబ్బు లేదా ఆపరేషన్ అవసరమైతే, పెద్ద ప్రైవేట్ ఆసుపత్రులలో కూడా ఒక్క రూపాయి ఖర్చు లేకుండా ప్రభుత్వం మీ కోసం ₹25 లక్షల వరకు ఉచితంగా వైద్యం చేయిస్తుంది.',
      en: 'If you need surgery or hospital care, government covers your hospital bills up to ₹25 Lakhs completely free even in top private hospitals.',
      hi: 'यदि किसी बड़ी बीमारी या ऑपरेशन की जरूरत है, तो बड़े निजी अस्पतालों में भी ₹25 लाख तक का इलाज पूरी तरह मुफ्त होता है।',
    },
    officialDescription: {
      te: 'వైఎస్సార్ ఆరోగ్యశ్రీ ట్రస్ట్ ద్వారా రాష్ట్రంలోని అన్ని అర్హత కలిగిన కుటుంబాలకు నగదు రహిత నాణ్యమైన వైద్య సేవలను నెట్‌వర్క్ ఆసుపత్రుల ద్వారా ప్రభుత్వం అందిస్తుంది.',
      en: 'Flagship healthcare scheme providing cashless secondary and tertiary hospitalization treatment through empanelled government and private hospitals.',
      hi: 'पात्र परिवारों के लिए अनुबंधित अस्पतालों में कैशलेस स्वास्थ्य सेवाएं प्रदान करने वाली प्रमुख योजना।',
    },
    whoIsItFor: {
      te: 'ఆంధ్రప్రదేశ్‌లోని తెల్ల రేషన్ కార్డు / బియ్యం కార్డు ఉన్న ప్రతి పేద మరియు మధ్యతరగతి కుటుంబం.',
      en: 'All families residing in AP holding a Rice Card or with annual income below ₹5 Lakhs.',
      hi: 'आंध्र प्रदेश के सभी चावल कार्ड धारक और ₹5 लाख से कम वार्षिक आय वाले परिवार।',
    },
    whatBenefitWillIGet: {
      te: '3,257 జబ్బులకు ఉచిత ఆపరేషన్లు, మందులు, ఆసుపత్రి భోజనం మరియు ఆరోప్య ఆసరా కింద విశ్రాంతి సమయంలో రోజుకు ₹225 జీవన భృతి.',
      en: 'Cashless treatment, diagnostic tests, medicines, food, and post-operative Aarogya Aasara allowance of ₹225/day.',
      hi: 'मुफ्त इलाज, दवाइयां, भोजन और ऑपरेशन के बाद आरोग्य आसरा के तहत ₹225/दिन का गुजारा भत्ता।',
    },
    eligibilityCriteria: [
      {
        te: 'బియ్యం కార్డు లేదా వార్షిక ఆదాయం ₹5,00,000 లోపు ఉండాలి.',
        en: 'Must possess a Rice Card or have annual family income below ₹5,00,000.',
        hi: 'चावल कार्ड होना चाहिए या वार्षिक आय ₹5 लाख से कम हो।',
      },
      {
        te: 'భూమి 35 ఎకరాల కంటే తక్కువ ఉండాలి.',
        en: 'Agricultural land less than 35 acres.',
        hi: 'कृषि भूमि 35 एकड़ से कम होनी चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'ఆధార్ కార్డు (కుటుంబ సభ్యులందరిదీ)',
        en: 'Aadhaar Cards of all family members',
        hi: 'परिवार के सभी सदस्यों का आधार कार्ड',
      },
      {
        te: 'బియ్యం కార్డు లేదా ఆదాయ ధ్రువీకరణ పత్రం',
        en: 'Rice Card / Income Certificate',
        hi: 'चावल कार्ड या आय प्रमाण पत्र',
      },
    ],
    whereCanIApply: {
      te: 'ఆరోగ్యశ్రీ హెల్ప్ డెస్క్ (ఆసుపత్రులలో), గ్రామ సచివాలయం లేదా మీ సేవ కేంద్రం.',
      en: 'Aarogya Mithra desk in network hospitals, Secretariat, or MeeSeva.',
      hi: 'अस्पतालों में आरोग्य मित्र डेस्क, सचिवालय या मीसेवा केंद्र।',
    },
    applicationSteps: [
      {
        te: '1. మీ బియ్యం కార్డు లేదా ఆధార్ నంబర్ ద్వారా ఆరోగ్యశ్రీ పోర్టల్‌లో నమోదు చేసుకోండి.',
        en: '1. Register with Rice Card or Aadhaar.',
        hi: '1. चावल कार्ड या आधार संख्या से पंजीकरण करें।',
      },
      {
        te: '2. డిజిటల్ ఆరోగ్యశ్రీ కార్డు డౌన్‌లోడ్ చేసుకోండి.',
        en: '2. Download digital Aarogyasri Card.',
        hi: '2. डिजिटल आरोग्यश्री कार्ड डाउनलोड करें।',
      },
      {
        te: '3. ఏదైనా ఆరోగ్యశ్రీ నెట్‌వర్క్ ఆసుపత్రిలోని ఆరోగ్య మిత్ర వద్ద కార్డు చూపించి ఉచిత చికిత్స పొందండి.',
        en: '3. Present the card to Aarogya Mithra at any network hospital for cashless treatment.',
        hi: '3. अनुबंधित अस्पताल में आरोग्य मित्र को कार्ड दिखाकर कैशलेस इलाज पाएं।',
      },
    ],
    voiceNarration: {
      te: 'వైఎస్సార్ ఆరోగ్యశ్రీ కార్డు ద్వారా మీకు మరియు మీ కుటుంబానికి ఇరవై ఐదు లక్షల రూపాయల వరకు ఉచిత వైద్యం లభిస్తుంది. బియ్యం కార్డు ఉంటే వెంటనే చికిత్స పొందవచ్చు.',
      en: 'Under YSR Aarogyasri, you and your family can get free medical treatment up to twenty-five lakh rupees at network hospitals.',
      hi: 'वाईएसआर आरोग्यश्री कार्ड से आपको और आपके परिवार को ₹25 लाख तक का मुफ्त इलाज मिलता है।',
    },
  },

  // 4. Jagananna Amma Vodi / Vidya Deevena (Education)
  {
    id: 'amma_vodi',
    name: {
      te: 'జగనన్న అమ్మ ఒడి / విద్యా దీవెన (చదువుల సహాయం)',
      en: 'Jagananna Amma Vodi & Vidya Deevena (Education Support)',
      hi: 'जगनन्ना अम्मा वोडी / विद्या दीवेना (शिक्षा सहायता)',
    },
    category: 'education',
    department: 'social_welfare',
    targetAudience: ['student', 'woman', 'family'],
    isScheme: true,
    badge: {
      te: 'విద్యా సంక్షేమం',
      en: 'Education Support',
      hi: 'शिक्षा कल्याण',
    },
    benefitAmount: {
      te: 'సంవత్సరానికి ₹15,000 తల్లుల ఖాతాలో జమ & పూర్తి ఫీజు రీయింబర్స్‌మెంట్',
      en: '₹15,000 / year to mother & 100% college fee reimbursement',
      hi: 'माता के खाते में ₹15,000/वर्ष और पूरी कॉलेज फीस माफी',
    },
    fee: 0,
    processingTime: {
      te: 'విద్యా సంవత్సరం ప్రారంభంలో జమ',
      en: 'Disbursed at academic year start',
      hi: 'सत्र की शुरुआत में सीधे खाते में',
    },
    shortSummary: {
      te: 'పిల్లలను బడికి పంపే ప్రతి పేద తల్లికి ఏటా ₹15,000 ఆర్థిక సాయం, అలాగే కాలేజీ చదివే విద్యార్థులకు పూర్తి ఫీజు రీయింబర్స్‌మెంట్.',
      en: 'Annual ₹15,000 incentive to mothers who send children to school (Classes 1-12) plus 100% tuition fee reimbursement for higher education.',
      hi: 'बच्चों को स्कूल भेजने वाली माताओं को ₹15,000/वर्ष और कॉलेज छात्रों के लिए पूरी फीस प्रतिपूर्ति।',
    },
    simpleExplanation: {
      te: 'మీ పిల్లలను ఒకటో తరగతి నుండి ఇంటర్ వరకు బడికి పంపిస్తే, ప్రభుత్వం తల్లి బ్యాంక్ ఖాతాలో ఏటా ₹15,000 వేస్తుంది. డిగ్రీ, ఇంజనీరింగ్ చదివే పిల్లలకు కాలేజ్ ఫీజులన్నీ ప్రభుత్వమే కడుతుంది.',
      en: 'If you send your children to school (Class 1 to 12), the government gives ₹15,000 every year directly to the mother. College students get 100% tuition fees paid.',
      hi: 'यदि आप अपने बच्चों को स्कूल भेजते हैं, तो सरकार माता के खाते में ₹15,000 प्रति वर्ष देती है और कॉलेज छात्रों की पूरी फीस भरती है।',
    },
    officialDescription: {
      te: 'రాష్ట్రంలో అక్షరాస్యత శాతాన్ని పెంచేందుకు, పేదరికం వల్ల ఏ విద్యార్థి చదువు ఆగిపోకుండా తల్లులకు మరియు విద్యార్థులకు ప్రభుత్వం పూర్తి ఆర్థిక భరోసా కల్పిస్తుంది.',
      en: 'Financial assistance scheme to encourage school enrolment, eliminate dropouts, and provide full fee reimbursement for higher education.',
      hi: 'छात्रों को स्कूल और उच्च शिक्षा से जोड़ने के लिए माताओं और विद्यार्थियों को प्रत्यक्ष वित्तीय सहायता।',
    },
    whoIsItFor: {
      te: '1 నుండి 12వ తరగతి చదువుతున్న విద్యార్థుల తల్లులు మరియు ఐటీఐ, పాలిటెక్నిక్, డిగ్రీ, ఇంజనీరింగ్ చదివే పేద విద్యార్థులు.',
      en: 'Mothers of school-going children (Class 1-12) and eligible students pursuing ITI, Polytechnic, Degree, B.Tech, Medicine.',
      hi: 'कक्षा 1 से 12 के छात्रों की माताएं और कॉलेज/विश्वविद्यालय स्तर के छात्र।',
    },
    whatBenefitWillIGet: {
      te: 'ఏటా ₹15,000 తల్లుల ఖాతాలో జమ (అమ్మ ఒడి) మరియు వసతి దీవెన కింద హాస్టల్ ఖర్చులకు ₹20,000 వరకు సహాయం.',
      en: '₹15,000 annual school grant to mother + full college tuition fee reimbursement + ₹20,000 annual hostel/mess allowance.',
      hi: 'माता के खाते में ₹15,000/वर्ष + कॉलेज की पूरी फीस + हॉस्टल खर्च के लिए ₹20,000 तक।',
    },
    eligibilityCriteria: [
      {
        te: 'విద్యార్థి పాఠశాల లేదా కళాశాలలో కనీసం 75% హాజరు కలిగి ఉండాలి.',
        en: 'Student must maintain minimum 75% school/college attendance.',
        hi: 'छात्र की स्कूल/कॉलेज में कम से कम 75% उपस्थिति होनी चाहिए।',
      },
      {
        te: 'కుటుంబం తెల్ల రేషన్ కార్డు కలిగి ఉండాలి.',
        en: 'Family must possess a valid White Ration Card / Rice Card.',
        hi: 'परिवार के पास वैध चावल/राशन कार्ड होना चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'తల్లి మరియు విద్యార్థి ఆధార్ కార్డులు',
        en: 'Aadhaar Cards of Mother and Student',
        hi: 'माता और छात्र का आधार कार्ड',
      },
      {
        te: 'పాఠశాల / కళాశాల బోనఫైడ్ లేదా స్టడీ సర్టిఫికెట్',
        en: 'School/College Bonafide Study Certificate',
        hi: 'स्कूल/कॉलेज का अध्ययन प्रमाण पत्र',
      },
      {
        te: 'తల్లి బ్యాంక్ ఖాతా వివరాలు (ఆధార్ ఎనేబుల్డ్)',
        en: "Mother's Aadhaar-linked Bank Account details",
        hi: 'माता का आधार से जुड़ा बैंक खाता',
      },
    ],
    whereCanIApply: {
      te: 'పాఠశాల / కళాశాల ప్రధానోపాధ్యాయులు, గ్రామ/వార్డు సచివాలయం లేదా జ్ఞానభూమి పోర్టల్.',
      en: 'Through your School/College Principal, Village Secretariat, or Jnanabhumi Portal.',
      hi: 'स्कूल/कॉलेज के प्रधानाचार्य, सचिवालय या ज्ञानभूमि पोर्टल के माध्यम से।',
    },
    applicationSteps: [
      {
        te: '1. పాఠశాలలో విద్యార్థి మరియు తల్లి ఆధార్ వివరాలు నమోదు.',
        en: '1. School registers child and mother details in ChildInfo portal.',
        hi: '1. स्कूल में छात्र और माता का विवरण दर्ज कराएं।',
      },
      {
        te: '2. గ్రామ సచివాలయం ద్వారా ఈ-కేవైసీ (e-KYC) పూర్తి చేయడం.',
        en: '2. Complete biometric e-KYC at Secretariat.',
        hi: '2. ग्राम सचिवालय में बायोमेट्रिक ई-केवाईसी पूरा करें।',
      },
      {
        te: '3. జాబితా ఆమోదం పొందాక నేరుగా బ్యాంక్ ఖాతాలో డబ్బు జమ.',
        en: '3. Direct DBT credit to mother’s bank account.',
        hi: '3. डीबीटी के जरिए राशि सीधे खाते में पहुंचेगी।',
      },
    ],
    voiceNarration: {
      te: 'జగనన్న అమ్మ ఒడి పథకం ద్వారా మీ పిల్లలను బడికి పంపితే ప్రతి సంవత్సరం పదిహేను వేల రూపాయలు తల్లి బ్యాంక్ ఖాతాలో జమ చేయబడతాయి.',
      en: 'Under Jagananna Amma Vodi, fifteen thousand rupees is deposited every year into the mothers bank account for sending children to school.',
      hi: 'जगनन्ना अम्मा वोडी योजना के तहत बच्चों को स्कूल भेजने पर हर साल ₹15,000 सीधे माता के बैंक खाते में जमा होते हैं।',
    },
  },

  // 5. YSR Cheyutha & Sunna Vaddi (Women Empowerment)
  {
    id: 'cheyutha',
    name: {
      te: 'వైఎస్సార్ చేయూత & సున్నా వడ్డీ (మహిళా సాధికారత)',
      en: 'YSR Cheyutha & Sunna Vaddi (Women Welfare)',
      hi: 'वाईएसआर चेयूता और शून्य ब्याज (महिला कल्याण)',
    },
    category: 'women_child',
    department: 'social_welfare',
    targetAudience: ['woman', 'rural'],
    isScheme: true,
    badge: {
      te: 'మహిళా సంక్షేమం',
      en: 'Women Welfare',
      hi: 'महिला कल्याण',
    },
    benefitAmount: {
      te: '4 ఏళ్లలో ₹75,000 (ఏడాదికి ₹18,750) & డ్వాక్రా రుణాలకు సున్నా వడ్డీ',
      en: '₹75,000 over 4 years (₹18,750/yr) & Zero-interest SHG loans',
      hi: '4 वर्षों में ₹75,000 (₹18,750/वर्ष) और स्वयं सहायता समूहों को 0% ब्याज',
    },
    fee: 0,
    processingTime: {
      te: 'వార్షిక సంక్షేమ క్యాలెండర్ ప్రకారం',
      en: 'As per AP Welfare Calendar',
      hi: 'कल्याणकारी कैलेंडर के अनुसार',
    },
    shortSummary: {
      te: '45 నుండి 60 సంవత్సరాల ఎస్సీ, ఎస్టీ, బీసీ, మైనారిటీ మహిళలకు జీవనోపాధి కోసం ఏటా ₹18,750 ఆర్థిక సహాయం మరియు స్వయం సహాయక సంఘాల రుణాలకు ప్రభుత్వమే వడ్డీ చెల్లింపు.',
      en: 'Annual grant of ₹18,750 to SC/ST/BC/Minority women aged 45-60 for sustainable livelihoods, plus zero-interest loans for DWCRA women.',
      hi: '45-60 वर्ष की एससी, एसटी, बीसी, अल्पसंख्यक महिलाओं को ₹18,750/वर्ष और स्वयं सहायता समूहों के ऋण पर शून्य ब्याज।',
    },
    simpleExplanation: {
      te: '45 నుండి 60 ఏళ్ల మధ్య వయసున్న మహిళలు చిన్న వ్యాపారాలు లేదా పాడి గేదెలు పెట్టుకోవడానికి ప్రభుత్వం ఏటా ₹18,750 ఉచితంగా ఇస్తుంది. మొత్తం ₹75,000 అందుతుంది.',
      en: 'Women aged 45 to 60 receive ₹18,750 every year (total ₹75,000 over 4 years) from the government for self-employment, cattle rearing, or small businesses.',
      hi: '45 से 60 वर्ष की महिलाओं को छोटे व्यवसाय या डेयरी के लिए सरकार ₹18,750 प्रति वर्ष (कुल ₹75,000) सीधे देती है।',
    },
    officialDescription: {
      te: 'మహిళా సాధికారత, పేదరిక నిర్మూలన మరియు ఆర్థిక స్వావలంబన సాధించేందుకు ప్రభుత్వం వైఎస్సార్ చేయూత మరియు సున్నా వడ్డీ పథకాలను అమలు చేస్తోంది.',
      en: 'Scheme aimed at socioeconomic empowerment of mid-age underprivileged women to set up sustainable retail, dairy, and micro-enterprises.',
      hi: 'मध्यम आयु वर्ग की वंचित महिलाओं के आर्थिक सशक्तिकरण और आत्मनिर्भरता के लिए वित्तीय सहायता योजना।',
    },
    whoIsItFor: {
      te: '45 నుండి 60 ఏళ్ల వయస్సు గల ఎస్సీ, ఎస్టీ, బీసీ, మైనారిటీ వర్గాల మహిళలు.',
      en: 'SC, ST, BC, and Minority women between 45 and 60 years of age.',
      hi: '45 से 60 वर्ष की एससी, एसटी, बीसी और अल्पसंख्यक वर्ग की महिलाएं।',
    },
    whatBenefitWillIGet: {
      te: 'ఏటా ₹18,750 నేరుగా బ్యాంక్ ఖాతాలో జమ (మొత్తం ₹75,000) మరియు అమూల్, ఐటీసీ, రిలయన్స్ వంటి సంస్థలతో వ్యాపార భాగస్వామ్యం.',
      en: 'Direct cash deposit of ₹18,750/year plus tie-ups with Amul, ITC, and banks for micro-enterprise setup.',
      hi: 'सालाना ₹18,750 सीधे बैंक खाते में (कुल ₹75,000) और अमूल/आईटीसी के साथ डेयरी और किराना व्यवसाय का अवसर।',
    },
    eligibilityCriteria: [
      {
        te: 'మహిళ వయస్సు 45 నుండి 60 సంవత్సరాల మధ్య ఉండాలి.',
        en: 'Age must be between 45 and 60 years.',
        hi: 'आयु 45 से 60 वर्ष के बीच होनी चाहिए।',
      },
      {
        te: 'బియ్యం కార్డు లేదా గ్రామీణ ప్రాంతాల్లో వార్షిక ఆదాయం ₹1.2 లక్షల లోపు ఉండాలి.',
        en: 'Must hold a Rice Card with rural family income under ₹1.2 Lakh.',
        hi: 'चावल कार्ड और वार्षिक आय ₹1.2 लाख से कम होनी चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'ఆధార్ కార్డు మరియు కుల ధ్రువీకరణ పత్రం (Caste Certificate)',
        en: 'Aadhaar Card and Caste Certificate',
        hi: 'आधार कार्ड और जाति प्रमाण पत्र',
      },
      {
        te: 'బియ్యం కార్డు మరియు బ్యాంక్ పాస్ బుక్',
        en: 'Rice Card and Bank Account details',
        hi: 'चावल कार्ड और बैंक पासबुक',
      },
    ],
    whereCanIApply: {
      te: 'గ్రామ/వార్డు సచివాలయం లేదా మీ సేవ కేంద్రం.',
      en: 'Village/Ward Secretariat or MeeSeva Center.',
      hi: 'ग्राम/वार्ड सचिवालय या मीसेवा केंद्र।',
    },
    applicationSteps: [
      {
        te: '1. సచివాలయంలో లేదా వాలంటీర్ ద్వారా దరఖాస్తు సమర్పణ.',
        en: '1. Application submission at Secretariat.',
        hi: '1. ग्राम सचिवालय में आवेदन जमा करें।',
      },
      {
        te: '2. ఆధార్ మరియు కుల వివరాల ధ్రువీకరణ.',
        en: '2. Verification of age and caste records.',
        hi: '2. आयु और जाति का सत्यापन।',
      },
      {
        te: '3. ముఖ్యమంత్రి చేతుల మీదుగా నేరుగా ఖాతాలో జమ.',
        en: '3. Direct fund release to verified bank account.',
        hi: '3. सीधे बैंक खाते में राशि का अंतरण।',
      },
    ],
    voiceNarration: {
      te: 'వైఎస్సార్ చేయూత ద్వారా నలభై ఐదు నుండి అరవై సంవత్సరాల మహిళలకు ప్రభుత్వం ప్రతి సంవత్సరం పద్దెనిమిది వేల ఏడు వందల యాభై రూపాయల నగదు సహాయం అందిస్తుంది.',
      en: 'Under YSR Cheyutha, eligible women aged forty-five to sixty receive eighteen thousand seven hundred fifty rupees per year from the government.',
      hi: 'वाईएसआर चेयूता के तहत 45 से 60 वर्ष की महिलाओं को हर साल ₹18,750 की सीधी सहायता मिलती है।',
    },
  },

  // 6. AP MeeSeva Income Certificate (Service)
  {
    id: 'income_certificate',
    name: {
      te: 'ఆదాయ ధ్రువీకరణ పత్రం (Income Certificate)',
      en: 'Income Certificate (AP Revenue Department)',
      hi: 'आय प्रमाण पत्र (राजस्व विभाग)',
    },
    category: 'certificates',
    department: 'revenue',
    targetAudience: ['general', 'student', 'farmer', 'worker', 'family'],
    isScheme: false,
    badge: {
      te: 'మీ సేవ సేవ',
      en: 'MeeSeva Service',
      hi: 'मीसेवा सेवा',
    },
    benefitAmount: {
      te: 'అన్ని ప్రభుత్వ పథకాలు, స్కాలర్‌షిప్‌లు మరియు అడ్మిషన్ల కోసం అధికారిక సర్టిఫికెట్',
      en: 'Official revenue document for scholarships, fee waivers & schemes',
      hi: 'छात्रवृत्ति और सरकारी योजनाओं के लिए आधिकारिक प्रमाण पत्र',
    },
    fee: 35,
    processingTime: {
      te: '3 రోజులలో జారీ (SLA)',
      en: 'Issued within 3 Working Days',
      hi: '3 कार्य दिवसों में जारी',
    },
    shortSummary: {
      te: 'తహసీల్దార్ ద్వారా జారీ చేయబడే మీ కుటుంబ వార్షిక ఆదాయాన్ని ధ్రువీకరించే అధికారిక సర్టిఫికెట్.',
      en: 'Official Revenue Department certificate certifying your annual family income for scholarships, education, and welfare schemes.',
      hi: 'तहसीलदार द्वारा जारी किया जाने वाला आधिकारिक प्रमाण पत्र जो आपके परिवार की वार्षिक आय प्रमाणित करता है।',
    },
    simpleExplanation: {
      te: 'మీ పిల్లలకు ఫీజు రీయింబర్స్‌మెంట్ రావాలన్నా లేదా మీకు ఏదైనా ప్రభుత్వ పథకం అందాలన్నా ఈ ఆదాయ సర్టిఫికెట్ తప్పనిసరి. కేవలం 3 రోజుల్లో మీ సేవ ద్వారా పొందవచ్చు.',
      en: 'This certificate is needed to get scholarships, college fee waivers, and government welfare benefits. Available in just 3 days via MeeSeva.',
      hi: 'छात्रवृत्ति, कॉलेज फीस छूट या सरकारी योजनाओं का लाभ लेने के लिए यह प्रमाण पत्र जरूरी है। 3 दिन में मीसेवा से प्राप्त करें।',
    },
    officialDescription: {
      te: 'రెవెన్యూ శాఖ ద్వారా జారీ చేయబడే ఈ పత్రం పౌరుని యొక్క అన్ని వనరుల నుండి వచ్చే వార్షిక ఆదాయాన్ని చట్టబద్ధంగా ధ్రువీకరిస్తుంది.',
      en: 'A statutory certificate issued by Tahsildar validating annual family income from all legitimate sources under AP Revenue rules.',
      hi: 'आंध्र प्रदेश राजस्व विभाग द्वारा जारी किया जाने वाला आधिकारिक आय प्रमाण पत्र।',
    },
    whoIsItFor: {
      te: 'ఆంధ్రప్రదేశ్ నివాసితులైన విద్యార్థులు, ఉద్యోగార్ధులు, రైతులు మరియు సామాన్య పౌరులు.',
      en: 'All citizens and students residing in Andhra Pradesh requiring proof of family income.',
      hi: 'आंध्र प्रदेश के सभी नागरिक और छात्र जिन्हें आय प्रमाण की आवश्यकता है।',
    },
    whatBenefitWillIGet: {
      te: 'డిజిటల్ సంతకం మరియు QR కోడ్‌తో కూడిన చట్టబద్ధమైన ఆదాయ సర్టిఫికెట్.',
      en: 'Digitally signed official certificate with QR code verification valid for 1 year.',
      hi: 'डिजिटल हस्ताक्षर और क्यूआर कोड युक्त 1 वर्ष के लिए मान्य कानूनी प्रमाण पत्र।',
    },
    eligibilityCriteria: [
      {
        te: 'దరఖాస్తుదారు ఆంధ్రప్రదేశ్ రాష్ట్ర నివాసి అయి ఉండాలి.',
        en: 'Applicant must be a permanent resident of Andhra Pradesh.',
        hi: 'आवेदक आंध्र प्रदेश का स्थायी निवासी होना चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'దరఖాస్తుదారు మరియు తల్లిదండ్రుల ఆధార్ కార్డు',
        en: 'Aadhaar Card of Applicant and Parents',
        hi: 'आवेदक और माता-पिता का आधार कार्ड',
      },
      {
        te: 'బియ్యం కార్డు లేదా విద్యుత్ బిల్లు లేదా జీతపు సర్టిఫికెట్',
        en: 'Ration Card / Electricity Bill / Salary Slip / Land Record',
        hi: 'राशन कार्ड / बिजली बिल / वेतन पर्ची',
      },
      {
        te: 'స్వీయ ధ్రువీకరణ పత్రం (Self-Declaration)',
        en: 'Signed Self-Declaration Form',
        hi: 'हस्ताक्षरित स्व-घोषणा पत्र',
      },
    ],
    whereCanIApply: {
      te: 'ఆన్‌లైన్ మీ సేవ పోర్టల్, గ్రామ/వార్డు సచివాలయం లేదా మీ సమీప మీ సేవ కేంద్రం.',
      en: 'Apply online via MeeSeva Portal, Village Secretariat, or MeeSeva Kiosk.',
      hi: 'ऑनलाइन मीसेवा पोर्टल, ग्राम सचिवालय या मीसेवा केंद्र में आवेदन करें।',
    },
    applicationSteps: [
      {
        te: '1. ఆన్‌లైన్‌లో వ్యక్తిగత వివరాలు మరియు ఆదాయ వివరాలు నమోదు చేయండి.',
        en: '1. Enter personal details and estimated income online.',
        hi: '1. ऑनलाइन व्यक्तिगत और आय विवरण दर्ज करें।',
      },
      {
        te: '2. ఆధార్ మరియు సహాయక పత్రాలను అప్‌లోడ్ చేయండి.',
        en: '2. Upload Aadhaar and supporting proofs.',
        hi: '2. आधार और सहायक दस्तावेज अपलोड करें।',
      },
      {
        te: '3. ₹35 ఫీజు చెల్లించి రశీదు పొందండి. విలేజ్ రెవెన్యూ ఆఫీసర్ (VRO) మరియు తహసీల్దార్ ఆమోదించిన తర్వాత సర్టిఫికెట్ డౌన్‌లోడ్ చేసుకోండి.',
        en: '3. Pay ₹35 fee. VRO and Tahsildar verify, then download digitally signed certificate.',
        hi: '3. ₹35 शुल्क का भुगतान करें। वीआरओ और तहसीलदार की मंजूरी के बाद डिजिटल प्रमाण पत्र डाउनलोड करें।',
      },
    ],
    voiceNarration: {
      te: 'ఆదాయ ధ్రువీకరణ పత్రం కోసం మీ సేవలో దరఖాస్తు చేసుకోవచ్చు. ఫీజు కేవలం ముప్పై ఐదు రూపాయలు. మూడు రోజులలో తహసీల్దార్ డిజిటల్ సంతకంతో సర్టిఫికెట్ లభిస్తుంది.',
      en: 'You can apply for an Income Certificate on MeeSeva for just thirty-five rupees. It will be digitally signed by the Tahsildar within three working days.',
      hi: 'आय प्रमाण पत्र के लिए मीसेवा पर सिर्फ ₹35 में आवेदन कर सकते हैं। 3 दिनों में तहसीलदार द्वारा हस्ताक्षरित प्रमाण पत्र मिलेगा।',
    },
  },

  // 7. AP MeeSeva Integrated Caste & Residence Certificate (Service)
  {
    id: 'caste_residence_certificate',
    name: {
      te: 'కుల మరియు నివాస ధ్రువీకరణ పత్రం (Caste & Residence Certificate)',
      en: 'Integrated Caste & Residence Certificate (SC/ST/BC/OC)',
      hi: 'जाति और निवास प्रमाण पत्र',
    },
    category: 'certificates',
    department: 'revenue',
    targetAudience: ['general', 'student', 'worker', 'farmer'],
    isScheme: false,
    badge: {
      te: 'రెవెన్యూ సేవ',
      en: 'Revenue Service',
      hi: 'राजस्व सेवा',
    },
    benefitAmount: {
      te: 'ఉద్యోగాలు, విద్యా ప్రవేశాలు మరియు రిజర్వేషన్ ప్రయోజనాల కోసం శాశ్వత సర్టిఫికెట్',
      en: 'Lifetime valid digital caste and residence document',
      hi: 'आरक्षण, प्रवेश और नौकरियों के लिए वैध प्रमाण पत्र',
    },
    fee: 35,
    processingTime: {
      te: '7 రోజులలో జారీ (SLA)',
      en: 'Issued within 7 Working Days',
      hi: '7 कार्य दिवसों में जारी',
    },
    shortSummary: {
      te: 'విద్యా సంస్థల్లో అడ్మిషన్లు, ప్రభుత్వ ఉద్యోగాలు మరియు సంక్షేమ పథకాల కోసం కులం మరియు నివాసాన్ని ధ్రువీకరించే చట్టబద్ధమైన పత్రం.',
      en: 'Official certificate authenticating category (SC/ST/BC/OBC) and permanent residence in AP for jobs, admissions, and scholarships.',
      hi: 'सरकारी नौकरियों, कॉलेज प्रवेश और छात्रवृत्ति के लिए जाति और निवास प्रमाणित करने वाला दस्तावेज।',
    },
    simpleExplanation: {
      te: 'మీ కులం మరియు మీరు ఆంధ్రప్రదేశ్‌లోనే ఉంటున్నారని నిరూపించడానికి ఈ సర్టిఫికెట్ కావాలి. స్కూల్, కాలేజీ అడ్మిషన్లలో మరియు ప్రభుత్వ ఉద్యోగాలకు ఇది చాలా ముఖ్యం.',
      en: 'This certificate proves your caste and AP residency. It is mandatory for school/college admissions, scholarships, and government job applications.',
      hi: 'यह प्रमाण पत्र आपकी जाति और निवास को प्रमाणित करता है। स्कूल, कॉलेज दाखिले और सरकारी नौकरियों के लिए आवश्यक है।',
    },
    officialDescription: {
      te: 'రెవెన్యూ శాఖ వారి దర్యాప్తు అనంతరం తహసీల్దార్ వారి డిజిటల్ సంతకంతో పౌరులకు జారీ చేయబడే సమీకృత కుల మరియు నివాస ధ్రువీకరణ పత్రం.',
      en: 'Integrated certificate issued under AP (SC, ST and BC) Regulation of Issue of Community Certificates Act.',
      hi: 'आंध्र प्रदेश राजस्व विभाग द्वारा जारी किया जाने वाला आधिकारिक एकीकृत जाति एवं निवास प्रमाण पत्र।',
    },
    whoIsItFor: {
      te: 'ఎస్సీ, ఎస్టీ, బీసీ, మైనారిటీ మరియు ఓసీ వర్గాల పౌరులు మరియు విద్యార్థులు.',
      en: 'All citizens and students of SC, ST, BC, Minority, and General categories.',
      hi: 'एससी, एसटी, बीसी, अल्पसंख्यक और सामान्य वर्ग के सभी नागरिक और छात्र।',
    },
    whatBenefitWillIGet: {
      te: 'శాశ్వత డిజిటల్ కుల ధ్రువీకరణ పత్రం మరియు రిజర్వేషన్ హక్కుల రక్షణ.',
      en: 'Permanent digitally verified caste certificate valid for all official purposes.',
      hi: 'सभी आधिकारिक कार्यों के लिए आजीवन मान्य डिजिटल जाति प्रमाण पत्र।',
    },
    eligibilityCriteria: [
      {
        te: 'కుటుంబం ఆంధ్రప్రదేశ్‌లో స్థానిక నివాసి అయి ఉండాలి.',
        en: 'Must be a permanent resident of Andhra Pradesh.',
        hi: 'आंध्र प्रदेश का निवासी होना अनिवार्य है।',
      },
    ],
    documentsRequired: [
      {
        te: 'ఆధార్ కార్డు మరియు పాత కుల సర్టిఫికెట్ లేదా పాఠశాల TC (Transfer Certificate)',
        en: 'Aadhaar Card and School TC showing Caste or Parent’s Caste Certificate',
        hi: 'आधार कार्ड और स्कूल टीसी (जिसमें जाति अंकित हो) या माता-पिता का जाति प्रमाण पत्र',
      },
      {
        te: 'రేషన్ కార్డు లేదా ఓటరు గుర్తింపు కార్డు',
        en: 'Ration Card / Voter ID Card',
        hi: 'राशन कार्ड / वोटर कार्ड',
      },
      {
        te: 'గ్రామ పెద్దలు లేదా సర్పంచ్ ధ్రువీకరణ పత్రం',
        en: 'Self-Declaration Form / VRO enquiry slip',
        hi: 'स्व-घोषणा पत्र / स्थानीय पुष्टि',
      },
    ],
    whereCanIApply: {
      te: 'మీ సేవ పోర్టల్ లేదా మీ సమీప మీ సేవ కేంద్రం.',
      en: 'MeeSeva Online Portal, Village Secretariat, or MeeSeva Center.',
      hi: 'मीसेवा ऑनलाइन पोर्टल, ग्राम सचिवालय या मीसेवा केंद्र।',
    },
    applicationSteps: [
      {
        te: '1. ఆన్‌లైన్‌లో దరఖాస్తు పూరించి పత్రాలు అప్‌లోడ్ చేయండి.',
        en: '1. Fill online application and upload certificates.',
        hi: '1. ऑनलाइन आवेदन भरें और दस्तावेज अपलोड करें।',
      },
      {
        te: '2. గ్రామ రెవెన్యూ అధికారి (VRO) మరియు రెవెన్యూ ఇన్‌స్పెక్టర్ (RI) చే క్షేత్రస్థాయి విచారణ.',
        en: '2. Field inquiry by VRO and Revenue Inspector.',
        hi: '2. वीआरओ और राजस्व निरीक्षक द्वारा सत्यापन।',
      },
      {
        te: '3. తహసీల్దార్ ఆమోదం పొందిన వెంటనే సర్టిఫికెట్ జారీ.',
        en: '3. Digital approval by Tahsildar and instant download.',
        hi: '3. तहसीलदार की मंजूरी के बाद डिजिटल डाउनलोड।',
      },
    ],
    voiceNarration: {
      te: 'కుల మరియు నివాస ధ్రువీకరణ పత్రం కోసం మీ సేవలో దరఖాస్తు చేయండి. ఏడు రోజులలో విచారణ పూర్తయి తహసీల్దార్ సర్టిఫికెట్ జారీ చేస్తారు.',
      en: 'Apply for Integrated Caste and Residence Certificate on MeeSeva. The Tahsildar will issue it within seven working days after field verification.',
      hi: 'जाति और निवास प्रमाण पत्र के लिए मीसेवा पर आवेदन करें। 7 दिनों में तहसीलदार द्वारा सत्यापित प्रमाण पत्र जारी किया जाएगा।',
    },
  },

  // 8. AP Land Records - 1B Adangal & Pahani (Service)
  {
    id: 'adangal_pahani',
    name: {
      te: 'భూమి రికార్డులు — 1B & అడంగల్ / పహానీ (MeeBhoomi)',
      en: 'Land Records — 1B & Adangal / Pahani (AP MeeBhoomi)',
      hi: 'भूमि रिकॉर्ड — 1B और अडंगल / पाहणी',
    },
    category: 'land_property',
    department: 'revenue',
    targetAudience: ['farmer', 'rural', 'general'],
    isScheme: false,
    badge: {
      te: 'తక్షణ సేవ',
      en: 'Instant Service',
      hi: 'तत्काल सेवा',
    },
    benefitAmount: {
      te: 'సర్వే నంబర్ ఆధారంగా మీ భూమి యాజమాన్యం మరియు పంట వివరాలు క్షణాల్లో పొందండి',
      en: 'Instant certified copy of land ownership and crop cultivation record',
      hi: 'सर्वे नंबर से जमीन का मालिकाना हक और फसल का रिकॉर्ड तुरंत देखें',
    },
    fee: 25,
    processingTime: {
      te: 'వెంటనే డౌన్‌లోడ్ (తక్షణ సేవ)',
      en: 'Instant Download (0 Days)',
      hi: 'तुरंत डाउनलोड (तत्काल)',
    },
    shortSummary: {
      te: 'ఆంధ్రప్రదేశ్ మీభూమి పోర్టల్ ద్వారా మీ వ్యవసాయ భూమి యాజమాన్య హక్కుల పత్రం (1B) మరియు గ్రామ అడంగల్ సర్టిఫైడ్ కాపీ తక్షణమే పొందవచ్చు.',
      en: 'Download instant certified copies of 1B Record of Rights and Village Adangal showing land ownership, extent, and survey numbers.',
      hi: 'मीभूमि पोर्टल से कृषि भूमि के 1B अधिकार रिकॉर्ड और ग्राम अडंगल की प्रमाणित प्रति तुरंत डाउनलोड करें।',
    },
    simpleExplanation: {
      te: 'మీ భూమి ఎంత ఉంది, ఎవరి పేరు మీద ఉంది మరియు ఏ పంట వేశారు అనే పూర్తి వివరాలు మీ సేవ ద్వారా నిమిషాల్లో రికార్డు కాపీ తీసుకోవచ్చు. బ్యాంక్ లోన్లు మరియు రిజిస్ట్రేషన్లకు ఇది తప్పనిసరి.',
      en: 'Get instant official proof of your land size, survey number, and owner name. Needed for bank crop loans and land registration.',
      hi: 'आपकी जमीन किसके नाम है और कितनी है, इसका सरकारी रिकॉर्ड मिनटों में प्राप्त करें। बैंक लोन और रजिस्ट्री के लिए जरूरी।',
    },
    officialDescription: {
      te: 'ఆంధ్రప్రదేశ్ భూ రికార్డుల చట్టం ప్రకారం మీభూమి డేటాబేస్ నుండి అధికారిక వాటర్‌మార్క్‌తో కూడిన 1B మరియు అడంగల్ నకలు జారీ.',
      en: 'Digitally authenticated extracts from the AP Revenue Land Records Information System.',
      hi: 'आंध्र प्रदेश भूमि रिकॉर्ड पोर्टल से प्रमाणित 1B और अडंगल की नकल।',
    },
    whoIsItFor: {
      te: 'రైతులు, భూ యజమానులు మరియు వ్యవసాయ రుణాల దరఖాస్తుదారులు.',
      en: 'All farmers, land owners, and applicants seeking agricultural credit.',
      hi: 'सभी किसान, भूमि स्वामी और बैंक लोन आवेदक।',
    },
    whatBenefitWillIGet: {
      te: 'క్యూఆర్ కోడ్‌తో కూడిన అధికారిక ల్యాండ్ రికార్డు సర్టిఫైడ్ కాపీ.',
      en: 'Digitally verified land document with QR code and survey sketch info.',
      hi: 'क्यूआर कोड युक्त प्रमाणित भूमि स्वामित्व दस्तावेज।',
    },
    eligibilityCriteria: [
      {
        te: 'ఆంధ్రప్రదేశ్‌లో వ్యవసాయ లేదా నివాస భూమి సర్వే నంబర్ కలిగి ఉండాలి.',
        en: 'Must have valid Survey Number, Khata Number, or Pattadar Aadhaar.',
        hi: 'आंध्र प्रदेश में भूमि का सर्वे नंबर या खाता नंबर होना चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'పట్టాదారు ఆధార్ నంబర్ లేదా ఖాతా నంబర్ లేదా సర్వే నంబర్',
        en: 'Survey Number, Khata Number, or Pattadar Aadhaar Number',
        hi: 'सर्वे नंबर, खाता नंबर या पट्टाधारक का आधार नंबर',
      },
    ],
    whereCanIApply: {
      te: 'మీ సేవ కేంద్రం, మీభూమి వెబ్‌సైట్ లేదా గ్రామ సచివాలయం.',
      en: 'Online via MeeBhoomi/MeeSeva portal or any MeeSeva kiosk.',
      hi: 'मीभूमि/मीसेवा पोर्टल या किसी भी मीसेवा केंद्र से।',
    },
    applicationSteps: [
      {
        te: '1. జిల్లా, మండలం, గ్రామం మరియు సర్వే నంబర్ ఎంచుకోండి.',
        en: '1. Select District, Mandal, Village, and Survey Number.',
        hi: '1. जिला, मंडल, गाँव और सर्वे नंबर चुनें।',
      },
      {
        te: '2. స్క్రీన్ మీద భూమి వివరాలు సరిచూసుకోండి.',
        en: '2. Verify landholder name and extent on screen.',
        hi: '2. स्क्रीन पर जमीन मालिक का नाम और रकबा जांचें।',
      },
      {
        te: '3. ₹25 చెల్లించి సర్టిఫైడ్ కాపీ డౌన్‌లోడ్ చేసుకోండి.',
        en: '3. Pay ₹25 fee and download the certified Adangal / 1B immediately.',
        hi: '3. ₹25 का भुगतान करें और प्रमाणित 1B/अडंगल तुरंत डाउनलोड करें।',
      },
    ],
    voiceNarration: {
      te: 'మీ భూమి అడంగల్ మరియు వన్ బీ రికార్డులను మీ సేవ ద్వారా వెంటనే డౌన్‌లోడ్ చేసుకోవచ్చు. సర్వే నంబర్ లేదా ఖాతా నంబర్ ఉంటే సరిపోతుంది.',
      en: 'You can instantly download your land Adangal and 1B records on MeeSeva using your Survey Number or Khata Number.',
      hi: 'आप अपने सर्वे नंबर या खाता नंबर से मीसेवा पर तुरंत भूमि अडंगल और 1B रिकॉर्ड डाउनलोड कर सकते हैं।',
    },
  },

  // 9. AP Encumbrance Certificate (EC - Registration Dept)
  {
    id: 'encumbrance_certificate',
    name: {
      te: 'ఈసీ — ఎన్‌కంబరెన్స్ సర్టిఫికెట్ (Encumbrance Certificate - EC)',
      en: 'Encumbrance Certificate (AP Registration & Stamps)',
      hi: 'भार प्रमाण पत्र (ईसी - Encumbrance Certificate)',
    },
    category: 'land_property',
    department: 'registration_stamps',
    targetAudience: ['general', 'farmer', 'family'],
    isScheme: false,
    badge: {
      te: 'రిజిస్ట్రేషన్ సేవ',
      en: 'Registration Service',
      hi: 'पंजीकरण सेवा',
    },
    benefitAmount: {
      te: 'ఆస్తి లేదా భూమిపై ఏవైనా అప్పులు, తాకట్టులు లేదా రిజిస్ట్రేషన్ లావాదేవీలు ఉన్నాయో లేదో నిర్ధారించుకోండి',
      en: 'Complete legal track record of property transactions and mortgages',
      hi: 'संपत्ति पर पिछले लेनदेन और बंधक का कानूनी रिकॉर्ड',
    },
    fee: 35,
    processingTime: {
      te: '1 రోజులో జారీ / ఆన్‌లైన్ తక్షణం',
      en: 'Instant Online / 1 Working Day',
      hi: 'ऑनलाइन तुरंत / 1 कार्य दिवस',
    },
    shortSummary: {
      te: 'ఒక నిర్దిష్ట కాలంలో ఆస్తి లేదా స్థలంపై జరిగిన అన్ని క్రయవిక్రయాలు మరియు బ్యాంకు తాకట్టుల వివరాలను చూపే చట్టబద్ధమైన రిజిస్ట్రేషన్ పత్రం.',
      en: 'Legal record of all registered transactions, sales, and mortgages associated with a property over a specified time period.',
      hi: 'किसी संपत्ति पर पिछले वर्षों में हुए सभी खरीद-बिक्री और बैंक बंधक का आधिकारिक रिकॉर्ड।',
    },
    simpleExplanation: {
      te: 'మీరు ఏదైనా ఇల్లు, స్థలం లేదా పొలం కొనేటప్పుడు లేదా బ్యాంకు లోన్ తీసుకునేటప్పుడు, ఆ ఆస్తిపై ఎలాంటి గొడవలు లేదా అప్పులు లేవని నిరూపించడానికి ఈ ఈసీ సర్టిఫికెట్ కావాలి.',
      en: 'When buying property or applying for a home/land loan, EC proves that the property is free from legal dues and mortgages.',
      hi: 'मकान या जमीन खरीदते समय या बैंक लोन लेते समय यह जांचने के लिए कि संपत्ति पर कोई पुराना कर्ज तो नहीं है, ईसी की जरूरत होती है।',
    },
    officialDescription: {
      te: 'ఆంధ్రప్రదేశ్ స్టాంపులు మరియు రిజిస్ట్రేషన్ల శాఖ ద్వారా నిర్దిష్ట సర్వే నంబర్ లేదా ప్లాట్ ఆధారంగా జారీ చేయబడే ఎన్‌కంబరెన్స్ సర్టిఫికెట్.',
      en: 'Encumbrance Certificate issued by the Sub-Registrar Office certifying transactions recorded on a registered property.',
      hi: 'उप-पंजीयक कार्यालय द्वारा जारी किया जाने वाला संपत्ति भार प्रमाण पत्र।',
    },
    whoIsItFor: {
      te: 'ఆస్తి కొనుగోలుదారులు, అమ్మకందారులు, మరియు బ్యాంక్ లోన్ దరఖాస్తుదారులు.',
      en: 'Property buyers, sellers, bank loan applicants, and land owners.',
      hi: 'जमीन/मकान खरीदार, विक्रेता और बैंक ऋण आवेदक।',
    },
    whatBenefitWillIGet: {
      te: 'గత 30 ఏళ్ల రిజిస్ట్రేషన్ లావాదేవీల పూర్తి చరిత్రతో కూడిన చట్టబద్ధమైన డాక్యుమెంట్.',
      en: 'Full certified transaction search history covering up to past 30 years.',
      hi: 'पिछले 30 वर्षों का प्रमाणित संपत्ति लेनदेन इतिहास।',
    },
    eligibilityCriteria: [
      {
        te: 'ఆస్తికి సంబంధించిన డాక్యుమెంట్ నంబర్ లేదా సర్వే నంబర్ లేదా హౌస్ నంబర్ ఉండాలి.',
        en: 'Must have registered document number, survey number, or plot/door number.',
        hi: 'पंजीकृत दस्तावेज संख्या या सर्वे नंबर/मकान नंबर होना चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'ఆస్తి రిజిస్ట్రేషన్ డాక్యుమెంట్ లేదా సర్వే నంబర్ వివరాలు',
        en: 'Property Registration Document / Survey details',
        hi: 'संपत्ति पंजीकरण दस्तावेज या सर्वे विवरण',
      },
      {
        te: 'దరఖాస్తుదారు ఆధార్ కార్డు',
        en: 'Aadhaar Card of Applicant',
        hi: 'आवेदक का आधार कार्ड',
      },
    ],
    whereCanIApply: {
      te: 'మీ సేవ కేంద్రం లేదా IGRS ఆంధ్రా పోర్టల్.',
      en: 'MeeSeva Center, Sub-Registrar Office, or AP IGRS Portal.',
      hi: 'मीसेवा केंद्र या एपी आईजीआरएस पोर्टल।',
    },
    applicationSteps: [
      {
        te: '1. సబ్ రిజిస్ట్రార్ కార్యాలయం (SRO) మరియు డాక్యుమెంట్ నంబర్ / సర్వే నంబర్ ఎంచుకోండి.',
        en: '1. Select SRO office and enter document/survey number.',
        hi: '1. उप-पंजीयक कार्यालय और दस्तावेज/सर्वे नंबर चुनें।',
      },
      {
        te: '2. ఎన్ని సంవత్సరాల రికార్డు కావాలో వ్యవధిని (Period) ఎంచుకోండి.',
        en: '2. Select the search period (e.g. 1983 to current date).',
        hi: '2. खोज की अवधि (जैसे 1983 से वर्तमान) चुनें।',
      },
      {
        te: '3. ఫీజు చెల్లించి డిజిటల్ సంతకంతో కూడిన ఈసీ డౌన్‌లోడ్ చేసుకోండి.',
        en: '3. Pay fee and download digitally signed EC certificate.',
        hi: '3. शुल्क का भुगतान करें और डिजिटल हस्ताक्षरित ईसी डाउनलोड करें।',
      },
    ],
    voiceNarration: {
      te: 'ఆస్తి లేదా భూమిపై ఎన్‌కంబరెన్స్ సర్టిఫికెట్ ఈసీ కోసం మీ సేవలో దరఖాస్తు చేసుకోవచ్చు. గత ముప్పై సంవత్సరాల లావాదేవీల వివరాలు తక్షణమే పొందవచ్చు.',
      en: 'Apply for Encumbrance Certificate EC on MeeSeva to check transaction and mortgage history of any property over the past thirty years.',
      hi: 'संपत्ति पर ईसी (भार प्रमाण पत्र) के लिए मीसेवा पर आवेदन करें और पिछले 30 वर्षों का कानूनी रिकॉर्ड देखें।',
    },
  },

  // 10. YSR Matsyakara Bharosa (Fishermen Welfare)
  {
    id: 'matsyakara_bharosa',
    name: {
      te: 'వైఎస్సార్ మత్స్యకార భరోసా (మత్స్యకారుల సహాయం)',
      en: 'YSR Matsyakara Bharosa (Fishermen Relief Scheme)',
      hi: 'वाईएसआर मत्स्यकार भरोसा (मछुआरों के लिए राहत योजना)',
    },
    category: 'financial',
    department: 'agriculture',
    targetAudience: ['worker', 'rural'],
    isScheme: true,
    badge: {
      te: 'మత్స్యకార సంక్షేమం',
      en: 'Fishermen Welfare',
      hi: 'मछुआरा कल्याण',
    },
    benefitAmount: {
      te: 'వేట నిషేధ సమయంలో ₹10,000 ఆర్థిక సాయం & డీజిల్‌పై ₹9 సబ్సిడీ',
      en: '₹10,000 relief during fishing ban & ₹9/L diesel subsidy',
      hi: 'मत्स्य शिकार प्रतिबंध पर ₹10,000 और डीजल पर ₹9/लीटर सब्सिडी',
    },
    fee: 0,
    processingTime: {
      te: 'వేట నిషేధ సమయంలో జమ',
      en: 'Disbursed during marine ban season',
      hi: 'प्रतिबंध सत्र में सीधे बैंक खाते में',
    },
    shortSummary: {
      te: 'సముద్రంలో చేపల వేట నిషేధ కాలంలో (ఏప్రిల్ 15 నుండి జూన్ 14 వరకు) మత్స్యకార కుటుంబాలకు ప్రభుత్వం ₹10,000 ఆర్థిక సహాయం అందిస్తుంది.',
      en: 'Government provides ₹10,000 financial relief to marine fishermen families during the 61-day annual fishing ban period.',
      hi: 'समुद्री मछली पकड़ने पर 61 दिनों के वार्षिक प्रतिबंध के दौरान मछुआरा परिवारों को ₹10,000 की वित्तीय सहायता।',
    },
    simpleExplanation: {
      te: 'సముద్రంలో వేట నిషేధం ఉన్న రోజుల్లో పడవలు నడవకపోతే మత్స్యకారుల కుటుంబాలు ఇబ్బంది పడకుండా ప్రభుత్వం ₹10,000 నేరుగా బ్యాంక్ ఖాతాలో వేస్తుంది. అలాగే వేట పడవలకు డీజిల్ సబ్సిడీ కూడా ఇస్తుంది.',
      en: 'During the 2-month sea fishing ban period, government gives ₹10,000 direct cash assistance to fishermen families to support their livelihoods.',
      hi: 'समुद्र में मछली पकड़ने पर रोक के 2 महीनों में मछुआरा परिवारों को गुजारे के लिए ₹10,000 सीधे बैंक खाते में दिए जाते हैं।',
    },
    officialDescription: {
      te: 'సముద్ర మత్స్యకార కుటుంబాలకు జీవన భృతి కల్పించేందుకు మరియు ప్రమాదవశాత్తు మరణించిన మత్స్యకారుల కుటుంబాలకు ₹10 లక్షల ఎక్స్‌గ్రేషియా పథకం.',
      en: 'Livelihood support scheme for marine and inland fishermen including diesel subsidy and ₹10 Lakh accidental death insurance.',
      hi: 'मछुआरों की आजीविका सुरक्षा और आकस्मिक मृत्यु पर ₹10 लाख की अनुग्रह राशि योजना।',
    },
    whoIsItFor: {
      te: 'మోటరైజ్డ్ మరియు నాన్-మోటరైజ్డ్ బోట్ల ద్వారా సముద్ర వేట చేసే మత్స్యకార కుటుంబాలు.',
      en: 'Registered marine fishermen operating motorized and traditional fishing crafts in AP coastal districts.',
      hi: 'तटीय जिलों के पंजीकृत मछुआरा परिवार।',
    },
    whatBenefitWillIGet: {
      te: 'వేట నిషేధ సహాయం ₹10,000 మరియు లీటర్ డీజిల్‌పై ₹9 సబ్సిడీ నేరుగా స్మార్ట్ కార్డు ద్వారా.',
      en: '₹10,000 annual cash relief + ₹9 per liter subsidized diesel for registered boats.',
      hi: '₹10,000 की वार्षिक नकद सहायता + डीजल पर ₹9 प्रति लीटर की छूट।',
    },
    eligibilityCriteria: [
      {
        te: 'మత్స్యశాఖ గుర్తింపు కార్డు (Fisheries Biometric ID) మరియు బోట్ రిజిస్ట్రేషన్ ఉండాలి.',
        en: 'Must have registered fishing craft and Fisheries Department Biometric ID.',
        hi: 'मत्स्य विभाग का बायोमेट्रिक कार्ड और नाव पंजीकरण होना चाहिए।',
      },
    ],
    documentsRequired: [
      {
        te: 'మత్స్యశాఖ ఐడీ కార్డు మరియు బోట్ రిజిస్ట్రేషన్ సర్టిఫికెట్',
        en: 'Fisheries Biometric Card & Boat Registration Certificate',
        hi: 'मत्स्य विभाग पहचान पत्र और नाव पंजीकरण',
      },
      {
        te: 'ఆధార్ కార్డు మరియు బ్యాంక్ పాస్ బుక్',
        en: 'Aadhaar Card and Bank Account details',
        hi: 'आधार कार्ड और बैंक खाता',
      },
    ],
    whereCanIApply: {
      te: 'గ్రామ మత్స్య సహాయకుడు (Fisheries Assistant) లేదా గ్రామ సచివాలయం.',
      en: 'Village Fisheries Assistant at Coastal Secretariats or MeeSeva.',
      hi: 'ग्राम मत्स्य सहायक या ग्राम सचिवालय।',
    },
    applicationSteps: [
      {
        te: '1. గ్రామ సచివాలయంలో మత్స్యకార వివరాల నమోదు.',
        en: '1. Register details at Village Secretariat.',
        hi: '1. ग्राम सचिवालय में पंजीकरण कराएं।',
      },
      {
        te: '2. బోట్ మరియు వేట లైసెన్స్ పరిశీలన.',
        en: '2. Verification of boat license by Fisheries Inspector.',
        hi: '2. नाव लाइसेंस का सत्यापन।',
      },
      {
        te: '3. నిషేధ కాలం ప్రారంభం కాగానే బ్యాంక్ ఖాతాలో ₹10,000 జమ.',
        en: '3. Direct DBT transfer at the onset of ban season.',
        hi: '3. प्रतिबंध सत्र शुरू होते ही सीधे बैंक में राशि पहुंचेगी।',
      },
    ],
    voiceNarration: {
      te: 'వైఎస్సార్ మత్స్యకార భరోసా ద్వారా సముద్ర వేట నిషేధ సమయంలో మత్స్యకారులకు ప్రభుత్వం పది వేల రూపాయల ఆర్థిక సహాయం అందిస్తుంది.',
      en: 'Under YSR Matsyakara Bharosa, eligible fishermen receive ten thousand rupees direct financial relief during the annual fishing ban period.',
      hi: 'वाईएसआर मत्स्यकार भरोसा के तहत मछली पकड़ने पर रोक के समय मछुआरों को ₹10,000 की वित्तीय सहायता मिलती है।',
    },
  },

  // 11. YSR Vahana Mitra (Auto & Taxi Drivers)
  {
    id: 'vahana_mitra',
    name: {
      te: 'వైఎస్సార్ వాహన మిత్ర (ఆటో, టాక్సీ డ్రైవర్ల సహాయం)',
      en: 'YSR Vahana Mitra (Auto & Taxi Drivers Relief)',
      hi: 'वाईएसआर वाहन मित्र (ऑटो व टैक्सी चालकों के लिए योजना)',
    },
    category: 'financial',
    department: 'municipal_admin',
    targetAudience: ['worker', 'general'],
    isScheme: true,
    badge: {
      te: 'రవాణా సంక్షేమం',
      en: 'Transport Welfare',
      hi: 'परिवहन कल्याण',
    },
    benefitAmount: {
      te: 'సంవత్సరానికి ₹10,000 ఫిట్‌నెస్, ఇన్సూరెన్స్ మరియు రిపేర్ ఖర్చుల కోసం',
      en: '₹10,000 / year for vehicle insurance & fitness maintenance',
      hi: 'वाहन बीमा और फिटनेस के लिए ₹10,000 / वर्ष',
    },
    fee: 0,
    processingTime: {
      te: 'వార్షిక షెడ్యూల్ ప్రకారం జమ',
      en: 'Disbursed as per annual schedule',
      hi: 'वार्षिक कार्यक्रम के अनुसार',
    },
    shortSummary: {
      te: 'స్వంతంగా ఆటో, ట్యాక్సీ, మ్యాక్సీ క్యాబ్ నడుపుకునే డ్రైవర్లకు ఇన్సూరెన్స్, ఫిట్‌నెస్ మరియు వాహన మరమ్మతుల కోసం ఏటా ₹10,000 నగదు సహాయం.',
      en: 'Annual ₹10,000 grant to self-employed Auto Rickshaw, Taxi, and Maxi Cab driver-owners for vehicle insurance, fitness, and repairs.',
      hi: 'स्वयं का ऑटो, टैक्सी या कैब चलाने वाले चालकों को बीमा, फिटनेस और मरम्मत के लिए ₹10,000 प्रति वर्ष।',
    },
    simpleExplanation: {
      te: 'మీకు స్వంత ఆటో లేదా ట్యాక్సీ ఉండి మీరే డ్రైవర్ అయితే, మీ వాహన ఇన్సూరెన్స్ మరియు ఫిట్‌నెస్ సర్టిఫికెట్ ఖర్చుల కోసం ప్రభుత్వం ఏటా ₹10,000 ఉచితంగా ఇస్తుంది.',
      en: 'If you own and drive your own auto-rickshaw or taxi, the government gives you ₹10,000 every year to cover your vehicle insurance and maintenance costs.',
      hi: 'यदि आपके पास अपना ऑटो या टैक्सी है और आप स्वयं चलाते हैं, तो बीमा और फिटनेस खर्च के लिए सरकार हर साल ₹10,000 देती है।',
    },
    officialDescription: {
      te: 'రవాణా రంగాన్ని ఆదుకునేందుకు ఆంధ్రప్రదేశ్ ప్రభుత్వం స్వయం ఉపాధి పొందుతున్న ఆటో, ట్యాక్సీ యజమాని-డ్రైవర్లకు ఆర్థిక సహాయాన్ని అందజేస్తుంది.',
      en: 'Financial relief scheme for self-employed auto, taxi, and maxi-cab driver-owners in Andhra Pradesh.',
      hi: 'आंध्र प्रदेश में स्वरोजगार करने वाले ऑटो और टैक्सी चालक-स्वामियों के लिए वार्षिक वित्तीय सहायता योजना।',
    },
    whoIsItFor: {
      te: 'స్వంత ఆటో రిక్షా, ట్యాక్సీ, మ్యాక్సీ క్యాబ్ ఉన్న యజమాని-డ్రైవర్లు.',
      en: 'Owner-cum-drivers of Auto Rickshaws, Motor Cabs, and Maxi Cabs.',
      hi: 'ऑटो रिक्शा और टैक्सी के चालक-मालिक।',
    },
    whatBenefitWillIGet: {
      te: 'ఏటా ₹10,000 నేరుగా బ్యాంక్ ఖాతాలో జమ.',
      en: 'Direct bank transfer of ₹10,000 per year.',
      hi: 'सालाना ₹10,000 सीधे बैंक खाते में।',
    },
    eligibilityCriteria: [
      {
        te: 'వాహనం దరఖాస్తుదారు పేరు మీద రిజిస్టర్ అయి ఉండాలి మరియు చెల్లుబాటు అయ్యే డ్రైవింగ్ లైసెన్స్ ఉండాలి.',
        en: 'Vehicle RC must be registered in applicant’s name with valid driving license.',
        hi: 'वाहन आरसी आवेदक के नाम होनी चाहिए और वैध ड्राइविंग लाइसेंस होना चाहिए।',
      },
      {
        te: 'తెల్ల రేషన్ కార్డు / బియ్యం కార్డు కలిగి ఉండాలి.',
        en: 'Must possess a valid White Ration Card / Rice Card.',
        hi: 'सफेद राशन/चावल कार्ड होना आवश्यक है।',
      },
    ],
    documentsRequired: [
      {
        te: 'వాహన రిజిస్ట్రేషన్ సర్టిఫికెట్ (RC) మరియు డ్రైవింగ్ లైసెన్స్',
        en: 'Vehicle RC Copy and Driving License',
        hi: 'वाहन आरसी और ड्राइविंग लाइसेंस',
      },
      {
        te: 'ఆధార్ కార్డు మరియు బ్యాంక్ పాస్ బుక్',
        en: 'Aadhaar Card and Aadhaar-linked Bank Account',
        hi: 'आधार कार्ड और बैंक पासबुक',
      },
    ],
    whereCanIApply: {
      te: 'గ్రామ/వార్డు సచివాలయం లేదా మీ సేవ పోర్టల్.',
      en: 'Village/Ward Secretariat, MeeSeva Portal, or Transport Office.',
      hi: 'ग्राम/वार्ड सचिवालय या मीसेवा पोर्टल।',
    },
    applicationSteps: [
      {
        te: '1. ఆర్‌సీ నంబర్ మరియు డ్రైవింగ్ లైసెన్స్ వివరాలు నమోదు చేయండి.',
        en: '1. Enter RC number and Driving License details online.',
        hi: '1. आरसी और ड्राइविंग लाइसेंस का विवरण दर्ज करें।',
      },
      {
        te: '2. రవాణా శాఖ (RTO) ద్వారా వాహన యాజమాన్య పరిశీలన.',
        en: '2. Verification of vehicle ownership by Transport Department.',
        hi: '2. परिवहन विभाग द्वारा सत्यापन।',
      },
      {
        te: '3. ఆమోదం పొందిన తర్వాత బ్యాంక్ ఖాతాలో ₹10,000 జమ.',
        en: '3. Direct DBT transfer into bank account.',
        hi: '3. सीधे बैंक खाते में ₹10,000 की राशि प्राप्त करें।',
      },
    ],
    voiceNarration: {
      te: 'వైఎస్సార్ వాహన మిత్ర ద్వారా స్వంత ఆటో మరియు ట్యాక్సీ డ్రైవర్లకు ప్రభుత్వం సంవత్సరానికి పది వేల రూపాయల ఆర్థిక సహాయం అందిస్తుంది.',
      en: 'Under YSR Vahana Mitra, self-employed auto and taxi driver-owners receive ten thousand rupees per year for vehicle maintenance and insurance.',
      hi: 'वाईएसआर वाहन मित्र योजना के तहत ऑटो और टैक्सी चालकों को सालाना ₹10,000 की सरकारी सहायता मिलती है।',
    },
  },

  // 12. AP Ration Card / Rice Card (Service)
  {
    id: 'rice_card',
    name: {
      te: 'కొత్త బియ్యం కార్డు / మార్పులు (AP Rice Card / Ration Card)',
      en: 'AP Rice Card / Ration Card Services (Civil Supplies)',
      hi: 'आंध्र प्रदेश चावल कार्ड / राशन कार्ड सेवाएं',
    },
    category: 'certificates',
    department: 'civil_supplies',
    targetAudience: ['family', 'general', 'rural', 'senior', 'farmer', 'worker'],
    isScheme: false,
    badge: {
      te: 'పౌర సరఫరాలు',
      en: 'Civil Supplies',
      hi: 'नागरिक आपूर्ति',
    },
    benefitAmount: {
      te: 'ప్రతినెల ఉచిత నాణ్యమైన బియ్యం, సరుకులు మరియు అన్ని సంక్షేమ పథకాలకు ముఖ్యమైన గుర్తింపు',
      en: 'Monthly subsidized food grains and key document for all welfare schemes',
      hi: 'मासिक मुफ्त खाद्यान्न और सभी कल्याणकारी योजनाओं के लिए मुख्य दस्तावेज',
    },
    fee: 35,
    processingTime: {
      te: '7 రోజులలో డోర్ డెలివరీ',
      en: 'Delivered in 7 Days at Doorstep',
      hi: '7 दिनों में घर पर डिलीवरी',
    },
    shortSummary: {
      te: 'కొత్త బియ్యం కార్డు దరఖాస్తు, కుటుంబ సభ్యుల చేరిక, తొలగింపు, చిరునామా మార్పు మరియు పాత రేషన్ కార్డు స్థానంలో స్మార్ట్ కార్డు పొందడం.',
      en: 'Apply for New AP Rice Card, member addition, deletion, address change, and digital QR ration card services.',
      hi: 'नया चावल कार्ड आवेदन, सदस्य जोड़ना/हटाना, पता परिवर्तन और स्मार्ट राशन कार्ड प्राप्त करना।',
    },
    simpleExplanation: {
      te: 'మీ ఇంట్లో కొత్తగా పెళ్లి అయినవారిని చేర్చాలన్నా లేదా కొత్తగా రేషన్ కార్డు కావాలన్నా కేవలం 7 రోజుల్లో మీ సేవ లేదా సచివాలయం ద్వారా మీ ఇంటి వద్దకే బియ్యం కార్డు వస్తుంది.',
      en: 'Apply for a new Rice Card or add/remove family members. The verified digital card is delivered to your home within 7 days.',
      hi: 'नया राशन कार्ड बनवाने या परिवार के नए सदस्यों का नाम जुड़वाने के लिए आवेदन करें। 7 दिनों में कार्ड घर पर मिलेगा।',
    },
    officialDescription: {
      te: 'ఆంధ్రప్రదేశ్ పౌర సరఫరాల శాఖ ద్వారా అర్హులైన పేద కుటుంబాలకు ఆహార భద్రత మరియు సబ్సిడీ సరుకులు అందించడానికి జారీ చేయబడే అధికారిక బియ్యం కార్డు.',
      en: 'Statutory food security card issued by AP Civil Supplies Department enabling monthly PDS door-delivery of fortified rice and essential commodities.',
      hi: 'आंध्र प्रदेश नागरिक आपूर्ति विभाग द्वारा खाद्य सुरक्षा के लिए जारी किया जाने वाला आधिकारिक चावल कार्ड।',
    },
    whoIsItFor: {
      te: 'ఆంధ్రప్రదేశ్ నివాసితులైన అర్హులైన పేద మరియు మధ్యతరగతి కుటుంబాలు.',
      en: 'Eligible families residing in Andhra Pradesh with annual income within prescribed limits.',
      hi: 'आंध्र प्रदेश के सभी पात्र परिवार।',
    },
    whatBenefitWillIGet: {
      te: 'ప్రతినెలా ఇంటి వద్దకే ఉచిత నాణ్యమైన పోషక బియ్యం మరియు అన్ని ప్రభుత్వ పథకాలకు ప్రధాన అర్హత.',
      en: 'Monthly doorstep delivery of quality sortex rice + primary eligibility gateway for all AP welfare schemes.',
      hi: 'हर महीने घर पर राशन वितरण और सभी सरकारी योजनाओं के लिए प्रमुख पात्रता।',
    },
    eligibilityCriteria: [
      {
        te: 'గ్రామీణ ప్రాంతాల్లో వార్షిక ఆదాయం ₹1,20,000, పట్టణ ప్రాంతాల్లో ₹1,44,000 లోపు ఉండాలి.',
        en: 'Annual income under ₹1,20,000 (Rural) and ₹1,44,000 (Urban).',
        hi: 'ग्रामीण में आय ₹1.2 लाख और शहरी में ₹1.44 लाख से कम हो।',
      },
      {
        te: 'కుటుంబంలో ఎవరూ 4 చక్రాల వాహనం (ట్యాక్సీ/ట్రాక్టర్ మినహా) లేదా ప్రభుత్వ ఉద్యోగం కలిగి ఉండరాదు.',
        en: 'No four-wheeler (except commercial taxi/tractor) and no government employee in family.',
        hi: 'परिवार में कोई सरकारी कर्मचारी या चार पहिया वाहन (टैक्सी/ट्रैक्टर छोड़कर) न हो।',
      },
    ],
    documentsRequired: [
      {
        te: 'కుటుంబ సభ్యులందరి ఆధార్ కార్డులు',
        en: 'Aadhaar Cards of all family members',
        hi: 'परिवार के सभी सदस्यों का आधार कार्ड',
      },
      {
        te: 'కరెంట్ బిల్లు లేదా నివాస ధ్రువీకరణ',
        en: 'Electricity Bill or House Tax receipt',
        hi: 'बिजली का बिल या गृह कर रसीद',
      },
    ],
    whereCanIApply: {
      te: 'గ్రామ/వార్డు సచివాలయం లేదా మీ సేవ కేంద్రం.',
      en: 'Village/Ward Secretariat or MeeSeva Center.',
      hi: 'ग्राम/वार्ड सचिवालय या मीसेवा केंद्र।',
    },
    applicationSteps: [
      {
        te: '1. కుటుంబ సభ్యుల ఆధార్ నంబర్లతో ఆన్‌లైన్ దరఖాస్తు నమోదు.',
        en: '1. Register online application with Aadhaar of all members.',
        hi: '1. सभी सदस्यों के आधार नंबर से ऑनलाइन आवेदन करें।',
      },
      {
        te: '2. గ్రామ సచివాలయ సంక్షేమ సహాయకుడి క్షేత్ర పరిశీలన.',
        en: '2. Verification by Village Secretariat Welfare Assistant.',
        hi: '2. ग्राम सचिवालय द्वारा घर-घर सत्यापन।',
      },
      {
        te: '3. తహసీల్దార్ ఆమోదం పొందిన తర్వాత 7 రోజుల్లో కొత్త బియ్యం కార్డు జారీ.',
        en: '3. Instant digital card generated and physical card delivered in 7 days.',
        hi: '3. 7 दिनों में नया डिजिटल चावल कार्ड जारी।',
      },
    ],
    voiceNarration: {
      te: 'కొత్త బియ్యం కార్డు కోసం లేదా పేర్లు మార్పుల కోసం మీ సేవలో దరఖాస్తు చేయండి. ఏడు రోజులలో పరిశీలన పూర్తయి మీ ఇంటి వద్దకే కార్డు డెలివరీ చేయబడుతుంది.',
      en: 'Apply for New Rice Card or member updates on MeeSeva. Following verification, the new card is delivered to your doorstep within seven days.',
      hi: 'नए चावल कार्ड या नाम जुड़वाने के लिए मीसेवा पर आवेदन करें। 7 दिनों में कार्ड घर पर मिलेगा।',
    },
  },
];
