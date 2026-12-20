
import { useEffect } from 'react'
import {
  ArrowRight, Bell, CloudSun, Leaf, MapPin,
  ShieldCheck, Sprout, Languages,
} from 'lucide-react'
import { useFarmFlow, type Language } from '../context/FarmFlowContext'

type Navigate = (path: string, replace?: boolean) => void

const copy = {
  English: {
    nav: ['About', 'Features', 'How it works', 'Choose language', 'Get started'],
    eyebrow: 'WINTER CROP PROTECTION PLATFORM',
    hero: ['Protect your crops.', 'Prepare for winter.'],
    intro: 'Winter Crop Shield helps farmers prepare for cold waves, frost and fog-related crop risks with local weather insights, crop health assessment and practical guidance.',
    protect: 'Protect your farm', explore: 'Explore the solution',
    location: "Designed around your farm's location and crop",
    snapshot: 'FARM WEATHER SNAPSHOT', monitoring: 'Weather monitoring',
    forecast: 'Local forecast', metrics: 'Temperature · Humidity · Wind',
    frost: 'Frost risk', risk: 'Risk assessment', health: 'Crop health',
    photo: 'Photo assessment', prepared: 'Be prepared',
    informed: 'Make informed farm decisions',
    problems: [['Cold waves', 'Sudden temperature drops'], ['Ground frost', 'Potential crop damage'], ['Dense fog', 'Conditions that may favour some diseases']],
    aboutEyebrow: 'THE CHALLENGE & OUR APPROACH',
    aboutTitle: 'Helping farmers stay one step ahead of winter risks.',
    problemTitle: 'The problem',
    problem: 'During winter, smallholder farmers growing Rabi crops can face sudden cold waves, overnight frost and persistent fog. General weather forecasts may not provide enough farm-specific context, while early crop health concerns can be difficult to assess.',
    solutionTitle: 'Our approach',
    solution: 'Winter Crop Shield brings together location-based weather forecasts, estimated crop risk indicators, photo-based crop assessment and practical advisory guidance in one accessible web platform.',
    featuresEyebrow: 'WHAT THE PLATFORM OFFERS',
    featuresTitle: 'One platform. Four useful capabilities.',
    featuresIntro: 'Information and tools to help farmers understand and respond to winter crop risks.',
    features: [
      ['Hyperlocal Weather & Risk', 'Understand upcoming cold waves, frost conditions, humidity and weather-related crop risks for your farm location.'],
      ['Crop Health Assessment', 'Submit a crop leaf photo to support the identification and assessment of possible crop health concerns.'],
      ['Practical Action Plans', 'Get actionable guidance based on your crop, growth stage and weather risk conditions.'],
      ['Risk Alerts & History', 'Access your farm risk information and review available alerts and activity history.'],
    ],
    howEyebrow: 'SIMPLE FARMER WORKFLOW',
    howTitle: 'Get started in four steps.',
    steps: [
      ['Register your farm', 'Add your location, crop, field size and crop growth stage.'],
      ['Check weather risks', 'View local forecasts and estimated frost and disease-weather risks.'],
      ['Assess crop health', 'Upload a leaf photograph for a crop health assessment.'],
      ['Get an action plan', 'Review practical recommendations and available alerts.'],
    ],
    setup: 'Set up your farm',
    finalEyebrow: 'START WITH YOUR FARM',
    finalTitle: 'Be informed. Be prepared. Protect your harvest.',
    finalIntro: 'Set up your farm to explore the Winter Crop Shield workflow.',
    start: 'Get started',
    footer: 'Weather-based risk information supports decision-making and does not replace expert agricultural diagnosis.',
  },
  Hindi: {
    nav: ['परिचय', 'विशेषताएँ', 'यह कैसे काम करता है', 'भाषा चुनें', 'शुरू करें'],
    eyebrow: 'सर्दियों में फसल सुरक्षा मंच',
    hero: ['अपनी फसल सुरक्षित रखें।', 'सर्दियों के लिए तैयार रहें।'],
    intro: 'विंटर क्रॉप शील्ड स्थानीय मौसम की जानकारी, फसल स्वास्थ्य आकलन और उपयोगी सलाह देकर किसानों को शीतलहर, पाले और कोहरे से जुड़े जोखिमों के लिए तैयार रहने में मदद करता है।',
    protect: 'अपने खेत की सुरक्षा करें', explore: 'समाधान देखें',
    location: 'आपके खेत के स्थान और फसल को ध्यान में रखकर बनाया गया',
    snapshot: 'खेत के मौसम की जानकारी', monitoring: 'मौसम की निगरानी',
    forecast: 'स्थानीय पूर्वानुमान', metrics: 'तापमान · आर्द्रता · हवा',
    frost: 'पाले का जोखिम', risk: 'जोखिम आकलन', health: 'फसल का स्वास्थ्य',
    photo: 'फोटो से आकलन', prepared: 'तैयार रहें',
    informed: 'सोच-समझकर खेती के निर्णय लें',
    problems: [['शीतलहर', 'तापमान में अचानक गिरावट'], ['जमीन पर पाला', 'फसल को संभावित नुकसान'], ['घना कोहरा', 'कुछ रोगों के अनुकूल परिस्थितियाँ']],
    aboutEyebrow: 'चुनौती और हमारा तरीका',
    aboutTitle: 'किसानों को सर्दियों के जोखिमों से पहले तैयार रहने में मदद।',
    problemTitle: 'समस्या',
    problem: 'सर्दियों में रबी फसल उगाने वाले छोटे किसान अचानक शीतलहर, रात के पाले और लगातार कोहरे का सामना कर सकते हैं। सामान्य मौसम पूर्वानुमान खेत की स्थानीय स्थिति की पूरी जानकारी नहीं देते, और फसल की शुरुआती समस्याओं का आकलन करना कठिन हो सकता है।',
    solutionTitle: 'हमारा समाधान',
    solution: 'विंटर क्रॉप शील्ड स्थान-आधारित मौसम पूर्वानुमान, अनुमानित फसल जोखिम संकेतक, फोटो-आधारित फसल आकलन और उपयोगी सलाह को एक आसान वेब प्लेटफ़ॉर्म पर उपलब्ध कराता है।',
    featuresEyebrow: 'इस प्लेटफ़ॉर्म की सुविधाएँ',
    featuresTitle: 'एक मंच। चार उपयोगी सुविधाएँ।',
    featuresIntro: 'किसानों को सर्दियों के फसल जोखिम समझने और उनका सामना करने में मदद करने वाली जानकारी और उपकरण।',
    features: [
      ['स्थानीय मौसम और जोखिम', 'अपने खेत के स्थान के अनुसार शीतलहर, पाले, नमी और मौसम से जुड़े फसल जोखिम समझें।'],
      ['फसल स्वास्थ्य आकलन', 'फसल की पत्तियों की तस्वीर भेजें, जिससे संभावित स्वास्थ्य समस्याओं की पहचान और जाँच में मदद मिले।'],
      ['उपयोगी कार्य योजनाएँ', 'अपनी फसल, उसकी अवस्था और मौसम के जोखिम के आधार पर उपयोगी सलाह पाएँ।'],
      ['जोखिम अलर्ट और इतिहास', 'अपने खेत के जोखिम की जानकारी देखें और उपलब्ध अलर्ट तथा गतिविधियों का इतिहास जाँचें।'],
    ],
    howEyebrow: 'किसानों के लिए आसान प्रक्रिया',
    howTitle: 'चार चरणों में शुरुआत करें।',
    steps: [
      ['अपने खेत का पंजीकरण करें', 'अपना स्थान, फसल, खेत का आकार और फसल की अवस्था दर्ज करें।'],
      ['मौसम के जोखिम देखें', 'स्थानीय पूर्वानुमान तथा पाले और रोग-अनुकूल मौसम के अनुमानित जोखिम देखें।'],
      ['फसल स्वास्थ्य जाँचें', 'फसल के स्वास्थ्य आकलन के लिए पत्ती की तस्वीर अपलोड करें।'],
      ['कार्य योजना पाएँ', 'उपयोगी सुझाव और उपलब्ध अलर्ट देखें।'],
    ],
    setup: 'अपने खेत की जानकारी दें',
    finalEyebrow: 'अपने खेत से शुरुआत करें',
    finalTitle: 'जानकारी रखें। तैयार रहें। अपनी फसल बचाएँ।',
    finalIntro: 'विंटर क्रॉप शील्ड की सुविधाएँ देखने के लिए अपने खेत का विवरण दर्ज करें।',
    start: 'शुरू करें',
    footer: 'मौसम-आधारित जोखिम की जानकारी निर्णय लेने में सहायक है; यह कृषि विशेषज्ञ की जाँच का विकल्प नहीं है।',
  },
  Telugu: {
    nav: ['మా గురించి', 'ఫీచర్లు', 'ఎలా పనిచేస్తుంది', 'భాషను ఎంచుకోండి', 'ప్రారంభించండి'],
    eyebrow: 'శీతాకాల పంటల రక్షణ వేదిక',
    hero: ['మీ పంటలను కాపాడండి.', 'శీతాకాలానికి సిద్ధంగా ఉండండి.'],
    intro: 'స్థానిక వాతావరణ సమాచారం, పంట ఆరోగ్య అంచనా మరియు ఉపయోగకరమైన సూచనలతో చలిగాలులు, మంచు మరియు పొగమంచు వల్ల కలిగే పంట ప్రమాదాలకు రైతులు సిద్ధం కావడానికి వింటర్ క్రాప్ షీల్డ్ సహాయపడుతుంది.',
    protect: 'మీ పొలాన్ని రక్షించండి', explore: 'పరిష్కారాన్ని చూడండి',
    location: 'మీ పొలం స్థానం మరియు పంటను దృష్టిలో ఉంచుకొని రూపొందించబడింది',
    snapshot: 'పొలం వాతావరణ సమాచారం', monitoring: 'వాతావరణ పర్యవేక్షణ',
    forecast: 'స్థానిక వాతావరణ అంచనా', metrics: 'ఉష్ణోగ్రత · తేమ · గాలి',
    frost: 'మంచు ప్రమాదం', risk: 'ప్రమాద అంచనా', health: 'పంట ఆరోగ్యం',
    photo: 'ఫోటో ఆధారిత అంచనా', prepared: 'సిద్ధంగా ఉండండి',
    informed: 'సమాచారంతో కూడిన వ్యవసాయ నిర్ణయాలు తీసుకోండి',
    problems: [['చలిగాలులు', 'ఉష్ణోగ్రత అకస్మాత్తుగా తగ్గడం'], ['నేలపై మంచు', 'పంటకు సంభవించే నష్టం'], ['దట్టమైన పొగమంచు', 'కొన్ని వ్యాధులకు అనుకూల పరిస్థితులు']],
    aboutEyebrow: 'సవాలు మరియు మా విధానం',
    aboutTitle: 'శీతాకాలపు ప్రమాదాలను ముందుగానే ఎదుర్కొనేందుకు రైతులకు సహాయం.',
    problemTitle: 'సమస్య',
    problem: 'శీతాకాలంలో రబీ పంటలు పండించే చిన్న రైతులు అకస్మాత్తుగా వచ్చే చలిగాలులు, రాత్రిపూట మంచు మరియు ఎక్కువసేపు ఉండే పొగమంచును ఎదుర్కొంటారు. సాధారణ వాతావరణ అంచనాలు ప్రతి పొలానికి సంబంధించిన వివరాలను అందించకపోవచ్చు; పంట ఆరోగ్య సమస్యలను ప్రారంభ దశలో గుర్తించడం కూడా కష్టమవుతుంది.',
    solutionTitle: 'మా పరిష్కారం',
    solution: 'వింటర్ క్రాప్ షీల్డ్ స్థానిక వాతావరణ అంచనాలు, పంట ప్రమాద సూచికలు, ఫోటో ఆధారిత పంట ఆరోగ్య అంచనా మరియు ఆచరణాత్మక సూచనలను ఒకే సులభమైన వెబ్ వేదికలో అందిస్తుంది.',
    featuresEyebrow: 'ఈ వేదిక అందించే సేవలు',
    featuresTitle: 'ఒక వేదిక. నాలుగు ఉపయోగకరమైన సేవలు.',
    featuresIntro: 'శీతాకాలపు పంట ప్రమాదాలను అర్థం చేసుకొని ఎదుర్కోవడానికి రైతులకు ఉపయోగపడే సమాచారం మరియు సాధనాలు.',
    features: [
      ['స్థానిక వాతావరణం మరియు ప్రమాదం', 'మీ పొలం ప్రాంతానికి సంబంధించిన చలిగాలులు, మంచు, తేమ మరియు వాతావరణ సంబంధిత పంట ప్రమాదాలను తెలుసుకోండి.'],
      ['పంట ఆరోగ్య అంచనా', 'పంట ఆకుల ఫోటోను పంపి, పంట ఆరోగ్య సమస్యలను గుర్తించడానికి మరియు అంచనా వేయడానికి సహాయం పొందండి.'],
      ['ఆచరణాత్మక కార్యాచరణ ప్రణాళికలు', 'మీ పంట, పెరుగుదల దశ మరియు వాతావరణ ప్రమాదాల ఆధారంగా ఉపయోగకరమైన సూచనలు పొందండి.'],
      ['ప్రమాద హెచ్చరికలు మరియు చరిత్ర', 'మీ పొలం ప్రమాద సమాచారాన్ని చూడండి; అందుబాటులో ఉన్న హెచ్చరికలు మరియు కార్యకలాపాల చరిత్రను పరిశీలించండి.'],
    ],
    howEyebrow: 'రైతులకు సులభమైన విధానం',
    howTitle: 'నాలుగు దశల్లో ప్రారంభించండి.',
    steps: [
      ['మీ పొలాన్ని నమోదు చేయండి', 'మీ ప్రాంతం, పంట, పొలం విస్తీర్ణం మరియు పంట పెరుగుదల దశను నమోదు చేయండి.'],
      ['వాతావరణ ప్రమాదాలను చూడండి', 'స్థానిక అంచనాలు, మంచు మరియు వ్యాధులకు అనుకూల వాతావరణ ప్రమాదాలను పరిశీలించండి.'],
      ['పంట ఆరోగ్యాన్ని అంచనా వేయండి', 'పంట ఆరోగ్య అంచనా కోసం ఆకు ఫోటోను అప్‌లోడ్ చేయండి.'],
      ['కార్యాచరణ ప్రణాళిక పొందండి', 'ఆచరణాత్మక సూచనలు మరియు అందుబాటులో ఉన్న హెచ్చరికలను చూడండి.'],
    ],
    setup: 'మీ పొలం వివరాలను నమోదు చేయండి',
    finalEyebrow: 'మీ పొలంతో ప్రారంభించండి',
    finalTitle: 'తెలుసుకోండి. సిద్ధంగా ఉండండి. మీ పంటను కాపాడండి.',
    finalIntro: 'వింటర్ క్రాప్ షీల్డ్ విధానాన్ని తెలుసుకోవడానికి మీ పొలం వివరాలను నమోదు చేయండి.',
    start: 'ప్రారంభించండి',
    footer: 'వాతావరణ ఆధారిత ప్రమాద సమాచారం నిర్ణయాలు తీసుకోవడంలో సహాయపడుతుంది; ఇది వ్యవసాయ నిపుణుల నిర్ధారణకు ప్రత్యామ్నాయం కాదు.',
  },
  Marathi: {
    nav: ['माहिती', 'वैशिष्ट्ये', 'हे कसे कार्य करते', 'भाषा निवडा', 'सुरू करा'],
    eyebrow: 'हिवाळी पीक संरक्षण मंच',
    hero: ['तुमची पिके सुरक्षित ठेवा.', 'हिवाळ्यासाठी तयार राहा.'],
    intro: 'स्थानिक हवामानाची माहिती, पीक आरोग्याचे मूल्यांकन आणि उपयुक्त मार्गदर्शन देऊन विंटर क्रॉप शील्ड शीतलहरी, दव आणि धुक्यामुळे होणाऱ्या पीक जोखमींसाठी शेतकऱ्यांना तयार राहण्यास मदत करते.',
    protect: 'तुमच्या शेताचे संरक्षण करा', explore: 'उपाय जाणून घ्या',
    location: 'तुमच्या शेताचे स्थान आणि पिकाचा विचार करून तयार केलेले',
    snapshot: 'शेतातील हवामानाची माहिती', monitoring: 'हवामान निरीक्षण',
    forecast: 'स्थानिक हवामान अंदाज', metrics: 'तापमान · आर्द्रता · वारा',
    frost: 'दवाचा धोका', risk: 'जोखीम मूल्यांकन', health: 'पिकाचे आरोग्य',
    photo: 'छायाचित्राद्वारे मूल्यांकन', prepared: 'तयार राहा',
    informed: 'माहितीच्या आधारे शेतीचे निर्णय घ्या',
    problems: [['शीतलहरी', 'तापमानात अचानक घट'], ['जमिनीवरील दव', 'पिकांचे संभाव्य नुकसान'], ['दाट धुके', 'काही रोगांना अनुकूल परिस्थिती']],
    aboutEyebrow: 'आव्हान आणि आमचा दृष्टिकोन',
    aboutTitle: 'हिवाळ्यातील जोखमींचा सामना करण्यासाठी शेतकऱ्यांना आधीच तयार राहण्यास मदत.',
    problemTitle: 'समस्या',
    problem: 'हिवाळ्यात रब्बी पिके घेणाऱ्या अल्पभूधारक शेतकऱ्यांना अचानक येणाऱ्या शीतलहरी, रात्री पडणारे दव आणि सततच्या धुक्याचा सामना करावा लागू शकतो. सर्वसाधारण हवामान अंदाजात प्रत्येक शेताची स्थानिक परिस्थिती स्पष्ट होत नाही; पिकांच्या सुरुवातीच्या आरोग्य समस्यांचे मूल्यांकन करणेही कठीण असू शकते.',
    solutionTitle: 'आमचा उपाय',
    solution: 'विंटर क्रॉप शील्ड स्थानिक हवामान अंदाज, अंदाजित पीक जोखीम निर्देशक, छायाचित्रावर आधारित पीक आरोग्य मूल्यांकन आणि उपयुक्त सल्ला एकाच सोप्या वेब मंचावर उपलब्ध करून देते.',
    featuresEyebrow: 'या मंचावरील सुविधा',
    featuresTitle: 'एक मंच. चार उपयुक्त सुविधा.',
    featuresIntro: 'हिवाळ्यातील पीक जोखीम समजून घेण्यासाठी आणि त्यांना सामोरे जाण्यासाठी शेतकऱ्यांना उपयुक्त माहिती व साधने.',
    features: [
      ['स्थानिक हवामान आणि जोखीम', 'तुमच्या शेताच्या ठिकाणानुसार शीतलहरी, दव, आर्द्रता आणि हवामानाशी संबंधित पीक जोखीम समजून घ्या.'],
      ['पीक आरोग्य मूल्यांकन', 'पिकाच्या पानाचे छायाचित्र पाठवा; संभाव्य आरोग्य समस्या ओळखण्यास आणि त्यांचे मूल्यांकन करण्यास मदत मिळवा.'],
      ['उपयुक्त कृती योजना', 'तुमचे पीक, वाढीची अवस्था आणि हवामानातील जोखीम यांनुसार कृतीयोग्य मार्गदर्शन मिळवा.'],
      ['जोखीम सूचना आणि इतिहास', 'तुमच्या शेताची जोखीम माहिती पाहा आणि उपलब्ध सूचना व कामकाजाचा इतिहास तपासा.'],
    ],
    howEyebrow: 'शेतकऱ्यांसाठी सोपी प्रक्रिया',
    howTitle: 'चार टप्प्यांत सुरुवात करा.',
    steps: [
      ['तुमच्या शेताची नोंदणी करा', 'तुमचे ठिकाण, पीक, शेताचे क्षेत्रफळ आणि पिकाची वाढीची अवस्था नोंदवा.'],
      ['हवामानातील जोखीम तपासा', 'स्थानिक अंदाज तसेच दव आणि रोगांना अनुकूल हवामानाच्या संभाव्य जोखमी पाहा.'],
      ['पीक आरोग्य तपासा', 'पीक आरोग्य मूल्यांकनासाठी पानाचे छायाचित्र अपलोड करा.'],
      ['कृती योजना मिळवा', 'उपयुक्त शिफारसी आणि उपलब्ध सूचना तपासा.'],
    ],
    setup: 'तुमच्या शेताची माहिती भरा',
    finalEyebrow: 'तुमच्या शेतापासून सुरुवात करा',
    finalTitle: 'माहितीपूर्ण राहा. तयार राहा. तुमचे पीक सुरक्षित ठेवा.',
    finalIntro: 'विंटर क्रॉप शील्डची प्रक्रिया पाहण्यासाठी तुमच्या शेताची नोंदणी करा.',
    start: 'सुरू करा',
    footer: 'हवामानावर आधारित जोखीम माहिती निर्णय घेण्यास मदत करते; ती कृषी तज्ज्ञांच्या निदानाचा पर्याय नाही.',
  },
} satisfies Record<Language, {
  nav: string[]
  eyebrow: string
  hero: string[]
  intro: string
  protect: string
  explore: string
  location: string
  snapshot: string
  monitoring: string
  forecast: string
  metrics: string
  frost: string
  risk: string
  health: string
  photo: string
  prepared: string
  informed: string
  problems: string[][]
  aboutEyebrow: string
  aboutTitle: string
  problemTitle: string
  problem: string
  solutionTitle: string
  solution: string
  featuresEyebrow: string
  featuresTitle: string
  featuresIntro: string
  features: string[][]
  howEyebrow: string
  howTitle: string
  steps: string[][]
  setup: string
  finalEyebrow: string
  finalTitle: string
  finalIntro: string
  start: string
  footer: string
}>

const languageOptions: { value: Language; label: string }[] = [
  { value: 'English', label: 'English' },
  { value: 'Hindi', label: 'हिन्दी' },
  { value: 'Telugu', label: 'తెలుగు' },
  { value: 'Marathi', label: 'मराठी' },
]

const featureIcons = [CloudSun, Leaf, ShieldCheck, Bell]

export function LandingPage({ navigate }: { navigate: Navigate }) {
  const { language, setLanguage } = useFarmFlow()
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang =
      language === 'Hindi' ? 'hi' :
      language === 'Telugu' ? 'te' :
      language === 'Marathi' ? 'mr' : 'en'
  }, [language])

  return (
    <div className="landing-page">
      <header className="landing-header">
        <button className="landing-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="landing-brand-icon"><Sprout size={23} /></span>
          <span><strong>Winter Crop Shield</strong><small>{t.eyebrow}</small></span>
        </button>

        <nav className="landing-nav" aria-label="Main navigation">
          <a href="#about">{t.nav[0]}</a>
          <a href="#features">{t.nav[1]}</a>
          <a href="#how-it-works">{t.nav[2]}</a>
        </nav>

        <div className="landing-header-actions">
          <label className="landing-language">
            <Languages size={17} />
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
              aria-label={t.nav[3]}
            >
              {languageOptions.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </label>
          <button className="landing-start-button" onClick={() => navigate('/register')}>
            {t.nav[4]} <ArrowRight size={17} />
          </button>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <span className="landing-eyebrow"><Sprout size={15} /> {t.eyebrow}</span>
            <h1>{t.hero[0]}<br /><span>{t.hero[1]}</span></h1>
            <p>{t.intro}</p>
            <div className="landing-hero-actions">
              <button className="landing-primary-button" onClick={() => navigate('/register')}>
                {t.protect} <ArrowRight size={18} />
              </button>
              <a className="landing-secondary-link" href="#about">{t.explore}</a>
            </div>
            <div className="landing-trust-line"><MapPin size={16} /> {t.location}</div>
          </div>

          <div className="landing-hero-visual">
            <div className="hero-visual-glow" />
            <div className="hero-weather-card">
              <div className="hero-weather-top">
                <span><CloudSun size={18} /> {t.snapshot}</span>
                <span className="hero-live-dot" />
              </div>
              <div className="hero-weather-main">
                <div>
                  <small>{t.monitoring}</small>
                  <strong>{t.forecast}</strong>
                  <span>{t.metrics}</span>
                </div>
                <CloudSun size={57} strokeWidth={1.3} />
              </div>
              <div className="hero-weather-bottom">
                <div><small>{t.frost}</small><strong>{t.risk}</strong></div>
                <div><small>{t.health}</small><strong>{t.photo}</strong></div>
              </div>
            </div>
            <div className="hero-leaf-decoration"><Leaf size={85} strokeWidth={1} /></div>
            <div className="hero-shield-note">
              <ShieldCheck size={19} />
              <span><strong>{t.prepared}</strong><small>{t.informed}</small></span>
            </div>
          </div>
        </section>

        <section className="landing-problem-strip">
          {t.problems.map(([title, description]) => (
            <div key={title}><strong>{title}</strong><span>{description}</span></div>
          ))}
        </section>

        <section className="landing-section landing-about" id="about">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">{t.aboutEyebrow}</span>
            <h2>{t.aboutTitle}</h2>
          </div>
          <div className="landing-about-grid">
            <div><h3>{t.problemTitle}</h3><p>{t.problem}</p></div>
            <div><h3>{t.solutionTitle}</h3><p>{t.solution}</p></div>
          </div>
        </section>

        <section className="landing-section landing-features" id="features">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">{t.featuresEyebrow}</span>
            <h2>{t.featuresTitle}</h2>
            <p>{t.featuresIntro}</p>
          </div>
          <div className="landing-feature-grid">
            {t.features.map(([title, description], index) => {
              const Icon = featureIcons[index]
              return (
                <article className="landing-feature-card" key={title}>
                  <span className="landing-feature-icon"><Icon size={23} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="landing-section landing-how" id="how-it-works">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">{t.howEyebrow}</span>
            <h2>{t.howTitle}</h2>
          </div>
          <div className="landing-stage-grid">
            {t.steps.map(([title, description], index) => (
              <article className="landing-stage" key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <button className="landing-primary-button" onClick={() => navigate('/register')}>
            {t.setup} <ArrowRight size={18} />
          </button>
        </section>

        <section className="landing-final-cta">
          <div>
            <span className="landing-eyebrow">{t.finalEyebrow}</span>
            <h2>{t.finalTitle}</h2>
            <p>{t.finalIntro}</p>
          </div>
          <button className="landing-primary-button" onClick={() => navigate('/register')}>
            {t.start} <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer className="landing-footer">
        <span><Sprout size={17} /> Winter Crop Shield</span>
        <small>{t.footer}</small>
      </footer>
    </div>
  )
}
