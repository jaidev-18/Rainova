const { INDIA_STATES } = window.RAINOVA_DATA;
const EXTRA_I18N = window.RAINOVA_I18N || {};

const RAIN = [
  { key: 'dry', label: 'Dry', labelTa: 'வறட்சி', range: '< 2.5 mm', rangeTa: '< 2.5 மி.மீ', color: '#cbd6df', class: 'rain-dry' },
  { key: 'light', label: 'Light', labelTa: 'லேசான மழை', range: '2.5 – < 15.6 mm', rangeTa: '2.5 – < 15.6 மி.மீ', color: '#7fb8a4', class: 'rain-light' },
  { key: 'moderate', label: 'Moderate', labelTa: 'மிதமான மழை', range: '15.6 – < 35.6 mm', rangeTa: '15.6 – < 35.6 மி.மீ', color: '#7fb8a4', class: 'rain-moderate' },
  { key: 'rather', label: 'Rather heavy', labelTa: 'சற்று கனமழை', range: '35.6 – < 64.5 mm', rangeTa: '35.6 – < 64.5 மி.மீ', color: '#3f8fd0', class: 'rain-rather' },
  { key: 'heavy', label: 'Heavy', labelTa: 'கனமழை', range: '64.5 – < 115.6 mm', rangeTa: '64.5 – < 115.6 மி.மீ', color: '#e29a1f', class: 'rain-heavy' },
  { key: 'very', label: 'Very heavy', labelTa: 'மிகக் கனமழை', range: '≥ 115.6 mm', rangeTa: '≥ 115.6 மி.மீ', color: '#c8453b', class: 'rain-very' }
];

const MONTHS = [
  { key: 'jun', name: 'June', nameTa: 'ஜூன்', days: 30, index: 5 },
  { key: 'jul', name: 'July', nameTa: 'ஜூலை', days: 31, index: 6 },
  { key: 'aug', name: 'August', nameTa: 'ஆகஸ்ட்', days: 31, index: 7 },
  { key: 'sep', name: 'September', nameTa: 'செப்டம்பர்', days: 30, index: 8 }
];

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_TA = ['ஞாயி', 'திங்', 'செவ்', 'புத', 'வியா', 'வெள்', 'சனி'];

const ALERTS = [
  {
    id: 'a1', district: 'nilgiris', level: 'High attention',
    title: 'Heavy hill-rain sequence', titleTa: 'மலைப்பகுதி தொடர் கனமழை',
    summary: 'Three consecutive sample days above 64.5 mm on western slopes.',
    summaryTa: 'மேற்கு மலைச்சரிவுகளில் தொடர்ந்து மூன்று நாட்கள் 64.5 மி.மீ-க்கு மேல் மழை.',
    trigger: 'Coastal / hill regime · sample 7-day total above 200 mm',
    triggerTa: 'கடலோர / மலை மழை நிலை · 7 நாள் மாதிரி மழை 200 மி.மீ-க்கு மேல்',
    confidence: 84,
    timeline: [
      ['Day 0', 'Sample regime shift toward coastal / hill', 'நாள் 0', 'கடலோர / மலை மழை நிலையாக மாற்றம்'],
      ['Day 1', 'Rather heavy sample rain · 52 mm', 'நாள் 1', 'சற்று கனமழை · 52 மி.மீ'],
      ['Day 2', 'Heavy sample rain · 71.6 mm', 'நாள் 2', 'கனமழை · 71.6 மி.மீ'],
      ['Day 3', 'Illustrative peak period', 'நாள் 3', 'மாதிரி உச்ச மழைக் காலம்']
    ],
    monitor: [
      ['Slope and landslide-prone stretches', 'மலைச்சரிவு மற்றும் நிலச்சரிவு அபாயப் பகுதிகள்'],
      ['Hill road conditions', 'மலைச் சாலைகளின் நிலை'],
      ['Reservoir inflows', 'நீர்த்தேக்க நீர்வரத்து'],
      ['Updates from official IMD bulletins', 'அதிகாரப்பூர்வ IMD வானிலை அறிவிப்புகள்']
    ]
  },
  {
    id: 'a2', district: 'thanjavur', level: 'High attention',
    title: 'Delta waterlogging watch', titleTa: 'டெல்டா நீர் தேக்க கண்காணிப்பு',
    summary: 'Low-pressure bands bring repeated rather heavy sample rain to the delta.',
    summaryTa: 'குறைந்த காற்றழுத்தப் பட்டைகளால் டெல்டா பகுதியில் தொடர்ந்து சற்று கனமழை.',
    trigger: 'Low / depression regime · repeated moderate-to-heavy sample rain',
    triggerTa: 'குறைந்த காற்றழுத்த நிலை · தொடர் மிதமான முதல் கனமழை',
    confidence: 79,
    timeline: [
      ['Day 0', 'Low-pressure pattern in sample data', 'நாள் 0', 'மாதிரி தரவில் குறைந்த காற்றழுத்த அமைப்பு'],
      ['Day 1', 'Moderate sample rain · 28 mm', 'நாள் 1', 'மிதமான மாதிரி மழை · 28 மி.மீ'],
      ['Day 2', 'Rather heavy sample rain · 42.8 mm', 'நாள் 2', 'சற்று கனமழை · 42.8 மி.மீ']
    ],
    monitor: [
      ['Field drainage channels', 'வயல் வடிகால் கால்வாய்கள்'],
      ['Low-lying paddy plots', 'தாழ்வான நெல் வயல்கள்'],
      ['Canal levels', 'கால்வாய் நீர்மட்டம்'],
      ['Official district advisories', 'அதிகாரப்பூர்வ மாவட்ட ஆலோசனைகள்']
    ]
  },
  {
    id: 'a3', district: 'cuddalore', level: 'Elevated',
    title: 'Coastal rainfall watch', titleTa: 'கடலோர மழை கண்காணிப்பு',
    summary: 'Short-duration heavier bursts appear in the illustrative coastal outlook.',
    summaryTa: 'கடலோர முன்னோட்டத்தில் குறுகிய நேர தீவிர மழைப் பொழிவுகள் காணப்படுகின்றன.',
    trigger: 'Coastal low pattern · sample 24-hour total 38 mm',
    triggerTa: 'கடலோர காற்றழுத்த அமைப்பு · 24 மணி நேர மாதிரி மழை 38 மி.மீ',
    confidence: 74,
    timeline: [
      ['Day 0', 'Coastal regime indicated', 'நாள் 0', 'கடலோர மழை நிலை அறிகுறி'],
      ['Day 1', 'Moderate sample rain', 'நாள் 1', 'மிதமான மாதிரி மழை'],
      ['Day 2', 'Rather heavy sample burst', 'நாள் 2', 'சற்று கனமழைப் பொழிவு']
    ],
    monitor: [
      ['Urban drainage points', 'நகர்ப்புற வடிகால் பகுதிகள்'],
      ['Coastal road conditions', 'கடலோரச் சாலை நிலைகள்'],
      ['Local rain-gauge updates', 'உள்ளூர் மழைமானி தகவல்கள்']
    ]
  },
  {
    id: 'a4', district: 'maharashtra__mumbai_city', level: 'High attention',
    title: 'West coast monsoon surge', titleTa: 'மேற்கு கடற்கரை பருவமழைப் பெருக்கு',
    summary: 'Sustained onshore Arabian Sea winds drive high 7-day coastal totals.',
    summaryTa: 'அரபிக்கடல் காற்றால் மேற்கு கடற்கரையில் 7 நாட்களில் அதிக மழைப் பதிவு.',
    trigger: 'Active monsoon regime · elevated Konkan coastal rain bands',
    triggerTa: 'செயலில் உள்ள பருவமழை · கொங்கண் கடலோர மழைப் பட்டைகள்',
    confidence: 85,
    timeline: [
      ['Day 0', 'Strong westerly monsoon surge', 'நாள் 0', 'வலுவான மேற்கு பருவக்காற்று'],
      ['Day 1', 'Rather heavy coastal bands · 46 mm', 'நாள் 1', 'சற்று கனமழைப் பட்டைகள் · 46 மி.மீ'],
      ['Day 2', 'Heavy coastal showers · 68 mm', 'நாள் 2', 'கனமழை · 68 மி.மீ']
    ],
    monitor: [
      ['Low-lying coastal transit routes', 'தாழ்வான கடலோரப் போக்குவரத்துப் பாதைகள்'],
      ['High-tide and drainage overlap', 'உயர் அலை மற்றும் வடிகால் நிலை'],
      ['Official municipal bulletins', 'அதிகாரப்பூர்வ நகராட்சி அறிவிப்புகள்']
    ]
  },
  {
    id: 'a5', district: 'manila', level: 'Elevated',
    title: 'Pacific trough rain band', titleTa: 'பசிபிக் காற்றழுத்த மழைப் பட்டை',
    summary: 'Multi-day convective bands keep weekly totals elevated across Luzon.',
    summaryTa: 'பல நாள் வெப்பச்சலன மழையால் லூசோன் பகுதியில் வாராந்திர மழை உயர்ந்துள்ளது.',
    trigger: 'Low / depression regime · sample 7-day total 189.4 mm',
    triggerTa: 'குறைந்த காற்றழுத்த நிலை · 7 நாள் மாதிரி மழை 189.4 மி.மீ',
    confidence: 83,
    timeline: [
      ['Day 0', 'Tropical trough deepens offshore', 'நாள் 0', 'கடலில் காற்றழுத்தத் தாழ்வு வலுப்பெறுதல்'],
      ['Day 1', 'Rather heavy rain · 49 mm', 'நாள் 1', 'சற்று கனமழை · 49 மி.மீ'],
      ['Day 2', 'Sustained convective showers · 58.3 mm', 'நாள் 2', 'தொடர் மழை · 58.3 மி.மீ']
    ],
    monitor: [
      ['River basin water levels', 'ஆற்றுப் படுகை நீர்மட்டம்'],
      ['Urban flood retention basins', 'நகர்ப்புற வெள்ளத் தடுப்புப் பகுதிகள்'],
      ['National meteorological advisories', 'தேசிய வானிலை மைய ஆலோசனைகள்']
    ]
  }
];

const NAV = [
  ['overview', '⌂', 'Overview'],
  ['calendar', '▦', 'Season Calendar'],
  ['farmer', '♧', 'Farmer Help'],
  ['districts', '⌖', 'Locations'],
  ['disaster', '⚑', 'Disaster Watch'],
  ['scorecard', '▤', 'Scorecard'],
  ['about', 'ⓘ', 'About']
];

const REGIME_TA = {
  'Active monsoon': 'செயலில் உள்ள பருவமழை',
  'Active Monsoon': 'செயலில் உள்ள பருவமழை',
  'Break monsoon': 'இடைவெளி பருவமழை',
  'Low / depression': 'குறைந்த காற்றழுத்தம்',
  'Coastal / hill': 'கடலோர / மலை மழை',
  'Western disturbance': 'மேற்கத்திய இடையூறு'
};

const RISK_TA = {
  'All': 'அனைத்தும்',
  'Monitor': 'கண்காணிப்பு',
  'Elevated': 'உயர்ந்த கவனம்',
  'High attention': 'அதிக கவனம்'
};

const TREND_TA = {
  'Rising': 'உயர்கிறது',
  'Steady': 'நிலையானது',
  'Easing': 'குறைகிறது'
};

const TA = {
  // Brand & Shell
  brandTitle: 'ரெயினோவா AI',
  brandSub: 'பருவமழை நிலை முன்னறிவிப்பு',
  pageTitleDoc: 'ரெயினோவா AI — பருவமழை நிலை முன்னறிவிப்பு',
  sidebarCaption: 'பணியிடம்',
  seasonTitle: 'பருவமழைக் காலம்',
  seasonDates: 'ஜூன் – செப்டம்பர் 2027',
  sidebarTagline: 'ஒரு வானிலை முறையில்<br>துல்லியமான மழை முன்னறிவிப்பு.',
  crumb: 'ரெயினோவா AI · வானிலை நுண்ணறிவு',
  demo: 'டெமோ · மாதிரி தரவு மட்டும்',
  countryIndia: 'இந்தியா',
  optStates: 'மாநிலங்கள் (28)',
  optUTs: 'யூனியன் பிரதேசங்கள் (8)',
  selectCountry: 'நாட்டைத் தேர்ந்தெடுக்கவும்',
  selectState: 'மாநிலம் / யூனியன் பிரதேசத்தைத் தேர்ந்தெடுக்கவும்',
  selectDistrict: 'மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',
  footerLeft: 'ரெயினோவா AI <b>·</b> SIH 2026 · SIH26080',
  footerRight: 'குழு: ஜெய்தேவ் E · ஜஸ்வந்த் M P · ஜீவன் D',
  overview: 'மேலோட்டம்',
  calendar: 'பருவ நாட்காட்டி',
  farmer: 'விவசாயி உதவி',
  districts: 'இடங்கள் & மாவட்டங்கள்',
  disaster: 'பேரிடர் கண்காணிப்பு',
  scorecard: 'மதிப்பீடு',
  about: 'திட்டம் பற்றி',
  langToastTa: 'தமிழ் தேர்ந்தெடுக்கப்பட்டது',
  langToastEn: 'English selected',
  themeDark: 'இருள் பயன்முறை',
  themeLight: 'ஒளி பயன்முறை',
  themeToastDark: 'இருள் பயன்முறை இயக்கப்பட்டது',
  themeToastLight: 'ஒளி பயன்முறை இயக்கப்பட்டது',
  shareLabel: 'இணைப்பைப் பகிர்',
  shareToast: 'பகிர்வு இணைப்பு நகலெடுக்கப்பட்டது!',
  loginKicker: 'வானிலை நுண்ணறிவு',
  loginTitle: 'ரெயினோவா AI-க்கு வரவேற்கிறோம்',
  loginSub: 'பருவமழை முன்னறிவிப்பு பணியிடத்தில் நுழைய உங்கள் விவரங்களை உள்ளிட்டு தொலைபேசி எண்ணுடன் உள்நுழையவும்.',
  loginNameLabel: 'முழுப் பெயர்',
  loginNamePh: 'உங்கள் பெயரை உள்ளிடவும்',
  loginDobLabel: 'பிறந்த தேதி',
  loginAgeLabel: 'வயது',
  loginAgePh: 'வயது',
  loginPhoneLabel: 'தொலைபேசி எண்',
  loginPhonePh: '+91 98765 43210',
  loginPhoneBtn: 'தொலைபேசி எண்ணுடன் தொடரவும் →',
  loginOr: 'அல்லது',
  loginGoogleBtn: 'Google உடன் தொடரவும்',
  loginErrorFields: 'உங்கள் பெயர், பிறந்த தேதி மற்றும் சரியான வயதை உள்ளிடவும்.',
  loginErrorName: 'சரியான பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள், எண்கள் அல்லது குறியீடுகள் இல்லாமல்).',
  loginErrorDob: 'சரியான கடந்த பிறந்த தேதியை உள்ளிடவும்.',
  loginErrorAge12: 'உள்நுழைய குறைந்தது 12 வயது பூர்த்தியாகியிருக்க வேண்டும்.',
  loginErrorPhone: 'சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும் (6–9 இல் தொடங்க வேண்டும்).',
  loginWelcome: 'வரவேற்கிறோம்,',
  logoutLabel: 'வெளியேறு',
  logoutToast: 'வெளியேறப்பட்டது',
  // Overview
  heroKicker: 'ரெயினோவா AI · வானிலை நிலை நுண்ணறிவு',
  hero: 'மழை முறையை அறிந்து நம்பிக்கையுடன் திட்டமிடுங்கள்.',
  heroText: 'விவசாயிகள், மாவட்டக் குழுக்கள் மற்றும் முன்னறிவிப்பாளர்கள் தெளிவான முடிவுகளை எடுக்க உதவும் ரெயினோவா AI பருவமழை வழிகாட்டுதல்.',
  calendarBtn: 'பருவ நாட்காட்டி',
  farmerBtn: 'விவசாயி வழிகாட்டுதல்',
  statRegime: 'தற்போதைய வானிலை நிலை',
  statRegimeNote: 'மாதிரி வகைப்பாடு',
  statRain7: '7-நாள் மாதிரி மழை',
  statSelectedLoc: 'தேர்ந்தெடுக்கப்பட்ட இடம்:',
  statWatch: 'கண்காணிக்க வேண்டியவை',
  statWatchNote: 'உயர்ந்த / அதிக கவனம் இடங்கள்',
  statConf: 'மாதிரி நம்பகத்தன்மை',
  statConfNote: 'மாதிரி நம்பகத்தன்மை மதிப்பெண்',
  modelSeesTitle: 'மாதிரி காணும் நிலை',
  modelSeesSub: 'வானிலை நிலைகளின் மாதிரி பகிர்வு',
  nextMoveTitle: 'அடுத்த நடவடிக்கையைத் திட்டமிடுங்கள்',
  nextMoveSub: 'பல்வேறு பயனர்களுக்கான விரைவு வழிகள்',
  roles: [
    ['🌱', 'விவசாயிகள்', 'விதைப்பு, மருந்து தெளிப்பு மற்றும் அறுவடை நேரங்கள்', 'farmer'],
    ['⚑', 'மாவட்ட அதிகாரிகள்', 'மழை முறைகள் மற்றும் அபாயங்களைக் கண்காணிக்கவும்', 'disaster'],
    ['▥', 'முன்னறிவிப்பாளர்கள்', 'மாதிரி செயல்திறனை ஒப்பிடவும்', 'scorecard'],
    ['⌖', 'திட்டமிடுபவர்கள்', 'இந்திய மாநிலங்கள் மற்றும் மாவட்டங்களை ஆராயவும்', 'districts']
  ],
  outlookTitle: '7-நாள் மழை முன்னோட்டம்',
  outlookSubPrefix: 'மாதிரி மதிப்புகள்',
  outlookMonth: 'டிசம்பர் 2026',
  openCalendar: 'நாட்காட்டியைத் திற ↗',
  chance: '% வாய்ப்பு',
  watchTitle: 'கண்காணிக்க வேண்டிய இடங்கள்',
  watchSub: 'தேர்ந்தெடுக்கப்பட்ட மாநில / மண்டல மாதிரி அறிகுறிகள்',
  viewAll: 'அனைத்தையும் பார் ↗',
  sample7dSuffix: 'மி.மீ · 7-நாள் மாதிரி மழை',
  clearerTitle: 'மழையைத் தெளிவாகப் புரிந்துகொள்ளும் வழி',
  clearerSub: 'எண்களுக்குப் பின்னால் உள்ள வானிலை சூழலை இந்த நிலை வழங்குகிறது.',
  clearerBody: '40 மி.மீ மழை என்பது வானிலை முறையைப் பொறுத்து வெவ்வேறு அர்த்தங்களைத் தரும். ரெயினோவா AI நாட்களை வானிலை நிலைகளாகப் பிரித்து, உள்ளூர் மழையையும் நம்பகத்தன்மையையும் இணைத்துத் தெளிவான புரிதலை வழங்குகிறது.',
  understandProject: 'திட்டத்தைப் புரிந்துகொள்ளுங்கள் →',
  // Calendar
  illustrativeData: 'மாதிரி தரவு',
  calTitle: 'பருவ நாட்காட்டி',
  calDesc: 'மாதிரி பருவமழைக் காலத்தை நாள் வாரியாக ஆராயுங்கள். மழை வகை, நிலை மற்றும் நம்பகத்தன்மையைக் காண எந்தத் தேதியையும் தேர்ந்தெடுக்கவும்.',
  calSeasonTag: 'ஜூன் – செப்டம்பர் 2027',
  dailyRainUnit: 'தினசரி மழை · மி.மீ',
  selectDateSub: 'மாதிரி விவரங்களைக் காண தேதியைத் தேர்ந்தெடுக்கவும்',
  selectedDay: 'தேர்ந்தெடுக்கப்பட்ட நாள்',
  mmPerDay: 'மி.மீ / நாள்',
  rainProb: 'மழை வாய்ப்பு',
  sampleConf: 'மாதிரி நம்பகத்தன்மை',
  whyPatternTitle: 'ஏன் இந்த வானிலை முறை?',
  whyPatternBody: 'இந்த மாதிரி மழை மதிப்புக்கு சூழலாகப் பயன்படுத்தப்படுகிறது. காட்டப்பட்டுள்ள தினசரி வரம்புகளின் அடிப்படையில் மழை வகை கணக்கிடப்படுகிறது.',
  calDisclaimer: 'இந்தத் தேதி உருவாக்கப்பட்ட மாதிரி தரவு மட்டுமே; இது நேரடி முன்னறிவிப்பு அல்ல.',
  fortnightTitle: 'இரு வார மழை முறை',
  fortnightSub: 'முதல் இரண்டு வாரங்களுக்கான மாதிரி தினசரி அளவுகள்',
  // Farmer
  farmerTitle: 'விவசாயி உதவி',
  farmerDesc: 'மாதிரி மழை முன்னோட்டத்தை நடைமுறைக் கேள்விகளாக மாற்றும் எளிய திட்டமிடல் வழிகாட்டி. உள்ளூர் வேளாண் மற்றும் அதிகாரப்பூர்வ ஆலோசனைகளை எப்போதும் உறுதிப்படுத்தவும்.',
  buildPlan: 'உங்கள் செயல் திட்டத்தை உருவாக்குங்கள்',
  buildPlanSub: 'செயல், பயிர் மற்றும் விருப்பமான மாதிரி தேதியைத் தேர்ந்தெடுக்கவும்',
  step1: 'படி 01 · செயல்',
  qActivity: 'நீங்கள் என்ன செய்யத் திட்டமிடுகிறீர்கள்?',
  step2: 'படி 02 · பயிர்',
  qCrop: 'எந்தப் பயிரில் பணிபுரிகிறீர்கள்?',
  step3: 'படி 03 · தேதி',
  qDate: 'விருப்பமான மாதிரி தேதியைத் தேர்ந்தெடுக்கவும்',
  yourLoc: 'உங்கள் இடம்',
  selectedLocLabel: 'தேர்ந்தெடுக்கப்பட்ட இடம்',
  currentContext: 'தற்போதைய சூழல்:',
  getGuidance: 'மாதிரி வழிகாட்டுதலைப் பெறுங்கள் →',
  guidanceTag: 'மாதிரி வழிகாட்டுதல் · வேளாண் ஆலோசனை அல்ல',
  moreSuitable: 'மிகவும் பொருத்தமானது',
  waitReview: 'காத்திருந்து சரிபார்க்கவும்',
  sampleRain: 'மாதிரி மழை',
  illConf: 'மாதிரி நம்பகத்தன்மை',
  whyGuidance: 'ஏன் இந்த வழிகாட்டுதல்?',
  whyGuidanceBody: 'இந்த டெமோ செயல் வகை மற்றும் மழையை அடிப்படையாகக் கொண்ட சிறிய மாதிரி அட்டவணையைப் பயன்படுத்துகிறது. இது நேரடி வானிலை, மண் ஈரம் அல்லது பயிர் நிலை தரவைப் பயன்படுத்தாது. முடிவு எடுப்பதற்கு முன் அதிகாரப்பூர்வ முன்னறிவிப்பையும் வேளாண் அலுவலரையும் அணுகவும்.',
  weatherWords: 'எளிய வானிலைச் சொற்கள்',
  weatherWordsSub: 'ரெயினோவா AI-ல் பயன்படுத்தப்படும் நிலை பெயர்களுக்கான சுருக்க வழிகாட்டி',
  terms: [
    ['செயலில் உள்ள பருவமழை', 'ஒரு பகுதியில் தொடர் மழையுடன் பரவலான பருவக்காற்று ஓட்டம்.'],
    ['இடைவெளி பருவமழை', 'பருவமழை வலுவிழந்து அல்லது குறைந்த அளவில் பெய்யும் காலம்.'],
    ['கனமழை', 'ஒரு நாளில் 64.5 மி.மீ முதல் 115.6 மி.மீ வரையிலான மழை அளவு.'],
    ['குறைந்த காற்றழுத்த அமைப்பு', 'மழையை ஒருங்கிணைக்கும் குறைந்த காற்றழுத்தப் பரந்த பகுதி.']
  ],
  activities: { 'Sowing': 'விதைப்பு', 'Spraying': 'மருந்து தெளிப்பு', 'Harvesting': 'அறுவடை', 'Drying grain': 'தானியம் உலர்த்துதல்' },
  crops: { 'Paddy': 'நெல்', 'Cotton': 'பருத்தி', 'Groundnut': 'நிலக்கடலை', 'Banana': 'வாழை', 'Other': 'மற்றவை' },
  // Locations Explorer
  locTitle: 'இந்தியா இட ஆய்வு',
  locDesc: 'இந்தியாவின் அனைத்து மாநிலங்கள், யூனியன் பிரதேசங்கள் மற்றும் மாவட்டங்களை கீழிறங்கு பட்டியல் மூலம் தேர்ந்தெடுத்து மாதிரி மழை நிலைகளை ஆராயுங்கள்.',
  labelCountry: 'நாடு',
  labelState: 'மாநிலம் / யூனியன் பிரதேசம்',
  labelDistrict: 'மாவட்டம்',
  tnMapTitle: 'தமிழ்நாடு · மண்டலக் காட்சி',
  tnMapSub: 'வரைபட முள் அல்லது பட்டியலில் இருந்து மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',
  tnMapNote: 'மாதிரி மண்டலக் காட்சி · அளவுகோலுக்கு ஏற்ப அல்ல',
  stateSummaryTitle: 'மாநில / யூ.பி. மழைச் சுருக்கம்',
  stateSummarySub: 'தேர்ந்தெடுக்கப்பட்ட பகுதியின் மாதிரி புள்ளிவிவரங்கள்',
  stateKickerState: 'இந்திய மாநிலம்',
  stateKickerUT: 'யூனியன் பிரதேசம்',
  totalDistricts: 'மொத்த மாவட்டங்கள்',
  avg7dRain: 'சராசரி 7-நாள் மழை',
  dominantRegime: 'முதன்மை வானிலை நிலை',
  attentionCount: 'உயர்ந்த / அதிக கவனம்',
  stateSwitchTip: 'தமிழ்நாடு மண்டல வரைபடத்தைக் காண மாநிலப் பட்டியலில் தமிழ்நாட்டைத் தேர்ந்தெடுக்கவும்.',
  locListTitle: 'மாவட்டப் பட்டியல்',
  locsShown: 'மாவட்டங்கள் காட்டப்படுகின்றன',
  searchLocPlaceholder: 'மாவட்டத்தைத் தேடு…',
  noLocMatch: 'உங்கள் தேடலுக்குப் பொருந்தும் இடங்கள் இல்லை.',
  profileTag: 'மாதிரி இட விவரக்குறிப்பு',
  illRegime: 'மாதிரி வானிலை நிலை',
  sample24: '24-மணி நேர மாதிரி',
  sample7: '7-நாள் மாதிரி',
  trendLabel: 'போக்கு:',
  // Disaster
  disTitle: 'பேரிடர் கண்காணிப்பு',
  disDesc: 'மாவட்ட கண்காணிப்பு அறிகுறிகளையும் மழைத் தூண்டுதல்களையும் ஆராயும் முன்மாதிரி காட்சி. இது அவசர எச்சரிக்கை அமைப்பு அல்ல.',
  disNotice: '<b>முன்மாதிரி மட்டும் — அதிகாரப்பூர்வ எச்சரிக்கை சேவை அல்ல.</b> கீழே உள்ள அபாய நிலைகள், மழைத் தூண்டுதல்கள் மற்றும் காலவரிசைகள் அனைத்தும் மாதிரி தரவுகளே. நேரடி எச்சரிக்கைகளுக்கு அதிகாரப்பூர்வ IMD மற்றும் மாவட்ட நிர்வாகத் தகவல்களைப் பயன்படுத்தவும்.',
  riskLevelLabel: 'அபாய நிலை',
  filterPlace: 'இடத்தின் பெயரால் வடிகட்டு…',
  noAlertMatch: 'இந்த வடிப்பான்களுக்குப் பொருந்தும் மாதிரி தகவல்கள் இல்லை.',
  selectedSampleItem: 'தேர்ந்தெடுக்கப்பட்ட மாதிரி தகவல்',
  triggerTag: 'தூண்டுதல்',
  monLevel: 'கண்காணிப்பு நிலை',
  illTimeline: 'மாதிரி காலவரிசை',
  whatToMonitor: 'கண்காணிக்க வேண்டியவை',
  whatToMonitorSub: 'திட்டமிடல் சரிபார்ப்புப் பட்டியல்; அவசர அறிவுறுத்தல்கள் அல்ல',
  disInsight: 'அதிகாரிகளின் அதிகாரப்பூர்வ எச்சரிக்கைகள் மற்றும் அறிவுறுத்தல்களை எப்போதும் பின்பற்றவும். கண்காணிப்புத் தகவல்கள் எவ்வாறு ஒழுங்கமைக்கப்படலாம் என்பதைக் காட்டும் மாதிரித் திரை மட்டுமே இது.',
  // Scorecard
  scoreTitle: 'மாதிரி மதிப்பீடு',
  scoreDesc: 'அடிப்படை முன்னறிவிப்புகளையும் வானிலை நிலை அறிந்த திருத்தங்களையும் ஒப்பிடும் எளிய எடுத்துக்காட்டு. இவை மாதிரி எண்கள் மட்டுமே.',
  scoreTag: 'மாதிரி அளவுகோல்கள் · சரிபார்க்கப்படாதவை',
  scoreNotice: '<b>மாதிரி மதிப்பீட்டு அளவுகோல்கள் — சரிபார்க்கப்பட்ட முடிவுகள் அல்ல.</b> இந்த முன்மாதிரியுடன் உண்மையான முன்னறிவிப்பு காப்பகம் அல்லது நேரடி கண்காணிப்பு தரவு இணைக்கப்படவில்லை.',
  rawForecast: 'அடிப்படை முன்னறிவிப்பு',
  adjDemo: 'நிலை-திருத்தப்பட்ட டெமோ',
  selectedView: 'தேர்ந்தெடுக்கப்பட்ட காட்சி:',
  maeSubRaw: 'மாதிரி அடிப்படை மதிப்பு',
  maeSubAdj: 'மாதிரி திருத்தப்பட்ட மதிப்பு',
  rmseSub: 'மாதிரி பிழை அளவு',
  probSkill: 'நிகழ்தகவு திறன்',
  probSub: 'உயர்ந்த மதிப்பு சிறந்தது',
  calibration: 'சீரமைப்புத் துல்லியம்',
  calSub: 'மாதிரி நம்பகத்தன்மை',
  rainComp: 'மழை ஒப்பீடு',
  rainCompSub: 'ஏழு நாள் மாதிரி ஒப்பீடு · உண்மையான வானிலை அல்ல',
  sampleRef: 'மாதிரி குறிப்பு',
  chartAxis: 'மாதிரி மழைக் குறியீடு',
  howToRead: 'அளவுகோல்களைப் படிப்பது எப்படி',
  howToReadSub: 'எளிய தமிழில் அளவுகோல் விளக்கங்கள்',
  metricDefs: [
    ['MAE', 'முன்னறிவிப்புப் பிழையின் சராசரி அளவு.', 'குறைந்தது சிறந்தது'],
    ['RMSE', 'பெரிய பிழைகளை அதிகமாகக் கணக்கிடும் அளவு.', 'குறைந்தது சிறந்தது'],
    ['நிகழ்தகவு திறன்', 'மழை-நிகழ்தகவு கணிப்பு எவ்வளவு பயனுள்ளது.', 'உயர்ந்தது சிறந்தது'],
    ['சீரமைப்பு', 'குறிப்பிட்ட நிகழ்தகவுகள் முடிவுகளுடன் பொருந்துகிறதா.', '1-க்கு அருகில்']
  ],
  regimeTableTitle: 'வானிலை நிலை வாரியான மாதிரி அட்டவணை',
  regimeTableSub: 'மாதிரி மதிப்புகள் மட்டுமே · சரிபார்ப்புத் தரவு இணைக்கப்படவில்லை',
  tableHeaders: ['வானிலை நிலை', 'MAE (மி.மீ)', 'RMSE (மி.மீ)', 'நிகழ்தகவு திறன்', 'சீரமைப்பு'],
  // About
  aboutTitle: 'ரெயினோவா AI பற்றி',
  aboutDesc: 'வானிலை நிலைகள் மழை முன்னறிவிப்புகளுக்கு எவ்வாறு சூழலைச் சேர்க்கின்றன என்பதை ஆராயும் மாணவர் முன்மாதிரி.',
  whyProject: 'ஏன் ரெயினோவா AI?',
  whyP1: 'மழை முன்னறிவிப்புகள் பெரும்பாலும் ஒரு எண் அல்லது சதவீதமாகவே தெரிவிக்கப்படுகின்றன. ஆனால் செயலில் உள்ள பருவமழை, இடைவெளி காலம், குறைந்த காற்றழுத்தம் அல்லது கடலோர/மலை சூழலில் மழை வெவ்வேறு விதமாகச் செயல்படுகிறது. வானிலை அமைப்பையும் உள்ளூர் சூழலையும் பொறுத்து ஒரே மழை அளவு வெவ்வேறு திட்டமிடல் கேள்விகளை எழுப்பும்.',
  whyP2: 'ரெயினோவா AI (பருவமழை நிலை முன்னறிவிப்பு) ஒரு நிலை-அறிந்த பின்-செயலாக்கக் கருத்தை ஆராய்கிறது: முதலில் பரந்த வானிலை முறையைக் கண்டறிந்து, பின்னர் அந்தச் சூழலைக் கொண்டு உள்ளூர் மழை வழிகாட்டுதலைத் தெளிவுபடுத்துவதே இதன் நோக்கமாகும்.',
  whoBenefit: 'யார் பயனடையலாம்?',
  howWorks: 'கருத்து எவ்வாறு செயல்படுகிறது',
  howWorksSub: 'திட்டத்தின் எளிய விளக்கம்',
  aboutSteps: [
    ['01', 'வானிலை முறையைப் படித்தல்', 'செயலில் உள்ள பருவமழை, இடைவெளி அல்லது குறைந்த காற்றழுத்தம் என நிலைகளைப் பிரித்தல்.'],
    ['02', 'உள்ளூர் மழையைப் புரிந்துகொள்ளுதல்', 'இந்திய மாநிலங்கள் மற்றும் மாவட்டங்களுக்கான மழை அளவு, நிகழ்தகவு மற்றும் நிலையை இணைத்துப் பார்த்தல்.'],
    ['03', 'பயனுள்ள சூழலைத் தெரிவித்தல்', 'பல்வேறு திட்டமிடல் தேவைகளுக்கு ஏற்ற எளிய மொழியில் தகவலை வழங்குதல்.']
  ],
  dailyCats: 'தினசரி மழை வகைகள்',
  dailyCatsSub: 'இந்த முன்மாதிரியில் பயன்படுத்தப்படும் வகைப்பாடு வரம்புகள்',
  impLimits: 'முக்கிய வரம்புகள்',
  impLimitsSub: 'எந்தத் திரையையும் விளக்கும் முன் படிக்கவும்',
  impLimitsBody: '<b>டெமோ மட்டும் · நேரடி முன்னறிவிப்பு அல்ல.</b><br>இந்தத் திட்டத்தில் உள்ள அனைத்துத் தேதிகள், மழை அளவுகள், இடங்கள், அபாய நிலைகள், நம்பகத்தன்மை மதிப்பெண்கள் மற்றும் மாதிரி அளவுகோல்கள் அனைத்தும் மாதிரி தரவுகளே. இது நேரடி வானிலை அவதானிப்புகள் அல்லது அதிகாரப்பூர்வ முன்னறிவிப்பு சேவைகளுடன் இணைக்கப்படவில்லை. அவசர, வேளாண் அல்லது உள்கட்டமைப்பு முடிவுகளுக்கு இதைப் பயன்படுத்தக் கூடாது. எப்போதும் அதிகாரப்பூர்வ IMD அறிவிப்புகள், மாவட்ட நிர்வாகம் மற்றும் வேளாண் நிபுணர்களை அணுகவும்.',
  sihCardTitle: 'ரெயினோவா AI · SIH 2026 · SIH26080',
  sihCardSub: 'பருவமழை நிலை முன்னறிவிப்பு',
  sihQuote: '“ஒரு வானிலை முறையில் துல்லியமான மழை முன்னறிவிப்பு.”',
  teamMember: 'குழு உறுப்பினர்',
  teamNames: ['ஜெய்தேவ் E', 'ஜஸ்வந்த் M P', 'ஜீவன் D'],
  toastGuidance: 'மாதிரி வழிகாட்டுதல் உருவாக்கப்பட்டது',
  toastLocChanged: 'இடம் மாற்றப்பட்டது:'
};

const LANGS = ['en', 'ta', 'te', 'kn', 'ml', 'hi'];
function getSavedLang() {
  try {
    const saved = localStorage.getItem('rainova_lang');
    return LANGS.includes(saved) ? saved : 'en';
  } catch (e) {
    return 'en';
  }
}

function getSavedTheme() {
  try {
    return localStorage.getItem('rainova_theme') === 'dark' ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
}

const I18N = { ta: TA, ...EXTRA_I18N };

const state = {
  page: 'overview',
  country: 'india',
  stateId: 'tamil_nadu',
  district: 'coimbatore',
  lang: getSavedLang(),
  theme: getSavedTheme(),
  month: 'jun',
  selectedDay: 12,
  activity: 'Sowing',
  crop: 'Paddy',
  date: '2027-06-18',
  farmerResult: false,
  search: '',
  districtFocus: 'coimbatore',
  risk: 'All',
  alert: 'a1',
  scoreMode: 'adjusted',
  menu: false
};

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isTa = () => state.lang === 'ta';
const L = () => I18N[state.lang] || null;
const T = (key, enVal) => (L() && L()[key] !== undefined ? L()[key] : enVal);
const unitMM = () => (L()?.unitMM || (isTa() ? 'மி.மீ' : 'mm'));
const trRegime = r => (L()?.regime?.[r] || (isTa() ? (REGIME_TA[r] || r) : r));
const trRisk = r => (L()?.risk?.[r] || (isTa() ? (RISK_TA[r] || r) : r));
const trTrend = t => (L()?.trend?.[t] || (isTa() ? (TREND_TA[t] || t) : t));
const locName = l => (isTa() ? (l.nameTa || l.name) : l.name);
const locRegion = l => (isTa() ? (l.regionTa || l.region) : l.region);
const locTakeaway = l => (isTa() ? (l.takeawayTa || l.takeaway) : l.takeaway);
const stateLabel = s => (L()?.stateNames?.[s.id] || (isTa() ? (s.nameTa || s.name) : s.name));

function getStatesOrRegions() {
  return INDIA_STATES;
}

function currentStateObj() {
  const list = getStatesOrRegions();
  return list.find(s => s.id === state.stateId) || list[0];
}

function currentDistrictList(stateObj = currentStateObj()) {
  return stateObj.districts || stateObj.locations || [];
}

function allLocations() {
  const out = [];
  for (const s of INDIA_STATES) out.push(...s.districts);
  return out;
}

function district() {
  const list = currentDistrictList();
  return list.find(d => d.id === state.district) || allLocations().find(d => d.id === state.district) || list[0];
}

function districtBy(id) {
  return allLocations().find(d => d.id === id) || currentDistrictList()[0];
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

function seeded(n) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function category(mm) {
  if (mm < 2.5) return RAIN[0];
  if (mm < 15.6) return RAIN[1];
  if (mm < 35.6) return RAIN[2];
  if (mm < 64.5) return RAIN[3];
  if (mm < 115.6) return RAIN[4];
  return RAIN[5];
}

function locationForecastDays(loc) {
  const locSeed = hashStr(loc.id) % 5000;
  const datesEn = ['6 Dec', '7 Dec', '8 Dec', '9 Dec', '10 Dec', '11 Dec', '12 Dec'];
  const datesTa = ['6 டிச', '7 டிச', '8 டிச', '9 டிச', '10 டிச', '11 டிச', '12 டிச'];
  const dates = L()?.decDates || (isTa() ? datesTa : datesEn);
  const wdays = L()?.weekdays || (isTa() ? WEEKDAYS_TA : WEEKDAYS_EN);
  const scale = Math.max(0.35, loc.rain7 / 86.4);
  return WEEKDAYS_EN.map((dayEn, idx) => {
    const r = seeded(locSeed + idx * 17);
    const mm = Math.round((1.5 + r * 28 * scale) * 10) / 10;
    const prob = Math.min(96, Math.round(18 + mm * 1.15 + seeded(locSeed + idx * 5) * 14));
    return {
      day: wdays[idx] || dayEn,
      date: dates[idx] || datesEn[idx],
      mm,
      prob
    };
  });
}

function monthDays(month) {
  const loc = district();
  const locOffset = hashStr(loc.id) % 1000;
  const out = [];
  for (let d = 1; d <= month.days; d++) {
    const seed = month.index * 40 + d + locOffset;
    const roll = seeded(seed);
    const regime = roll < 0.38 ? 'Active monsoon' : roll < 0.62 ? 'Break monsoon' : roll < 0.78 ? 'Low / depression' : roll < 0.92 ? 'Coastal / hill' : 'Western disturbance';
    const base = { 'Active monsoon': 22, 'Break monsoon': 2, 'Low / depression': 60, 'Coastal / hill': 30, 'Western disturbance': 12 }[regime];
    const mm = Math.round(base * (0.3 + seeded(seed + 7) * 1.9) * 10) / 10;
    const weekday = new Date(Date.UTC(2027, month.index, d)).getUTCDay();
    out.push({
      day: d,
      weekday,
      mm,
      regime,
      prob: Math.min(95, Math.round(20 + mm * 0.9 + seeded(seed + 3) * 15)),
      confidence: Math.round(60 + seeded(seed + 11) * 30)
    });
  }
  return out;
}

function rainLabel(r) {
  return L()?.rainLabels?.[r.key] || (isTa() ? r.labelTa : r.label);
}

function rainRange(r) {
  return L()?.rainRanges?.[r.key] || (isTa() ? r.rangeTa : r.range);
}

function rainBadge(mm) {
  const r = category(mm);
  return `<span class="rain-label ${r.class}">${rainLabel(r)}</span>`;
}

function riskBadge(r) {
  const cls = r === 'High attention' ? 'risk-high' : r === 'Elevated' ? 'risk-elevated' : 'risk-monitor';
  return `<span class="risk ${cls}">${trRisk(r)}</span>`;
}

function intro(title, desc, tag) {
  const t = tag || T('illustrativeData', 'ILLUSTRATIVE DATA');
  return `<div class="page-intro"><div><h2>${title}</h2><p>${desc}</p></div><span class="tag">${t}</span></div>`;
}

function cardHead(title, sub = '', right = '') {
  return `<div class="section-head"><div><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>`;
}

function navLabel(key, label) {
  return T(key, label);
}

function countryOptionsHtml() {
  return `<option value="india" selected>${T('countryIndia', 'India')}</option>`;
}

function stateOptionsHtml() {
  const cur = currentStateObj();
  const states = INDIA_STATES.filter(s => s.type === 'state');
  const uts = INDIA_STATES.filter(s => s.type === 'ut');
  return `<optgroup label="${T('optStates', 'States (28)')}">${states.map(s => `<option value="${s.id}" ${s.id === cur.id ? 'selected' : ''}>${esc(stateLabel(s))}</option>`).join('')}</optgroup>
          <optgroup label="${T('optUTs', 'Union Territories (8)')}">${uts.map(s => `<option value="${s.id}" ${s.id === cur.id ? 'selected' : ''}>${esc(stateLabel(s))}</option>`).join('')}</optgroup>`;
}

function districtOptionsHtml() {
  const list = currentDistrictList();
  return list.map(d => `<option value="${d.id}" ${d.id === state.district ? 'selected' : ''}>${esc(locName(d))}</option>`).join('');
}

function renderShell() {
  document.documentElement.lang = state.lang;
  document.title = T('pageTitleDoc', 'Rainova AI');

  $('#brandTitle').textContent = T('brandTitle', 'RAINOVA AI');
  $('#brandSub').textContent = T('brandSub', 'MONSOON REGIME FORECAST');
  $('#sidebarCaption').textContent = T('sidebarCaption', 'WORKSPACE');
  $('#seasonTitle').textContent = T('seasonTitle', 'Monsoon season');
  $('#seasonDates').textContent = T('seasonDates', 'June – September 2027');
  $('#sidebarTagline').innerHTML = T('sidebarTagline', 'Smarter rain forecasts,<br>one weather pattern at a time.');

  $('#sideNav').innerHTML = NAV.map(([key, icon, label]) =>
    `<button class="nav-link ${state.page === key ? 'active' : ''}" data-page="${key}"><span class="nav-icon">${icon}</span>${navLabel(key, label)}</button>`
  ).join('');
  $('#mobileNav').innerHTML = NAV.slice(0, 5).map(([key, icon, label]) =>
    `<button data-page="${key}" class="${state.page === key ? 'active' : ''}"><span>${icon}</span><span>${navLabel(key, label)}</span></button>`
  ).join('');

  $('#countrySelect').innerHTML = countryOptionsHtml();
  $('#stateSelect').innerHTML = stateOptionsHtml();
  $('#districtSelect').innerHTML = districtOptionsHtml();

  $('#countrySelect').setAttribute('aria-label', T('selectCountry', 'Select country'));
  $('#stateSelect').setAttribute('aria-label', T('selectState', 'Select state or union territory'));
  $('#districtSelect').setAttribute('aria-label', T('selectDistrict', 'Select district'));
  $('#countryLabel').textContent = T('selectCountry', 'Select country');
  $('#stateLabel').textContent = T('selectState', 'Select state or union territory');
  $('#locationLabel').textContent = T('selectDistrict', 'Select district');

  const langSel = $('#langSelect');
  if (langSel) langSel.value = state.lang;
  applyTheme(state.theme);
  const shareBtn = $('#shareBtn');
  if (shareBtn) {
    const shareLbl = T('shareLabel', 'Share link');
    shareBtn.setAttribute('aria-label', shareLbl);
    shareBtn.setAttribute('title', shareLbl);
  }
  const logoutBtn = $('#logoutBtn');
  if (logoutBtn) {
    const outLbl = T('logoutLabel', 'Sign out');
    logoutBtn.setAttribute('aria-label', outLbl);
    logoutBtn.setAttribute('title', outLbl);
  }
  $('#menuToggle').setAttribute('aria-label', isTa() ? 'வழிசெலுத்தலைத் திற' : 'Open navigation');
  $('#sideNav').setAttribute('aria-label', isTa() ? 'முதன்மை வழிசெலுத்தல்' : 'Main navigation');
  $('#mobileNav').setAttribute('aria-label', isTa() ? 'மொபைல் வழிசெலுத்தல்' : 'Mobile navigation');
  const brandEl = document.querySelector('.brand');
  if (brandEl) brandEl.setAttribute('aria-label', `${T('brandTitle', 'Rainova AI')} home`);
  $('#demoText').textContent = T('demo', 'DEMO · Sample data only');

  const title = NAV.find(n => n[0] === state.page)?.[2] || 'Overview';
  $('#pageTitle').textContent = navLabel(state.page, title);
  $('#crumb').textContent = T('crumb', 'RAINOVA AI · WEATHER INTELLIGENCE');
}

function home() {
  const loc = district();
  const list = currentDistrictList();
  const watchList = list.filter(d => d.risk !== 'Monitor');
  const watch = (watchList.length ? watchList : list).slice(0, 4);
  const days = locationForecastDays(loc);
  const shares = [
    ['Active monsoon', 38, '#0b4f8a'],
    ['Break monsoon', 24, '#1f6f96'],
    ['Low / depression', 16, '#10285c'],
    ['Coastal / hill', 14, '#0c6478'],
    ['Western disturbance', 8, '#3d5683']
  ];
  const roles = T('roles', [
    ['🌱', 'Farmers', 'Sowing, spraying and harvest windows', 'farmer'],
    ['⚑', 'District officers', 'Monitor rainfall patterns and risks', 'disaster'],
    ['▥', 'Forecasters', 'Compare model performance', 'scorecard'],
    ['⌖', 'Planners', 'Browse India states and districts', 'districts']
  ]);

  return `<section class="hero">
    <div class="hero-copy">
      <div class="hero-kicker"><span>◉</span> ${T('heroKicker', 'RAINOVA AI · WEATHER INTELLIGENCE')}</div>
      <h2>${T('hero', 'See the rain pattern. Plan with confidence.')}</h2>
      <p>${T('heroText', 'Regime-aware rainfall guidance by Rainova AI to help farmers, district teams and forecasters make clearer local decisions.')}</p>
      <div class="hero-actions">
        <button class="btn btn-primary" data-page="calendar">${T('calendarBtn', 'Explore season calendar')} ↗</button>
        <button class="btn btn-ghost" data-page="farmer">${T('farmerBtn', 'Get farmer guidance')} →</button>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true"><div class="sun"></div><div class="cloud"></div><div class="rain"></div></div>
  </section>

  <section class="stats-grid">
    <article class="stat-card">
      <div class="stat-top">${T('statRegime', 'Current regime')} <span class="stat-icon">☁</span></div>
      <div class="stat-value" style="font-size:20px">${esc(trRegime(loc.regime))}</div>
      <div class="stat-note">${T('statRegimeNote', 'Illustrative classification')}</div>
    </article>
    <article class="stat-card">
      <div class="stat-top">${T('statRain7', '7-day sample rainfall')} <span class="stat-icon">⌁</span></div>
      <div class="stat-value">${loc.rain7} <small style="font-size:12px">${unitMM()}</small></div>
      <div class="stat-note">${T('statSelectedLoc', 'Selected location:')} ${esc(locName(loc))}</div>
    </article>
    <article class="stat-card">
      <div class="stat-top">${T('statWatch', 'Locations to watch')} <span class="stat-icon">⚑</span></div>
      <div class="stat-value">${watchList.length}</div>
      <div class="stat-note">${esc(stateLabel(currentStateObj()))} · ${T('statWatchNote', 'Elevated / high')}</div>
    </article>
    <article class="stat-card">
      <div class="stat-top">${T('statConf', 'Model confidence')} <span class="stat-icon">◉</span></div>
      <div class="stat-value">${loc.confidence}%</div>
      <div class="stat-note">${T('statConfNote', 'Illustrative confidence score')}</div>
    </article>
  </section>

  <section class="section-grid">
    <article class="card">
      ${cardHead(T('modelSeesTitle', 'What the model sees'), T('modelSeesSub', 'Illustrative distribution across weather regimes'))}
      <div class="regime-bar">${shares.map(s => `<span style="width:${s[1]}%;background:${s[2]}" title="${esc(trRegime(s[0]))} ${s[1]}%"></span>`).join('')}</div>
      <div class="legend-grid">${shares.map(s => `<div class="legend-row"><i class="legend-dot" style="background:${s[2]}"></i>${esc(trRegime(s[0]))} <b style="margin-left:auto;color:var(--ink)">${s[1]}%</b></div>`).join('')}</div>
    </article>
    <article class="card">
      ${cardHead(T('nextMoveTitle', 'Plan your next move'), T('nextMoveSub', 'Quick pathways for different users'))}
      <div class="role-grid">${roles.map(r => `<button class="role-card" data-page="${r[3]}"><span class="role-icon">${r[0]}</span><span><b>${r[1]}</b><small>${r[2]}</small></span></button>`).join('')}</div>
    </article>
  </section>

  <section class="card" style="margin-top:16px">
    ${cardHead(
      T('outlookTitle', '7-day rainfall outlook'),
      `${T('outlookSubPrefix', 'Sample values')} · ${esc(locName(loc))} (${esc(stateLabel(currentStateObj()))}) · ${T('outlookMonth', 'December 2026')}`,
      `<button class="text-link" data-page="calendar">${T('openCalendar', 'Open calendar ↗')}</button>`
    )}
    <div class="forecast-grid">${days.map(d => `<div class="forecast-day"><b>${d.day}</b><small>${d.date}</small><div class="forecast-mm">${d.mm}<small style="font:10px inherit;color:#8296a6"> ${unitMM()}</small></div>${rainBadge(d.mm)}<small style="margin:8px 0 0">${d.prob}${T('chance', '% chance')}</small></div>`).join('')}</div>
  </section>

  <section class="section-grid">
    <article class="card">
      ${cardHead(T('watchTitle', 'Locations to watch'), `${esc(stateLabel(currentStateObj()))} · ${T('watchSub', 'Selected illustrative signals')}`, `<button class="text-link" data-page="disaster">${T('viewAll', 'View all ↗')}</button>`)}
      ${watch.map(d => `<div class="watch-row"><div><b>${esc(locName(d))}</b><small>${d.rain7} ${T('sample7dSuffix', 'mm · sample 7-day rainfall')}</small></div>${riskBadge(d.risk)}</div>`).join('')}
    </article>
    <article class="card">
      ${cardHead(T('clearerTitle', 'A clearer way to read rainfall'), T('clearerSub', 'The regime provides context around the number.'))}
      <div class="insight">${T('clearerBody', 'A 40 mm rainfall day can mean different things depending on the weather pattern. Rainova AI groups days into regimes, then presents local rainfall and confidence together to support better interpretation.')}</div>
      <button class="btn btn-soft" style="margin-top:15px" data-page="about">${T('understandProject', 'Understand the project →')}</button>
    </article>
  </section>`;
}

function calendarPage() {
  const m = MONTHS.find(x => x.key === state.month) || MONTHS[0];
  const monthLabel = x => (L()?.months?.[x.key] || (isTa() ? x.nameTa : x.name));
  const mName = monthLabel(m);
  const days = monthDays(m);
  const selected = days.find(x => x.day === state.selectedDay) || days[0];
  const weekdays = L()?.weekdays || (isTa() ? WEEKDAYS_TA : WEEKDAYS_EN);
  const loc = district();

  const cells = Array.from({ length: days[0].weekday }, () => '<div class="day-cell blank"></div>');
  cells.push(...days.map(d => `<button class="day-cell ${d.day === state.selectedDay ? 'selected' : ''}" data-day="${d.day}" aria-label="${mName} ${d.day}: ${d.mm} ${unitMM()}, ${rainLabel(category(d.mm))}"><span class="day-num">${d.day}</span><span class="day-mark" style="background:${category(d.mm).color}"></span><span class="day-mm">${d.mm} ${unitMM()}</span></button>`));
  const week = days.slice(0, 14);

  return `${intro(
    T('calTitle', 'Season calendar'),
    T('calDesc', 'Explore the illustrative monsoon season day by day. Select any date to inspect its rainfall class, regime and confidence.'),
    T('calSeasonTag', 'JUNE – SEPTEMBER 2027')
  )}
  <div class="toolbar">
    <div class="tab-group">${MONTHS.map(x => `<button class="tab ${state.month === x.key ? 'active' : ''}" data-month="${x.key}">${monthLabel(x)}</button>`).join('')}</div>
    <span class="tag">${esc(locName(loc))} · ${T('dailyRainUnit', 'Daily rainfall · mm')}</span>
  </div>
  <div class="calendar-layout">
    <article class="card calendar-card">
      ${cardHead(`${mName} 2027`, T('selectDateSub', 'Select a date to view its sample details'))}
      <div class="calendar-grid">${weekdays.map(d => `<div class="weekday">${d}</div>`).join('')}${cells.join('')}</div>
      <div class="calendar-legend">${RAIN.map(r => `<span><i style="background:${r.color}"></i>${rainLabel(r)}</span>`).join('')}</div>
    </article>
    <aside class="card">
      ${cardHead(T('selectedDay', 'Selected day'), `${mName} ${selected.day}, 2027`)}
      <span class="tag">${esc(trRegime(selected.regime))}</span>
      <div class="detail-number">${selected.mm} <small style="font:12px inherit;color:#8496a4">${T('mmPerDay', 'mm / day')}</small></div>
      ${rainBadge(selected.mm)}
      <div class="detail-meta">
        <div class="mini-metric"><small>${T('rainProb', 'Rain probability')}</small><b>${selected.prob}%</b></div>
        <div class="mini-metric"><small>${T('sampleConf', 'Sample confidence')}</small><b>${selected.confidence}%</b></div>
      </div>
      <div class="insight"><b>${T('whyPatternTitle', 'Why this pattern?')}</b><br>${L() ? `${esc(trRegime(selected.regime))} — ${T('whyPatternBody', '')}` : `${esc(selected.regime)} conditions are used as the context for this illustrative rainfall value. The rain class is calculated using the displayed daily thresholds.`}</div>
      <p style="font-size:9px;color:#899aa7;line-height:1.6;margin-top:14px">${T('calDisclaimer', 'This date is generated sample data and is not an operational forecast.')}</p>
    </aside>
  </div>
  <article class="card" style="margin-top:15px">
    ${cardHead(T('fortnightTitle', 'Fortnight rainfall pattern'), T('fortnightSub', 'Illustrative daily totals for the first two weeks'))}
    <div class="bar-chart">${week.map(d => `<div class="bar-col"><div class="bar-fill" style="height:${Math.max(4, Math.min(100, d.mm / 80 * 100))}%;background:${category(d.mm).color}" title="${d.mm} ${unitMM()}"></div><small>${d.day}</small></div>`).join('')}</div>
  </article>`;
}

function farmerPage() {
  const activities = ['Sowing', 'Spraying', 'Harvesting', 'Drying grain'];
  const crops = ['Paddy', 'Cotton', 'Groundnut', 'Banana', 'Other'];
  const dates = ['2027-06-18', '2027-06-21', '2027-06-24', '2027-06-27'];
  const datesTa = ['18 ஜூன், 2027', '21 ஜூன், 2027', '24 ஜூன், 2027', '27 ஜூன், 2027'];
  const dval = Math.max(0, dates.indexOf(state.date));
  const loc = district();
  const isSuitable = (state.activity === 'Drying grain' || state.activity === 'Harvesting') ? (dval === 0 || dval === 2) : (dval === 1);
  const verdict = state.farmerResult ? (isSuitable ? T('moreSuitable', 'More suitable') : T('waitReview', 'Wait and review')) : '';
  const actLabel = a => (L()?.activities?.[a] || a);
  const cropLabel = c => (L()?.crops?.[c] || c);
  const terms = T('terms', [
    ['Active monsoon', 'Widespread monsoon flow with repeated rain over an area.'],
    ['Break spell', 'A period when monsoon rain becomes weaker or less widespread.'],
    ['Heavy rainfall', 'A daily total from 64.5 mm to below 115.6 mm.'],
    ['Low-pressure system', 'A broad area of lower air pressure that can organise rain.']
  ]);

  const resultBody = isTa()
    ? `<b>${esc(locName(loc))}</b> (${esc(stateLabel(currentStateObj()))}) பகுதியில் <b>${esc(cropLabel(state.crop))}</b> பயிருக்கு <b>${esc(actLabel(state.activity))}</b> பணிக்கு தேர்ந்தெடுக்கப்பட்ட மாதிரி தேதி உள்ளூர் சரிபார்ப்பு தேவைப்படும் மழைச் சூழலைக் காட்டுகிறது. ${state.activity === 'Drying grain' ? 'முழு உலர்ந்த காலம், ஈரப்பதம் மற்றும் உள்ளூர் தரை நிலையைச் சரிபார்க்கவும்.' : 'செயல்படும் முன் மழை வாய்ப்பு, மண் ஈரம் மற்றும் பயிர் நிலையைக் கருத்தில் கொள்ளவும்.'}`
    : `For <b>${esc(actLabel(state.activity))}</b> · <b>${esc(cropLabel(state.crop))}</b> · <b>${esc(locName(loc))}</b> (${esc(stateLabel(currentStateObj()))}), the selected sample date shows a rainfall context that may need local review.`;

  return `${intro(
    T('farmerTitle', 'Farmer help'),
    T('farmerDesc', 'A simple planning guide that translates the sample rainfall outlook into practical questions. Always confirm conditions with local agricultural and official advisories.')
  )}
  <div class="card">
    ${cardHead(T('buildPlan', 'Build your activity plan'), T('buildPlanSub', 'Choose an activity, crop and preferred sample date'))}
    <div class="form-grid">
      <section><div class="wizard-step">${T('step1', 'STEP 01 · ACTIVITY')}</div><label class="field-label">${T('qActivity', 'What are you planning to do?')}</label><div class="choice-grid">${activities.map(a => `<button class="choice ${state.activity === a ? 'active' : ''}" data-activity="${a}">${actLabel(a)}</button>`).join('')}</div></section>
      <section><div class="wizard-step">${T('step2', 'STEP 02 · CROP')}</div><label class="field-label">${T('qCrop', 'Which crop are you working with?')}</label><div class="choice-grid">${crops.map(c => `<button class="choice ${state.crop === c ? 'active' : ''}" data-crop="${c}">${cropLabel(c)}</button>`).join('')}</div></section>
      <section><div class="wizard-step">${T('step3', 'STEP 03 · DATE')}</div><label class="field-label" for="farmerDate">${T('qDate', 'Choose a preferred sample date')}</label><select class="field-select" id="farmerDate">${dates.map((d, i) => `<option value="${d}" ${state.date === d ? 'selected' : ''}>${isTa() ? datesTa[i] : new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · ${[18.4, 4.2, 42.8, 1.2][i]} ${unitMM()}</option>`).join('')}</select></section>
      <section><div class="wizard-step">${T('yourLoc', 'YOUR LOCATION')}</div><label class="field-label">${T('selectedLocLabel', 'Selected location')}</label><div class="insight"><b>${esc(locName(loc))}</b> · ${esc(stateLabel(currentStateObj()))}<br>${T('currentContext', 'Current context:')} ${esc(trRegime(loc.regime))}. ${T('sampleConf', 'Sample confidence')} ${loc.confidence}%.</div></section>
    </div>
    <div style="display:flex;justify-content:flex-end;margin-top:18px"><button class="btn btn-blue" data-action="farmer-submit">${T('getGuidance', 'Get sample guidance →')}</button></div>
    ${state.farmerResult ? `<div class="result-card"><span class="result-label">${T('guidanceTag', 'ILLUSTRATIVE GUIDANCE · NOT AGRONOMIC ADVICE')}</span><h3>${verdict}</h3><p>${resultBody}</p><div class="detail-meta"><div class="mini-metric"><small>${T('sampleRain', 'Sample rainfall')}</small><b>${[18.4, 4.2, 42.8, 1.2][dval]} ${unitMM()}</b></div><div class="mini-metric"><small>${T('illConf', 'Illustrative confidence')}</small><b>${[82, 76, 79, 68][dval]}%</b></div></div><details><summary style="cursor:pointer;font-size:11px;font-weight:700;color:#155b83">${T('whyGuidance', 'Why this guidance?')}</summary><p>${T('whyGuidanceBody', 'This demo uses a small sample table based on activity type and rainfall. It does not use live weather, soil, crop-stage or local extension-service data. Check an official forecast and speak with a local agricultural officer before making decisions.')}</p></details></div>` : ''}
  </div>
  <section class="card" style="margin-top:15px">
    ${cardHead(T('weatherWords', 'Weather words made simple'), T('weatherWordsSub', 'A quick guide to the regime labels used in Rainova AI'))}
    <div class="terms-grid">${terms.map(([t, p]) => `<div class="term"><b>${t}</b><p>${p}</p></div>`).join('')}</div>
  </section>`;
}

const STATE_GEO_BOUNDS = {
  andhra_pradesh: [12.6, 19.1, 76.7, 84.8],
  arunachal_pradesh: [26.6, 29.5, 91.5, 97.4],
  assam: [24.1, 28.0, 89.7, 96.0],
  bihar: [24.3, 27.5, 83.3, 88.3],
  chhattisgarh: [17.8, 24.1, 80.2, 84.4],
  goa: [14.9, 15.8, 73.7, 74.3],
  gujarat: [20.1, 24.7, 68.1, 74.5],
  haryana: [27.6, 30.9, 74.5, 77.6],
  himachal_pradesh: [30.4, 33.2, 75.6, 79.0],
  jharkhand: [21.9, 25.3, 83.3, 87.9],
  karnataka: [11.6, 18.5, 74.0, 78.6],
  kerala: [8.3, 12.8, 74.8, 77.4],
  madhya_pradesh: [21.1, 26.9, 74.0, 82.8],
  maharashtra: [15.6, 22.0, 72.6, 80.9],
  manipur: [23.8, 25.7, 93.0, 94.8],
  meghalaya: [25.0, 26.1, 89.8, 92.8],
  mizoram: [21.9, 24.5, 92.2, 93.4],
  nagaland: [25.2, 27.0, 93.3, 95.2],
  odisha: [17.8, 22.6, 81.4, 87.5],
  punjab: [29.5, 32.5, 73.9, 76.9],
  rajasthan: [23.0, 30.2, 69.5, 78.3],
  sikkim: [27.1, 28.1, 88.0, 88.9],
  tamil_nadu: [8.08, 13.56, 76.23, 80.35],
  telangana: [15.8, 19.9, 77.2, 81.3],
  tripura: [22.9, 24.5, 91.1, 92.3],
  uttar_pradesh: [23.9, 30.4, 77.1, 84.6],
  uttarakhand: [28.7, 31.5, 77.6, 81.0],
  west_bengal: [21.5, 27.2, 85.8, 89.9],
  andaman_nicobar: [6.7, 13.7, 92.2, 94.3],
  chandigarh: [30.68, 30.79, 76.72, 76.84],
  dadra_nagar_daman_diu: [20.0, 20.8, 70.8, 73.2],
  delhi: [28.40, 28.88, 76.84, 77.34],
  jammu_kashmir: [32.3, 35.1, 73.7, 76.8],
  ladakh: [32.3, 37.0, 75.5, 79.9],
  lakshadweep: [8.2, 11.7, 71.9, 73.9],
  puducherry: [10.9, 12.0, 79.7, 79.9]
};

const DISTRICT_LATLON = {
  // Maharashtra
  'maharashtra__mumbai_city': [18.94, 72.83], 'maharashtra__mumbai_suburban': [19.12, 72.87],
  'maharashtra__pune': [18.52, 73.86], 'maharashtra__nagpur': [21.15, 79.09],
  'maharashtra__nashik': [20.00, 73.78], 'maharashtra__thane': [19.22, 72.98],
  'maharashtra__kolhapur': [16.70, 74.24], 'maharashtra__chhatrapati_sambhajinagar': [19.88, 75.34],
  'maharashtra__solapur': [17.66, 75.91], 'maharashtra__amravati': [20.93, 77.75],
  'maharashtra__ratnagiri': [16.99, 73.31],
  // Karnataka
  'karnataka__bengaluru_urban': [12.97, 77.59], 'karnataka__bengaluru_rural': [13.28, 77.55],
  'karnataka__mysuru': [12.30, 76.64], 'karnataka__dakshina_kannada': [12.91, 74.86],
  'karnataka__udupi': [13.34, 74.74], 'karnataka__kodagu': [12.42, 75.74],
  'karnataka__belagavi': [15.85, 74.50], 'karnataka__dharwad': [15.46, 75.01],
  'karnataka__kalaburagi': [17.33, 76.83], 'karnataka__shivamogga': [13.93, 75.57],
  'karnataka__ballari': [15.14, 76.92], 'karnataka__uttara_kannada': [14.80, 74.13],
  // Kerala
  'kerala__thiruvananthapuram': [8.52, 76.94], 'kerala__ernakulam': [9.98, 76.28],
  'kerala__kozhikode': [11.25, 75.78], 'kerala__thrissur': [10.53, 76.21],
  'kerala__kollam': [8.89, 76.61], 'kerala__palakkad': [10.78, 76.65],
  'kerala__alappuzha': [9.49, 76.34], 'kerala__idukki': [9.85, 76.97],
  'kerala__kottayam': [9.59, 76.52], 'kerala__kannur': [11.87, 75.37],
  'kerala__kasaragod': [12.50, 74.99], 'kerala__malappuram': [11.07, 76.07],
  'kerala__pathanamthitta': [9.26, 76.79], 'kerala__wayanad': [11.69, 76.13],
  // Telangana & Andhra Pradesh
  'telangana__hyderabad': [17.39, 78.49], 'telangana__warangal': [17.97, 79.59],
  'telangana__nizamabad': [18.67, 78.09], 'telangana__khammam': [17.25, 80.15],
  'telangana__karimnagar': [18.44, 79.13], 'telangana__adilabad': [19.67, 78.53],
  'andhra_pradesh__visakhapatnam': [17.69, 83.22], 'andhra_pradesh__ntr': [16.51, 80.65],
  'andhra_pradesh__guntur': [16.31, 80.44], 'andhra_pradesh__tirupati': [13.63, 79.42],
  'andhra_pradesh__chittoor': [13.22, 79.10], 'andhra_pradesh__kurnool': [15.83, 78.04],
  'andhra_pradesh__ananthapuramu': [14.68, 77.60], 'andhra_pradesh__kakinada': [16.99, 82.25],
  'andhra_pradesh__srikakulam': [18.30, 83.90], 'andhra_pradesh__ysr_kadapa': [14.47, 78.82],
  // West, North, Central & East
  'gujarat__ahmedabad': [23.02, 72.57], 'gujarat__surat': [21.17, 72.83],
  'gujarat__vadodara': [22.31, 73.19], 'gujarat__rajkot': [22.30, 70.80],
  'gujarat__gandhinagar': [23.22, 72.64], 'gujarat__kutch': [23.73, 69.86],
  'rajasthan__jaipur': [26.91, 75.79], 'rajasthan__jodhpur': [26.24, 73.02],
  'rajasthan__udaipur': [24.58, 73.71], 'rajasthan__kota': [25.21, 75.86],
  'rajasthan__ajmer': [26.45, 74.64], 'rajasthan__bikaner': [28.02, 73.31],
  'rajasthan__jaisalmer': [26.92, 70.91],
  'uttar_pradesh__lucknow': [26.85, 80.95], 'uttar_pradesh__varanasi': [25.32, 82.97],
  'uttar_pradesh__agra': [27.18, 78.01], 'uttar_pradesh__kanpur_nagar': [26.45, 80.33],
  'uttar_pradesh__prayagraj': [25.44, 81.85], 'uttar_pradesh__ayodhya': [26.79, 82.20],
  'uttar_pradesh__mathura': [27.49, 77.67], 'uttar_pradesh__gorakhpur': [26.76, 83.37],
  'uttar_pradesh__meerut': [28.98, 77.71], 'uttar_pradesh__gautam_buddha_nagar': [28.54, 77.39],
  'madhya_pradesh__bhopal': [23.26, 77.41], 'madhya_pradesh__indore': [22.72, 75.86],
  'madhya_pradesh__gwalior': [26.22, 78.18], 'madhya_pradesh__jabalpur': [23.18, 79.99],
  'madhya_pradesh__ujjain': [23.18, 75.78],
  'bihar__patna': [25.59, 85.14], 'bihar__gaya': [24.80, 85.00],
  'bihar__muzaffarpur': [26.12, 85.39], 'bihar__darbhanga': [26.15, 85.90],
  'west_bengal__kolkata': [22.57, 88.36], 'west_bengal__darjeeling': [27.04, 88.26],
  'west_bengal__howrah': [22.59, 88.26], 'west_bengal__jalpaiguri': [26.52, 88.72],
  'odisha__khordha': [20.18, 85.62], 'odisha__puri': [19.81, 85.83],
  'odisha__cuttack': [20.46, 85.88], 'odisha__sambalpur': [21.47, 83.97],
  'jharkhand__ranchi': [23.34, 85.31], 'jharkhand__dhanbad': [23.80, 86.43],
  'jharkhand__east_singhbhum': [22.80, 86.20],
  'chhattisgarh__raipur': [21.25, 81.63], 'chhattisgarh__bilaspur': [22.08, 82.14],
  // North, Hills & Northeast
  'punjab__amritsar': [31.63, 74.87], 'punjab__ludhiana': [30.90, 75.86],
  'punjab__jalandhar': [31.33, 75.58], 'punjab__patiala': [30.34, 76.39],
  'haryana__gurugram': [28.46, 77.03], 'haryana__faridabad': [28.41, 77.32],
  'haryana__panipat': [29.39, 76.96], 'haryana__kurukshetra': [29.97, 76.88],
  'himachal_pradesh__shimla': [31.10, 77.17], 'himachal_pradesh__kangra': [32.10, 76.27],
  'himachal_pradesh__kullu': [31.96, 77.11],
  'uttarakhand__dehradun': [30.32, 78.03], 'uttarakhand__haridwar': [29.95, 78.16],
  'uttarakhand__nainital': [29.39, 79.45],
  'jammu_kashmir__srinagar': [34.08, 74.80], 'jammu_kashmir__jammu': [32.73, 74.86],
  'ladakh__leh': [34.15, 77.58], 'ladakh__kargil': [34.55, 76.13],
  'goa__north_goa': [15.55, 73.82], 'goa__south_goa': [15.20, 74.05],
  'assam__kamrup_metropolitan': [26.14, 91.74], 'assam__dibrugarh': [27.47, 94.91],
  'arunachal_pradesh__papum_pare': [27.10, 93.62], 'arunachal_pradesh__tawang': [27.59, 91.86],
  'meghalaya__east_khasi_hills': [25.57, 91.89],
  'manipur__imphal_east': [24.82, 93.96], 'manipur__imphal_west': [24.80, 93.92],
  'mizoram__aizawl': [23.73, 92.72],
  'nagaland__kohima': [25.67, 94.11], 'nagaland__dimapur': [25.91, 93.73],
  'sikkim__gangtok': [27.33, 88.61],
  'tripura__west_tripura': [23.83, 91.29],
  // UTs
  'delhi__new_delhi': [28.61, 77.21], 'delhi__north_delhi': [28.70, 77.21],
  'delhi__south_delhi': [28.53, 77.22], 'delhi__east_delhi': [28.65, 77.29],
  'delhi__west_delhi': [28.65, 77.08], 'delhi__central_delhi': [28.65, 77.22],
  'chandigarh__chandigarh': [30.73, 76.78],
  'puducherry__puducherry': [11.94, 79.81], 'puducherry__karaikal': [10.93, 79.84],
  'andaman_nicobar__south_andaman': [11.62, 92.73], 'andaman_nicobar__nicobar': [7.90, 93.65],
  'lakshadweep__lakshadweep': [10.57, 72.64],
  'dadra_nagar_daman_diu__daman': [20.40, 72.83],
  'dadra_nagar_daman_diu__diu': [20.71, 70.99],
  'dadra_nagar_daman_diu__dadra_and_nagar_haveli': [20.18, 73.02]
};

const POLY_CACHE = {};

function getStatePolygons(stateId, pathStr) {
  if (POLY_CACHE[stateId]) return POLY_CACHE[stateId];
  const polys = [];
  const subpaths = String(pathStr || '').split('M').slice(1);
  for (const sp of subpaths) {
    const nums = sp.match(/-?\d+(?:\.\d+)?/g);
    if (!nums || nums.length < 6) continue;
    const pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) {
      pts.push([parseFloat(nums[i]), parseFloat(nums[i + 1])]);
    }
    polys.push(pts);
  }
  POLY_CACHE[stateId] = polys;
  return polys;
}

function isPointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function isPointInState(x, y, polys) {
  for (let i = 0; i < polys.length; i++) {
    if (isPointInPoly(x, y, polys[i])) return true;
  }
  return false;
}

function snapInsideState(px, py, stateId, mapData) {
  const polys = getStatePolygons(stateId, mapData.d);
  if (!polys.length) return [px, py];

  // Check point and small 4px margin so pin doesn't sit half-outside the stroke
  const isDeepInside = (x, y) => (
    isPointInState(x, y, polys) &&
    isPointInState(x + 4, y, polys) &&
    isPointInState(x - 4, y, polys) &&
    isPointInState(x, y + 4, polys) &&
    isPointInState(x, y - 4, polys)
  );

  if (isDeepInside(px, py)) return [px, py];

  // Radial inward search to keep coastal/border cities right at their nearest interior spot
  for (let r = 4; r <= 72; r += 4) {
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      const cx = Math.round((px + Math.cos(ang) * r) * 10) / 10;
      const cy = Math.round((py + Math.sin(ang) * r) * 10) / 10;
      if (isDeepInside(cx, cy)) return [cx, cy];
    }
  }

  // Fallback to closest guaranteed interior pin
  const pins = mapData.pins && mapData.pins.length ? mapData.pins : [[170, 205]];
  let best = pins[0];
  let bestDist = Infinity;
  for (const p of pins) {
    const d = Math.hypot(p[0] - px, p[1] - py);
    if (d < bestDist) { bestDist = d; best = p; }
  }
  return best;
}

function getDistrictPin(stateObj, selected, mapData) {
  const pins = mapData.pins && mapData.pins.length ? mapData.pins : [[170, 205]];
  const box = mapData.box || [28, 28, 284, 354];
  const [bx, by, bw, bh] = box;

  // Exact Tamil Nadu coordinates from TN_DETAILS, snapped inside traced outline
  if (stateObj.id === 'tamil_nadu' && selected && typeof selected.x === 'number' && typeof selected.y === 'number') {
    const px = bx + ((selected.x - 56) / (274 - 56)) * bw;
    const py = by + ((selected.y - 22) / (388 - 22)) * bh;
    return snapInsideState(
      Math.round(px * 10) / 10,
      Math.round(py * 10) / 10,
      stateObj.id,
      mapData
    );
  }

  // Exact geographic lat/lon projection for mapped Indian districts, snapped inside outline
  const latlon = selected ? DISTRICT_LATLON[selected.id] : null;
  const bounds = STATE_GEO_BOUNDS[stateObj.id];
  if (latlon && bounds) {
    const [latMin, latMax, lonMin, lonMax] = bounds;
    const [lat, lon] = latlon;
    const rx = Math.max(0.02, Math.min(0.98, (lon - lonMin) / Math.max(0.01, lonMax - lonMin)));
    const ry = Math.max(0.02, Math.min(0.98, (latMax - lat) / Math.max(0.01, latMax - latMin)));
    return snapInsideState(
      Math.round((bx + rx * bw) * 10) / 10,
      Math.round((by + ry * bh) * 10) / 10,
      stateObj.id,
      mapData
    );
  }

  // Fallback to guaranteed interior pin for remaining districts
  const pinIdx = selected ? (hashStr(selected.id) % pins.length) : 0;
  return pins[pinIdx];
}

function stateMapSvg(stateObj, focused, allInState) {
  const mapData = (window.RAINOVA_STATE_MAPS || {})[stateObj.id];
  if (!mapData) return stateOverviewPanel(stateObj, allInState);

  const selected = focused || allInState[0];
  const pt = getDistrictPin(stateObj, selected, mapData);

  const dark = state.theme === 'dark';
  const shapeFill = dark ? '#103152' : '#d6e8f0';
  const shapeStroke = dark ? '#38bdf8' : '#6c95b0';

  let pinMarkup = '';
  if (selected) {
    const fill = selected.risk === 'High attention' ? '#c8453b' : selected.risk === 'Elevated' ? '#e29a1f' : '#247ba5';
    const label = selected.id === 'nilgiris' && !isTa() ? 'Nilgiris' : locName(selected);
    const textX = pt[0] > 210 ? pt[0] - 13 : pt[0] < 130 ? pt[0] + 13 : pt[0];
    const textY = (pt[0] >= 130 && pt[0] <= 210) ? (pt[1] > 70 ? pt[1] - 15 : pt[1] + 21) : pt[1] + 4;
    const anchor = pt[0] > 210 ? 'end' : pt[0] < 130 ? 'start' : 'middle';
    pinMarkup = `<g class="map-point active" data-focus="${selected.id}" tabindex="0" role="button" aria-label="${esc(label)}">
      <circle cx="${pt[0]}" cy="${pt[1]}" r="14" fill="${fill}" fill-opacity="0.22" stroke="none"/>
      <circle cx="${pt[0]}" cy="${pt[1]}" r="8" fill="${fill}"/>
      <text x="${textX}" y="${textY}" text-anchor="${anchor}">${esc(label)}</text>
    </g>`;
  }

  return `<div class="map-panel">
    <svg viewBox="0 0 340 410" role="img" aria-label="${esc(stateLabel(stateObj))}">
      <path d="${mapData.d}" fill="${shapeFill}" stroke="${shapeStroke}" stroke-width="2.2" stroke-linejoin="round"/>
      ${pinMarkup}
    </svg>
    <div class="map-note">${T('tnMapNote', 'ILLUSTRATIVE REGIONAL VIEW · NOT TO SCALE')}</div>
  </div>`;
}

function stateOverviewPanel(stateObj, list) {
  const avgRain = (list.reduce((sum, x) => sum + x.rain7, 0) / Math.max(1, list.length)).toFixed(1);
  const attention = list.filter(x => x.risk !== 'Monitor').length;
  const kicker = stateObj.type === 'ut'
    ? T('stateKickerUT', 'UNION TERRITORY · INDIA')
    : T('stateKickerState', 'INDIAN STATE');
  const domRegime = stateObj.baseRegime || list[0]?.regime || 'Active monsoon';

  return `<div class="state-overview-panel">
    <div>
      <span class="state-overview-kicker">${kicker}</span>
      <h4 class="state-overview-title">${esc(stateLabel(stateObj))}</h4>
      <p style="font-size:11px;color:#5d778b;line-height:1.65;margin:0">${T('stateSummarySub', 'Illustrative sample overview for the selected state or union territory.')}</p>
    </div>
    <div class="state-overview-grid">
      <div class="mini-metric"><small>${T('totalDistricts', 'Districts')}</small><b>${list.length}</b></div>
      <div class="mini-metric"><small>${T('avg7dRain', 'Avg 7-day sample')}</small><b>${avgRain} ${unitMM()}</b></div>
      <div class="mini-metric"><small>${T('dominantRegime', 'Dominant regime')}</small><b style="font-size:14px">${esc(trRegime(domRegime))}</b></div>
      <div class="mini-metric"><small>${T('attentionCount', 'Elevated / high watch')}</small><b>${attention}</b></div>
    </div>
    <div class="insight">${T('stateSwitchTip', 'Select Tamil Nadu in the State dropdown to inspect the Tamil Nadu schematic district map.')}</div>
  </div>`;
}

function filteredLocationList() {
  const q = state.search.trim().toLowerCase();
  const list = currentDistrictList();
  if (!q) return list;
  return list.filter(d => [d.name, d.nameTa, d.region, d.regionTa].some(f => String(f || '').toLowerCase().includes(q)));
}

function renderLocationListItems(list) {
  return list.map(x => `<button class="district-item ${x.id === state.districtFocus ? 'active' : ''}" data-focus="${x.id}"><span><b>${esc(locName(x))}</b><small>${esc(locRegion(x))} · ${x.rain7} ${unitMM()} / ${isTa() ? '7 நா' : '7d'}</small></span>${riskBadge(x.risk)}</button>`).join('') || `<div class="empty-state">${T('noLocMatch', 'No locations match your search.')}</div>`;
}

function districtsPage() {
  const stateObj = currentStateObj();
  const allInState = currentDistrictList(stateObj);
  const list = filteredLocationList();
  const d = district();
  const hasMap = Boolean((window.RAINOVA_STATE_MAPS || {})[stateObj.id]);

  return `${intro(
    T('locTitle', 'India location explorer'),
    T('locDesc', 'Select India, drill down across all 28 Indian states and 8 union territories, and pick any district to view its illustrative monsoon outlook.')
  )}
  <article class="card" style="margin-bottom:15px">
    <div class="explorer-cascader">
      <div class="explorer-field">
        <label for="explorerCountry">${T('labelCountry', 'Country')}</label>
        <select class="field-select" id="explorerCountry">${countryOptionsHtml()}</select>
      </div>
      <div class="explorer-field">
        <label for="explorerState">${T('labelState', 'State / UT')}</label>
        <select class="field-select" id="explorerState">${stateOptionsHtml()}</select>
      </div>
      <div class="explorer-field">
        <label for="explorerDistrict">${T('labelDistrict', 'District')}</label>
        <select class="field-select" id="explorerDistrict">${districtOptionsHtml()}</select>
      </div>
    </div>
  </article>

  <div class="district-layout">
    <article class="card">
      ${cardHead(
        `${stateLabel(stateObj)} · ${T('tnMapTitle', 'regional map').replace(/^.*?·\s*/, '')}`,
        hasMap ? T('tnMapSub', 'Select a marker or a district from the list') : T('stateSummarySub', 'Illustrative overview for the selected state or union territory')
      )}
      ${stateMapSvg(stateObj, d, allInState)}
    </article>

    <article class="card">
      ${cardHead(T('locListTitle', `${stateLabel(stateObj)} · list`), `${list.length} ${T('locsShown', 'districts shown')}`)}
      <input class="search-input" id="districtSearch" value="${esc(state.search)}" placeholder="${T('searchLocPlaceholder', 'Search a district…')}" aria-label="${T('searchLocPlaceholder', 'Search districts')}" style="margin-bottom:12px">
      <div class="district-list">${renderLocationListItems(list)}</div>
    </article>
  </div>

  <article class="card" style="margin-top:15px">
    ${cardHead(locName(d), `${locRegion(d)} · ${T('selectedLocLabel', 'selected location')}`, `<span class="tag">${T('profileTag', 'SAMPLE LOCATION PROFILE')}</span>`)}
    <div class="district-detail-grid">
      <div class="mini-metric"><small>${T('illRegime', 'Illustrative regime')}</small><b style="font-size:14px">${esc(trRegime(d.regime))}</b></div>
      <div class="mini-metric"><small>${T('sample24', '24-hour sample')}</small><b>${d.rain24} ${unitMM()}</b></div>
      <div class="mini-metric"><small>${T('sample7', '7-day sample')}</small><b>${d.rain7} ${unitMM()}</b></div>
      <div class="mini-metric"><small>${T('sampleConf', 'Sample confidence')}</small><b>${d.confidence}%</b></div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px">
      ${rainBadge(d.rain24)}
      ${riskBadge(d.risk)}
      <span style="font-size:10px;color:#7b8f9f">${T('trendLabel', 'Trend:')} ${esc(trTrend(d.trend))}</span>
    </div>
    <p style="font-size:11px;color:#627b8e;line-height:1.7;margin:13px 0 0">${esc(locTakeaway(d))}</p>
  </article>`;
}

function disasterPage() {
  const q = state.search.trim().toLowerCase();
  const alerts = ALERTS.filter(a => {
    const loc = districtBy(a.district);
    const riskOk = state.risk === 'All' || a.level === state.risk;
    const searchOk = !q || loc.name.toLowerCase().includes(q) || (loc.nameTa || '').toLowerCase().includes(q);
    return riskOk && searchOk;
  });
  const a = alerts.find(x => x.id === state.alert) || alerts[0] || ALERTS[0];
  const aLoc = districtBy(a.district);

  return `${intro(
    T('disTitle', 'Disaster watch'),
    T('disDesc', 'A prototype view for exploring district monitoring signals and rainfall triggers. It is not an emergency warning system.')
  )}
  <div class="notice">${T('disNotice', '<b>Prototype only — not an official warning service.</b> All risk levels, rainfall triggers and timelines below are fabricated sample data. For real-time alerts, use official IMD and district administration channels.')}</div>
  <div class="toolbar">
    <label class="field-label" style="margin:0">${T('riskLevelLabel', 'Risk level')}</label>
    <select class="filter-select" id="riskFilter">
      ${['All', 'Monitor', 'Elevated', 'High attention'].map(lvl => `<option value="${lvl}" ${state.risk === lvl ? 'selected' : ''}>${trRisk(lvl)}</option>`).join('')}
    </select>
    <input class="search-input" id="alertSearch" value="${esc(state.search)}" placeholder="${T('filterPlace', 'Filter by location…')}" style="max-width:220px">
  </div>
  <div class="alert-grid">${alerts.map(x => `<button class="alert-card ${a.id === x.id ? 'active' : ''}" data-alert="${x.id}">${riskBadge(x.level)}<h3>${esc(isTa() ? x.titleTa : x.title)}</h3><p>${esc(isTa() ? x.summaryTa : x.summary)}</p><small>${esc(locName(districtBy(x.district)))} · ${x.confidence}% ${T('sampleConf', 'sample confidence')}</small></button>`).join('') || `<div class="empty-state">${T('noAlertMatch', 'No sample items match these filters.')}</div>`}</div>
  ${alerts.length ? `<div class="alert-detail">
    <article class="card">
      ${cardHead(isTa() ? a.titleTa : a.title, `${locName(aLoc)} · ${T('selectedSampleItem', 'selected sample item')}`)}
      <span class="tag">${T('triggerTag', 'TRIGGER')}</span>
      <p style="font-size:12px;color:#526f82;line-height:1.7">${esc(isTa() ? a.triggerTa : a.trigger)}</p>
      <div class="detail-meta">
        <div class="mini-metric"><small>${T('sampleConf', 'Sample confidence')}</small><b>${a.confidence}%</b></div>
        <div class="mini-metric"><small>${T('monLevel', 'Monitoring level')}</small><b style="font-size:15px">${trRisk(a.level)}</b></div>
      </div>
      ${cardHead(T('illTimeline', 'Illustrative timeline'))}
      <div class="timeline">${a.timeline.map(t => `<div class="timeline-item"><b>${isTa() ? t[2] : t[0]}</b><span>${isTa() ? t[3] : t[1]}</span></div>`).join('')}</div>
    </article>
    <article class="card">
      ${cardHead(T('whatToMonitor', 'What to monitor'), T('whatToMonitorSub', 'A planning checklist, not emergency instructions'))}
      <div class="check-list">${a.monitor.map(x => `<label><input type="checkbox"> ${esc(isTa() ? x[1] : x[0])}</label>`).join('')}</div>
      <div class="insight" style="margin-top:18px">${T('disInsight', 'Always follow official warnings and instructions from relevant authorities. This screen is only a demonstration of how monitoring information could be organised.')}</div>
    </article>
  </div>` : ''}`;
}

function scoreLine(mode) {
  const raw = mode === 'raw';
  const vals = raw ? [36, 50, 44, 67, 58, 72, 64] : [31, 43, 38, 55, 48, 60, 54];
  const obs = [30, 42, 35, 53, 46, 59, 52];
  const W = 640, H = 230, xx = i => 25 + i * 97, yy = v => 190 - v * 2.35;
  const points = a => a.map((v, i) => `${xx(i)},${yy(v)}`).join(' ');
  const labels = isTa() ? ['நா1', 'நா2', 'நா3', 'நா4', 'நா5', 'நா6', 'நா7'] : ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('rainComp', 'Illustrative comparison chart')}">
    <g stroke="#e5edf3" stroke-width="1">${[30, 50, 70].map(v => `<line x1="20" x2="625" y1="${yy(v)}" y2="${yy(v)}"/>`).join('')}</g>
    <polyline points="${points(obs)}" fill="none" stroke="#7fb8a4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="${points(vals)}" fill="none" stroke="${raw ? '#e29a1f' : '#0b4f8a'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${vals.map((v, i) => `<circle cx="${xx(i)}" cy="${yy(v)}" r="4" fill="${raw ? '#e29a1f' : '#0b4f8a'}"/>`).join('')}
    ${labels.map((t, i) => `<text x="${xx(i)}" y="215" text-anchor="middle" fill="#8195a5" font-size="10">${t}</text>`).join('')}
    <text x="23" y="15" fill="#8195a5" font-size="9">${T('chartAxis', 'ILLUSTRATIVE RAINFALL INDEX')}</text>
  </svg>`;
}

function scorecardPage() {
  const raw = state.scoreMode === 'raw';
  const defs = T('metricDefs', [
    ['MAE', 'Average size of the forecast error.', 'Lower is better'],
    ['RMSE', 'Penalises larger errors more strongly.', 'Lower is better'],
    ['Probability skill', 'How useful the rain-probability estimate is.', 'Higher is better'],
    ['Calibration', 'Whether stated probabilities match outcomes.', 'Closer to 1']
  ]);
  const headers = T('tableHeaders', ['Regime', 'MAE (mm)', 'RMSE (mm)', 'Probability skill', 'Calibration']);
  const rows = [
    ['Active monsoon', '13.8', '20.4', '0.59', '0.86'],
    ['Break monsoon', '8.2', '12.5', '0.55', '0.82'],
    ['Low / depression', '22.1', '31.6', '0.48', '0.75'],
    ['Coastal / hill', '16.4', '23.2', '0.61', '0.84'],
    ['Western disturbance', '12.9', '19.1', '0.52', '0.79']
  ];

  return `${intro(
    T('scoreTitle', 'Model scorecard'),
    T('scoreDesc', 'A transparent example of how raw forecasts and regime-aware adjustments could be compared. These numbers are illustrative only.'),
    T('scoreTag', 'EXAMPLE METRICS · NOT VALIDATED')
  )}
  <div class="notice">${T('scoreNotice', '<b>Example evaluation metrics — not validated results.</b> No actual forecast archive, observation dataset or verification run is connected to this prototype.')}</div>
  <div class="toolbar">
    <div class="tab-group">
      <button class="tab ${raw ? 'active' : ''}" data-score="raw">${T('rawForecast', 'Raw forecast')}</button>
      <button class="tab ${!raw ? 'active' : ''}" data-score="adjusted">${T('adjDemo', 'Regime-adjusted demo')}</button>
    </div>
    <span class="tag">${T('selectedView', 'Selected view:')} ${raw ? T('rawForecast', 'Raw forecast') : T('adjDemo', 'Regime-adjusted demo')}</span>
  </div>
  <div class="metric-grid">
    <div class="metric-card"><small>MAE · ${unitMM()}/${isTa() ? 'நாள்' : 'day'}</small><b>${raw ? '18.6' : '14.2'}</b><span>${raw ? T('maeSubRaw', 'Example baseline') : T('maeSubAdj', 'Example adjusted value')}</span></div>
    <div class="metric-card"><small>RMSE · ${unitMM()}/${isTa() ? 'நாள்' : 'day'}</small><b>${raw ? '27.4' : '21.8'}</b><span>${T('rmseSub', 'Illustrative error scale')}</span></div>
    <div class="metric-card"><small>${T('probSkill', 'Probability skill')}</small><b>${raw ? '0.42' : '0.57'}</b><span>${T('probSub', 'Higher can be better')}</span></div>
    <div class="metric-card"><small>${T('calibration', 'Calibration')}</small><b>${raw ? '0.71' : '0.83'}</b><span>${T('calSub', 'Illustrative reliability')}</span></div>
  </div>
  <div class="section-grid">
    <article class="card">
      ${cardHead(T('rainComp', 'Rainfall comparison'), T('rainCompSub', 'Illustrative seven-day comparison · not observed weather'))}
      <div class="chart-wrap">${scoreLine(state.scoreMode)}</div>
      <div class="chart-legend"><span><i style="background:#7fb8a4"></i>${T('sampleRef', 'Sample reference')}</span><span><i style="background:${raw ? '#e29a1f' : '#0b4f8a'}"></i>${raw ? T('rawForecast', 'Raw forecast') : T('adjDemo', 'Regime-adjusted demo')}</span></div>
    </article>
    <article class="card">
      ${cardHead(T('howToRead', 'How to read the metrics'), T('howToReadSub', 'Metric definitions in plain language'))}
      ${defs.map(([k, d, b]) => `<div class="watch-row"><div><b>${k}</b><small>${d}</small></div><span class="tag">${b}</span></div>`).join('')}
    </article>
  </div>
  <article class="card" style="margin-top:15px">
    ${cardHead(T('regimeTableTitle', 'Regime-wise example table'), T('regimeTableSub', 'Illustrative values only · no verification dataset attached'))}
    <div class="table-scroll"><table class="data-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><td>${esc(trRegime(row[0]))}</td>${row.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  </article>`;
}

function aboutPage() {
  const roles = T('roles', [
    ['🌱', 'Farmers', 'Plan field activities with more context.', 'farmer'],
    ['⚑', 'District teams', 'Organise monitoring information.', 'disaster'],
    ['▥', 'Forecasters', 'Compare model behaviour by regime.', 'scorecard'],
    ['⌖', 'Planners', 'Explore India states and districts.', 'districts']
  ]);
  const steps = T('aboutSteps', [
    ['01', 'Read the weather pattern', 'Group conditions into regimes such as active monsoon, break or low-pressure influence.'],
    ['02', 'Interpret local rainfall', 'View rainfall amount, probability and regime together across Indian states and districts.'],
    ['03', 'Communicate useful context', 'Present the information in language suited to different planning needs.']
  ]);
  const team = T('teamNames', ['Jaidev E', 'Jaswant M P', 'Jeevan D']);

  return `${intro(T('aboutTitle', 'About Rainova AI'), T('aboutDesc', 'A student prototype exploring how weather regimes can add context to rainfall forecasts.'))}
  <div class="about-grid">
    <article class="card about-block">
      <h3>${T('whyProject', 'Why Rainova AI?')}</h3>
      <p>${T('whyP1', 'Rainfall forecasts are often communicated as a number or probability. But rainfall patterns behave differently during an active monsoon spell, a break period, a low-pressure system or a coastal and hill-influenced setup. The same rainfall total can lead to different planning questions depending on the weather pattern and local setting.')}</p>
      <p>${T('whyP2', 'Rainova AI (Monsoon Regime Forecast) explores a regime-aware post-processing concept: first identify the broad weather pattern, then use that context to interpret and refine local rainfall guidance. The goal is to make forecast information easier to understand for people who need to plan around rain.')}</p>
      <h3 style="margin-top:24px">${T('whoBenefit', 'Who could benefit?')}</h3>
      <div class="role-grid">${roles.map(([ic, t, s]) => `<div class="role-card"><span class="role-icon">${ic}</span><span><b>${t}</b><small>${s}</small></span></div>`).join('')}</div>
    </article>
    <article class="card">
      ${cardHead(T('howWorks', 'How the concept works'), T('howWorksSub', 'A simplified view of the idea'))}
      <div class="about-steps">${steps.map(([n, t, p]) => `<div class="about-step"><span class="step-num">${n}</span><div><b>${t}</b><p>${p}</p></div></div>`).join('')}</div>
    </article>
  </div>
  <article class="card" style="margin-top:15px">
    ${cardHead(T('dailyCats', 'Daily rainfall categories'), T('dailyCatsSub', 'Classification thresholds used in this prototype'))}
    <div class="terms-grid">${RAIN.map(r => `<div class="term"><i class="legend-dot" style="display:inline-block;background:${r.color};margin-right:7px"></i><b>${rainLabel(r)}</b><p>${rainRange(r)}</p></div>`).join('')}</div>
  </article>
  <div class="section-grid">
    <article class="card">
      ${cardHead(T('impLimits', 'Important limitations'), T('impLimitsSub', 'Please read before interpreting any screen'))}
      <div class="notice" style="margin:0">${T('impLimitsBody', '<b>Demo only · Not an operational forecast.</b><br>All dates, rainfall values, districts, risk levels, confidence scores and model metrics in this project are illustrative sample data. The prototype is not connected to live weather observations or official forecast services. It must not be used for emergency, farming or infrastructure decisions. Always consult official IMD bulletins, district administration and relevant agricultural experts.')}</div>
    </article>
    <article class="card">
      ${cardHead(T('sihCardTitle', 'Rainova AI · SIH 2026 · Project SIH26080'), T('sihCardSub', 'Monsoon Regime Forecast'))}
      <p style="font-size:11px;color:#6d8395;line-height:1.7">${T('sihQuote', '“Smarter rain forecasts, one weather pattern at a time.”')}</p>
      <div class="team-grid">${team.map(name => `<div class="team-member"><span>${T('teamMember', 'TEAM MEMBER')}</span><b>${name}</b></div>`).join('')}</div>
    </article>
  </div>`;
}

const PAGES = {
  overview: home,
  calendar: calendarPage,
  farmer: farmerPage,
  districts: districtsPage,
  disaster: disasterPage,
  scorecard: scorecardPage,
  about: aboutPage
};

function render() {
  renderShell();
  $('#mainContent').innerHTML = (PAGES[state.page] || home)();
  $('#mainContent').focus({ preventScroll: true });
  $('#sidebar').classList.toggle('open', state.menu);
}

function navigate(page) {
  if (!PAGES[page]) return;
  state.page = page;
  state.menu = false;
  render();
  window.scrollTo(0, 0);
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}

function setCountry() {
  state.country = 'india';
  state.search = '';
  const list = getStatesOrRegions();
  const nextState = list.find(s => s.id === 'tamil_nadu') || list[0];
  state.stateId = nextState.id;
  const dists = currentDistrictList(nextState);
  const nextDist = dists.find(d => d.id === 'coimbatore') || dists[0];
  state.district = nextDist.id;
  state.districtFocus = nextDist.id;
  render();
  toast(`${T('toastLocChanged', 'Location changed to')} ${locName(nextDist)}`);
}

function setStateId(stateId) {
  state.stateId = stateId;
  state.search = '';
  const st = currentStateObj();
  const dists = currentDistrictList(st);
  const first = dists[0];
  state.district = first.id;
  state.districtFocus = first.id;
  render();
  toast(`${T('toastLocChanged', 'Selected')} ${stateLabel(st)} · ${locName(first)}`);
}

function setDistrictId(distId) {
  state.district = distId;
  state.districtFocus = distId;
  render();
  toast(`${T('toastLocChanged', 'Location changed to')} ${locName(district())}`);
}

document.addEventListener('click', e => {
  const target = e.target.closest('[data-page],[data-month],[data-day],[data-activity],[data-crop],[data-focus],[data-alert],[data-score],[data-action]');
  if (!target) return;
  if (target.dataset.page) { navigate(target.dataset.page); return; }
  if (target.dataset.month) { state.month = target.dataset.month; state.selectedDay = 12; render(); return; }
  if (target.dataset.day) { state.selectedDay = Number(target.dataset.day); render(); return; }
  if (target.dataset.activity) { state.activity = target.dataset.activity; state.farmerResult = false; render(); return; }
  if (target.dataset.crop) { state.crop = target.dataset.crop; state.farmerResult = false; render(); return; }
  if (target.dataset.focus) { setDistrictId(target.dataset.focus); return; }
  if (target.dataset.alert) { state.alert = target.dataset.alert; render(); return; }
  if (target.dataset.score) { state.scoreMode = target.dataset.score; render(); return; }
  if (target.dataset.action === 'farmer-submit') {
    state.farmerResult = true;
    render();
    toast(T('toastGuidance', 'Sample guidance generated'));
  }
});

document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.map-point[data-focus]')) {
    e.preventDefault();
    setDistrictId(e.target.dataset.focus);
  }
});

document.addEventListener('change', e => {
  if (e.target.id === 'countrySelect' || e.target.id === 'explorerCountry') {
    setCountry(e.target.value);
    return;
  }
  if (e.target.id === 'stateSelect' || e.target.id === 'explorerState') {
    setStateId(e.target.value);
    return;
  }
  if (e.target.id === 'districtSelect' || e.target.id === 'explorerDistrict') {
    setDistrictId(e.target.value);
    return;
  }
  if (e.target.id === 'farmerDate') {
    state.date = e.target.value;
    if (state.farmerResult) {
      state.farmerResult = false;
      render();
    }
    return;
  }
  if (e.target.id === 'riskFilter') {
    state.risk = e.target.value;
    render();
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'districtSearch') {
    state.search = e.target.value;
    const list = filteredLocationList();
    const card = e.target.closest('.card');
    card.querySelector('.district-list').innerHTML = renderLocationListItems(list);
    card.querySelector('.section-head p').textContent = `${list.length} ${T('locsShown', 'districts shown')}`;
  }
  if (e.target.id === 'alertSearch') {
    state.search = e.target.value;
    const cursor = e.target.selectionStart;
    render();
    const el = $('#alertSearch');
    if (el) { el.focus(); el.setSelectionRange(cursor, cursor); }
  }
});

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#06101e' : '#0b355d');
  const btn = $('#themeToggle');
  const loginBtn = $('#loginThemeToggle');
  const isDark = state.theme === 'dark';
  const label = isDark
    ? T('themeLight', 'Switch to light mode')
    : T('themeDark', 'Switch to dark mode');
  [btn, loginBtn].forEach(el => {
    if (!el) return;
    el.textContent = isDark ? '☀' : '☾';
    el.setAttribute('aria-label', label);
    el.setAttribute('title', label);
  });
  try {
    localStorage.setItem('rainova_theme', state.theme);
  } catch (e) {}
}

$('#themeToggle').addEventListener('click', () => {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  if (state.page === 'districts') render();
  toast(next === 'dark'
    ? T('themeToastDark', 'Dark mode enabled')
    : T('themeToastLight', 'Light mode enabled'));
});

$('#langSelect').addEventListener('change', e => {
  const nextLang = LANGS.includes(e.target.value) ? e.target.value : 'en';
  state.lang = nextLang;
  try {
    localStorage.setItem('rainova_lang', nextLang);
  } catch (err) {}
  render();
  const msg = nextLang === 'ta'
    ? TA.langToastTa
    : nextLang === 'en'
      ? TA.langToastEn
      : (I18N[nextLang]?.langToast || 'Language updated');
  toast(msg);
});

function buildShareUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set('page', state.page);
  url.searchParams.set('state', state.stateId);
  url.searchParams.set('district', state.district);
  url.searchParams.set('lang', state.lang);
  return url.toString();
}

function applyShareParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const p = params.get('page');
    const st = params.get('state');
    const d = params.get('district');
    const lg = params.get('lang');
    if (lg && LANGS.includes(lg)) state.lang = lg;
    if (p && PAGES[p]) state.page = p;
    if (st) {
      const stObj = INDIA_STATES.find(s => s.id === st);
      if (stObj) {
        state.stateId = stObj.id;
        const dists = currentDistrictList(stObj);
        const match = d && dists.find(item => item.id === d);
        const chosen = match || dists[0];
        if (chosen) {
          state.district = chosen.id;
          state.districtFocus = chosen.id;
        }
      }
    }
  } catch (e) {}
}

function copyFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

const shareBtnEl = $('#shareBtn');
if (shareBtnEl) {
  shareBtnEl.addEventListener('click', async () => {
    const shareUrl = buildShareUrl();
    const title = T('brandTitle', 'Rainova AI');
    const loc = district();
    const text = `${title} — ${locName(loc)}, ${stateLabel(currentStateObj())}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        copyFallback(shareUrl);
      }
    } catch (err) {
      copyFallback(shareUrl);
    }
    toast(T('shareToast', 'Share link copied to clipboard!'));
  });
}

applyShareParams();

$('#menuToggle').addEventListener('click', () => {
  state.menu = !state.menu;
  $('#sidebar').classList.toggle('open', state.menu);
});

document.addEventListener('click', e => {
  if (state.menu && !e.target.closest('#sidebar') && !e.target.closest('#menuToggle')) {
    state.menu = false;
    $('#sidebar').classList.remove('open');
  }
});

function initAiRain() {
  const canvas = $('#aiRainCanvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, rafId = 0;

  const drops = [];
  const clouds = [];
  const ripples = [];
  let lightning = null;
  let nextStrikeTimer = 110;
  let skyFlash = 0;

  function makeCloud(x) {
    const scale = 0.7 + Math.random() * 0.9;
    const puffs = [];
    const puffCount = 5 + Math.floor(Math.random() * 4);
    for (let i = 0; i < puffCount; i++) {
      puffs.push({
        dx: (i - (puffCount - 1) / 2) * (36 * scale) + (Math.random() - 0.5) * 14,
        dy: (Math.random() - 0.5) * (18 * scale) - (i === Math.floor(puffCount / 2) ? 10 * scale : 0),
        r: (32 + Math.random() * 26) * scale
      });
    }
    return {
      x: x !== undefined ? x : Math.random() * (w + 300) - 150,
      y: 16 + Math.random() * Math.min(180, h * 0.24),
      speed: 0.12 + Math.random() * 0.22,
      alpha: 0.35 + Math.random() * 0.3,
      scale,
      puffs
    };
  }

  function buildBolt(startX, startY, endY, depth = 0) {
    const segments = [];
    let cx = startX;
    let cy = startY;
    const steps = depth === 0 ? 11 + Math.floor(Math.random() * 6) : 5 + Math.floor(Math.random() * 4);
    const stepY = (endY - startY) / steps;
    for (let i = 0; i < steps; i++) {
      const nx = cx + (Math.random() - 0.5) * (depth === 0 ? 48 : 30);
      const ny = cy + stepY * (0.75 + Math.random() * 0.5);
      segments.push({ x1: cx, y1: cy, x2: nx, y2: ny });
      if (depth === 0 && i > 1 && i < steps - 2 && Math.random() < 0.32) {
        segments.push(...buildBolt(nx, ny, ny + (endY - ny) * (0.4 + Math.random() * 0.35), 1));
      }
      cx = nx;
      cy = ny;
    }
    return segments;
  }

  function triggerLightning() {
    const originCloud = clouds.length ? clouds[Math.floor(Math.random() * clouds.length)] : { x: w * 0.5, y: h * 0.12 };
    const startX = Math.max(60, Math.min(w - 60, originCloud.x + (Math.random() - 0.5) * 90));
    const startY = Math.max(30, originCloud.y + 12);
    const endY = startY + h * (0.34 + Math.random() * 0.36);
    lightning = {
      x: startX,
      y: startY,
      segments: buildBolt(startX, startY, endY, 0),
      alpha: 1,
      flicker: 2 + Math.floor(Math.random() * 2)
    };
    skyFlash = 0.26;
  }

  function resetEntities() {
    drops.length = 0;
    clouds.length = 0;
    ripples.length = 0;

    const cloudCount = Math.min(12, Math.max(6, Math.ceil(w / 170)));
    for (let i = 0; i < cloudCount; i++) {
      clouds.push(makeCloud((i / cloudCount) * (w + 260) - 130));
    }

    const dropCount = Math.min(150, Math.max(65, Math.floor((w * h) / 11500)));
    for (let i = 0; i < dropCount; i++) {
      const layer = Math.random(); // 0 = far, 1 = near
      drops.push({
        x: Math.random() * (w + 100),
        y: Math.random() * h,
        len: 12 + layer * 24,
        speed: 5.5 + layer * 8.5,
        drift: -1.1 - layer * 1.1,
        alpha: 0.14 + layer * 0.36,
        width: 0.65 + layer * 0.95,
        layer
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    resetEntities();
  }

  function drawClouds(dark) {
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      if (!reducedMotion) {
        c.x += c.speed;
        if (c.x - 180 > w) {
          c.x = -180;
          c.y = 14 + Math.random() * Math.min(175, h * 0.23);
        }
      }
      for (let p = 0; p < c.puffs.length; p++) {
        const pf = c.puffs[p];
        const px = c.x + pf.dx;
        const py = c.y + pf.dy;
        const grad = ctx.createRadialGradient(px, py - pf.r * 0.2, pf.r * 0.1, px, py, pf.r);
        if (dark) {
          const boost = skyFlash * 0.45;
          grad.addColorStop(0, `rgba(${Math.round(52 + boost * 130)}, ${Math.round(78 + boost * 145)}, ${Math.round(115 + boost * 130)}, ${(c.alpha * 0.72).toFixed(3)})`);
          grad.addColorStop(0.65, `rgba(20, 38, 64, ${(c.alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(10, 22, 40, 0)');
        } else {
          const boost = skyFlash * 0.3;
          grad.addColorStop(0, `rgba(${Math.round(186 + boost * 65)}, ${Math.round(205 + boost * 48)}, ${Math.round(224 + boost * 30)}, ${(c.alpha * 0.72).toFixed(3)})`);
          grad.addColorStop(0.65, `rgba(154, 179, 204, ${(c.alpha * 0.42).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(154, 179, 204, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, pf.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawLightning(dark) {
    if (skyFlash > 0.005) {
      ctx.fillStyle = dark
        ? `rgba(186, 230, 253, ${(skyFlash * 0.22).toFixed(3)})`
        : `rgba(255, 255, 255, ${(skyFlash * 0.34).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
      skyFlash *= 0.88;
    } else {
      skyFlash = 0;
    }

    if (!lightning) return;

    // Cloud-origin thunder glow
    const glow = ctx.createRadialGradient(lightning.x, lightning.y, 4, lightning.x, lightning.y, 180);
    glow.addColorStop(0, `rgba(${dark ? '186, 230, 253' : '224, 242, 254'}, ${(lightning.alpha * 0.48).toFixed(3)})`);
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lightning.x, lightning.y, 180, 0, Math.PI * 2);
    ctx.fill();

    // Outer electric aura
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = `rgba(${dark ? '96, 165, 250' : '56, 189, 248'}, ${(lightning.alpha * 0.45).toFixed(3)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i < lightning.segments.length; i++) {
      const s = lightning.segments[i];
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
    }
    ctx.stroke();

    // Bright natural core
    ctx.strokeStyle = `rgba(248, 250, 252, ${(lightning.alpha * 0.92).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    if (lightning.flicker > 0 && Math.random() < 0.35) {
      lightning.alpha = 0.9;
      lightning.flicker--;
      skyFlash = Math.max(skyFlash, 0.18);
    } else {
      lightning.alpha *= 0.82;
    }
    if (lightning.alpha < 0.04) lightning = null;
  }

  function drawFrame() {
    const dark = state.theme === 'dark';
    ctx.clearRect(0, 0, w, h);

    if (!reducedMotion) {
      nextStrikeTimer--;
      if (nextStrikeTimer <= 0) {
        triggerLightning();
        nextStrikeTimer = 180 + Math.floor(Math.random() * 260);
      }
    }

    drawClouds(dark);
    drawLightning(dark);

    // Natural multi-depth rain streaks
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      const rgb = dark
        ? (d.layer > 0.6 ? '186, 230, 253' : '125, 211, 252')
        : (d.layer > 0.6 ? '30, 86, 138' : '64, 118, 166');
      const a = dark ? d.alpha : d.alpha * 0.55;
      const tailX = d.x - d.drift * 2.4;
      const tailY = d.y - d.len;
      const grad = ctx.createLinearGradient(d.x, d.y, tailX, tailY);
      grad.addColorStop(0, `rgba(${rgb}, ${a.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = d.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      if (!reducedMotion) {
        d.x += d.drift;
        d.y += d.speed;
        if (d.y > h + 24 || d.x < -30) {
          if (d.y > h && ripples.length < 18 && Math.random() < 0.28) {
            ripples.push({
              x: d.x,
              y: h - 8 - Math.random() * 26,
              r: 2,
              maxR: 12 + Math.random() * 16,
              alpha: dark ? 0.34 : 0.22,
              rgb
            });
          }
          d.x = Math.random() * (w + 110);
          d.y = -15 - Math.random() * 65;
        }
      }
    }

    // Natural puddle splash ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 0.52;
      rp.alpha *= 0.94;
      ctx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.32, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (rp.r >= rp.maxR || rp.alpha < 0.02) ripples.splice(i, 1);
    }
  }

  function tick() {
    drawFrame();
    if (!reducedMotion && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(rafId);
    if (!document.hidden && !reducedMotion) rafId = requestAnimationFrame(tick);
  });

  if (reducedMotion) {
    drawFrame();
  } else {
    rafId = requestAnimationFrame(tick);
  }
}

function getSavedUser() {
  try {
    const raw = localStorage.getItem('rainova_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveUser(user) {
  try {
    localStorage.setItem('rainova_user', JSON.stringify(user));
  } catch (e) {}
}

function clearUser() {
  try {
    localStorage.removeItem('rainova_user');
  } catch (e) {}
}

function calcAgeFromDob(dobStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dobStr || '').trim());
  if (!match) return '';
  const y = Number(match[1]);
  const mo = Number(match[2]);
  const d = Number(match[3]);
  if (y < 1900) return '';
  const dob = new Date(y, mo - 1, d);
  if (dob.getFullYear() !== y || dob.getMonth() !== mo - 1 || dob.getDate() !== d) return '';
  const now = new Date();
  if (dob > now) return '';
  let age = now.getFullYear() - y;
  const mDiff = (now.getMonth() + 1) - mo;
  if (mDiff < 0 || (mDiff === 0 && now.getDate() < d)) age--;
  return age >= 0 && age <= 120 ? String(age) : '';
}

function setFieldInvalid(el, invalid) {
  if (!el) return;
  el.classList.toggle('is-invalid', Boolean(invalid));
  if (invalid) el.setAttribute('aria-invalid', 'true');
  else el.removeAttribute('aria-invalid');
}

function validateName(raw) {
  const clean = String(raw || '').trim().replace(/\s+/g, ' ');
  if (clean.length < 2 || clean.length > 60) return { ok: false, clean };
  const nameRe = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
  if (!nameRe.test(clean)) return { ok: false, clean };
  const compact = clean.replace(/[ .'-]/g, '').toLowerCase();
  if (compact.length < 2 || /^(.)\1+$/.test(compact)) return { ok: false, clean };
  return { ok: true, clean };
}

function validatePhone(raw) {
  const str = String(raw || '').trim();
  if (!/^[+\d\s()-]+$/.test(str)) return { ok: false, normalized: '' };
  let digits = str.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return { ok: false, normalized: digits };
  if (/^(\d)\1{9}$/.test(digits) || digits === '1234567890' || digits === '9876543210') {
    return { ok: false, normalized: digits };
  }
  return { ok: true, normalized: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` };
}

function syncAgeFromDob() {
  const dobEl = $('#loginDob');
  const ageEl = $('#loginAge');
  if (!dobEl || !ageEl) return;
  const computed = calcAgeFromDob(dobEl.value);
  ageEl.value = computed;
  if (dobEl.value && computed === '') {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    showLoginError(T('loginErrorDob', 'Please enter a valid past date of birth.'));
  } else if (computed !== '' && Number(computed) < 12) {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    showLoginError(T('loginErrorAge12', 'You must be at least 12 years old to sign in.'));
  } else {
    setFieldInvalid(dobEl, false);
    setFieldInvalid(ageEl, false);
    if (computed) showLoginError('');
  }
}

function renderLoginPage() {
  document.documentElement.lang = state.lang;
  document.title = T('pageTitleDoc', 'Rainova AI');
  applyTheme(state.theme);

  const lLang = $('#loginLangSelect');
  if (lLang) lLang.value = state.lang;

  $('#loginBrandTitle').textContent = T('brandTitle', 'RAINOVA AI');
  $('#loginBrandSub').textContent = T('brandSub', 'MONSOON REGIME FORECAST');
  $('#loginKicker').textContent = T('loginKicker', 'WEATHER INTELLIGENCE');
  $('#loginTitle').textContent = T('loginTitle', 'Welcome to Rainova AI');
  $('#loginSub').textContent = T('loginSub', 'Enter your details and sign in with your phone number to access the monsoon forecast workspace.');
  $('#loginNameLabel').textContent = T('loginNameLabel', 'Full Name');
  $('#loginName').placeholder = T('loginNamePh', 'Enter your name');
  $('#loginDobLabel').textContent = T('loginDobLabel', 'Date of Birth');
  const dobInput = $('#loginDob');
  if (dobInput) dobInput.max = new Date().toISOString().split('T')[0];
  $('#loginAgeLabel').textContent = T('loginAgeLabel', 'Age');
  $('#loginAge').placeholder = T('loginAgePh', 'Age');
  $('#loginPhoneLabel').textContent = T('loginPhoneLabel', 'Phone Number');
  $('#loginPhone').placeholder = T('loginPhonePh', '+91 98765 43210');
  $('#loginPhoneBtn').textContent = T('loginPhoneBtn', 'Continue with Phone Number →');
}

function showApp() {
  const gate = $('#loginGate');
  const shell = $('#appShell');
  if (gate) gate.hidden = true;
  if (shell) shell.hidden = false;
  render();
}

function showLogin() {
  const gate = $('#loginGate');
  const shell = $('#appShell');
  if (shell) shell.hidden = true;
  if (gate) gate.hidden = false;
  renderLoginPage();
}

function showLoginError(msg) {
  const errEl = $('#loginError');
  if (!errEl) return;
  if (!msg) {
    errEl.hidden = true;
    errEl.textContent = '';
  } else {
    errEl.textContent = msg;
    errEl.hidden = false;
  }
}

function completeLogin(method) {
  const nameEl = $('#loginName');
  const dobEl = $('#loginDob');
  const ageEl = $('#loginAge');
  const phoneEl = $('#loginPhone');

  const nameCheck = validateName(nameEl?.value);
  const dob = (dobEl?.value || '').trim();
  const computedAge = calcAgeFromDob(dob);
  if (ageEl) ageEl.value = computedAge;
  const ageVal = Number(computedAge || '');
  const phoneCheck = validatePhone(phoneEl?.value);

  setFieldInvalid(nameEl, false);
  setFieldInvalid(dobEl, false);
  setFieldInvalid(ageEl, false);
  setFieldInvalid(phoneEl, false);

  if (!nameCheck.ok) {
    setFieldInvalid(nameEl, true);
    nameEl?.focus();
    showLoginError(T('loginErrorName', 'Please enter a valid name (at least 2 letters, no numbers or symbols).'));
    return;
  }
  if (!dob || computedAge === '' || !Number.isFinite(ageVal) || ageVal < 0 || ageVal > 120) {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    dobEl?.focus();
    showLoginError(T('loginErrorDob', 'Please enter a valid past date of birth.'));
    return;
  }
  if (ageVal < 12) {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    dobEl?.focus();
    showLoginError(T('loginErrorAge12', 'You must be at least 12 years old to sign in.'));
    return;
  }
  if (method === 'phone' && !phoneCheck.ok) {
    setFieldInvalid(phoneEl, true);
    phoneEl?.focus();
    showLoginError(T('loginErrorPhone', 'Please enter a valid 10-digit mobile number (starting with 6–9).'));
    return;
  }

  showLoginError('');
  saveUser({
    name: nameCheck.clean,
    dob,
    age: ageVal,
    method,
    phone: method === 'phone' ? phoneCheck.normalized : ''
  });
  showApp();
  toast(`${T('loginWelcome', 'Welcome,')} ${nameCheck.clean}`);
}

const loginNameEl = $('#loginName');
if (loginNameEl) {
  loginNameEl.addEventListener('input', () => {
    if (validateName(loginNameEl.value).ok) {
      setFieldInvalid(loginNameEl, false);
      showLoginError('');
    }
  });
  loginNameEl.addEventListener('blur', () => {
    if (loginNameEl.value.trim() && !validateName(loginNameEl.value).ok) {
      setFieldInvalid(loginNameEl, true);
      showLoginError(T('loginErrorName', 'Please enter a valid name (at least 2 letters, no numbers or symbols).'));
    }
  });
}

const loginPhoneEl = $('#loginPhone');
if (loginPhoneEl) {
  loginPhoneEl.addEventListener('input', () => {
    loginPhoneEl.value = loginPhoneEl.value.replace(/[^+\d\s()-]/g, '');
    if (validatePhone(loginPhoneEl.value).ok) {
      setFieldInvalid(loginPhoneEl, false);
      showLoginError('');
    }
  });
  loginPhoneEl.addEventListener('blur', () => {
    if (loginPhoneEl.value.trim() && !validatePhone(loginPhoneEl.value).ok) {
      setFieldInvalid(loginPhoneEl, true);
      showLoginError(T('loginErrorPhone', 'Please enter a valid 10-digit mobile number (starting with 6–9).'));
    }
  });
}

const loginDobEl = $('#loginDob');
if (loginDobEl) {
  loginDobEl.addEventListener('input', syncAgeFromDob);
  loginDobEl.addEventListener('change', syncAgeFromDob);
}

const loginFormEl = $('#loginForm');
if (loginFormEl) {
  loginFormEl.addEventListener('submit', e => {
    e.preventDefault();
    completeLogin('phone');
  });
}

const loginThemeEl = $('#loginThemeToggle');
if (loginThemeEl) {
  loginThemeEl.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    toast(next === 'dark'
      ? T('themeToastDark', 'Dark mode enabled')
      : T('themeToastLight', 'Light mode enabled'));
  });
}

const loginLangEl = $('#loginLangSelect');
if (loginLangEl) {
  loginLangEl.addEventListener('change', e => {
    const nextLang = LANGS.includes(e.target.value) ? e.target.value : 'en';
    state.lang = nextLang;
    try { localStorage.setItem('rainova_lang', nextLang); } catch (err) {}
    renderLoginPage();
    const msg = nextLang === 'ta'
      ? TA.langToastTa
      : nextLang === 'en'
        ? TA.langToastEn
        : (I18N[nextLang]?.langToast || 'Language updated');
    toast(msg);
  });
}

const logoutEl = $('#logoutBtn');
if (logoutEl) {
  logoutEl.addEventListener('click', () => {
    clearUser();
    showLogin();
    toast(T('logoutToast', 'Signed out'));
  });
}

if (getSavedUser()) {
  showApp();
} else {
  showLogin();
}
initAiRain();
