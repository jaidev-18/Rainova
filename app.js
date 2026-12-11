// Rainova — Monsoon Regime Forecast (Main Application Script)

// Rainfall Classification Thresholds (IMD standard classes)
const RAIN_CLASSES = [
  { key: 'dry', label: 'Dry', range: '< 2.5 mm', color: '#94a3b8', badgeClass: 'text-bg-secondary' },
  { key: 'light', label: 'Light', range: '2.5 – < 15.6 mm', color: '#479f76', badgeClass: 'text-bg-success' },
  { key: 'moderate', label: 'Moderate', range: '15.6 – < 35.6 mm', color: '#2ea078', badgeClass: 'text-bg-success' },
  { key: 'rather', label: 'Rather heavy', range: '35.6 – < 64.5 mm', color: '#0d6efd', badgeClass: 'text-bg-primary' },
  { key: 'heavy', label: 'Heavy', range: '64.5 – < 115.6 mm', color: '#e29a1f', badgeClass: 'text-bg-warning' },
  { key: 'very', label: 'Very heavy', range: '≥ 115.6 mm', color: '#dc3545', badgeClass: 'text-bg-danger' }
];

const MONTHS = [
  { key: 'jun', name: 'June', days: 30, index: 5 },
  { key: 'jul', name: 'July', days: 31, index: 6 },
  { key: 'aug', name: 'August', days: 31, index: 7 },
  { key: 'sep', name: 'September', days: 30, index: 8 }
];

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LANGS = ['en', 'ta', 'te', 'kn', 'ml', 'hi'];

// Sample Disaster Monitoring Items (all valid Indian districts)
const ALERTS = [
  {
    id: 'a1',
    district: 'nilgiris',
    level: 'High attention',
    title: 'Heavy hill-rain sequence',
    summary: 'Three consecutive sample days above 64.5 mm on western slopes.',
    trigger: 'Coastal / hill regime · sample 7-day total above 200 mm',
    confidence: 84,
    timeline: [
      'Sample regime shift toward coastal / hill',
      'Rather heavy sample rain · 52 mm',
      'Heavy sample rain · 71.6 mm',
      'Illustrative peak period'
    ],
    monitor: [
      'Slope and landslide-prone stretches',
      'Hill road conditions',
      'Reservoir inflows',
      'Updates from official IMD bulletins'
    ]
  },
  {
    id: 'a2',
    district: 'thanjavur',
    level: 'High attention',
    title: 'Delta waterlogging watch',
    summary: 'Low-pressure bands bring repeated rather heavy sample rain to the delta.',
    trigger: 'Low / depression regime · repeated moderate-to-heavy sample rain',
    confidence: 79,
    timeline: [
      'Low-pressure pattern in sample data',
      'Moderate sample rain · 28 mm',
      'Rather heavy sample rain · 42.8 mm'
    ],
    monitor: [
      'Field drainage channels',
      'Low-lying paddy plots',
      'Canal levels',
      'Official district advisories'
    ]
  },
  {
    id: 'a3',
    district: 'cuddalore',
    level: 'Elevated',
    title: 'Coastal rainfall watch',
    summary: 'Short-duration heavier bursts appear in the illustrative coastal outlook.',
    trigger: 'Coastal low pattern · sample 24-hour total 38 mm',
    confidence: 74,
    timeline: [
      'Coastal regime indicated',
      'Moderate sample rain',
      'Rather heavy sample burst'
    ],
    monitor: [
      'Urban drainage points',
      'Coastal road conditions',
      'Local rain-gauge updates'
    ]
  },
  {
    id: 'a4',
    district: 'maharashtra__mumbai_city',
    level: 'High attention',
    title: 'West coast monsoon surge',
    summary: 'Sustained onshore Arabian Sea winds drive high 7-day coastal totals.',
    trigger: 'Active monsoon regime · elevated Konkan coastal rain bands',
    confidence: 85,
    timeline: [
      'Strong westerly monsoon surge',
      'Rather heavy coastal bands · 46 mm',
      'Heavy coastal showers · 68 mm'
    ],
    monitor: [
      'Low-lying coastal transit routes',
      'High-tide and drainage overlap',
      'Official municipal bulletins'
    ]
  },
  {
    id: 'a5',
    district: 'kerala__idukki',
    level: 'Elevated',
    title: 'Western Ghats hill-rain watch',
    summary: 'Repeated monsoon surges keep weekly rainfall totals elevated across Idukki hills.',
    trigger: 'Coastal / hill regime · sample 7-day total 189.4 mm',
    confidence: 83,
    timeline: [
      'Onshore winds intensify along Ghats',
      'Rather heavy rain · 49 mm',
      'Sustained hill showers · 58.3 mm'
    ],
    monitor: [
      'River basin water levels',
      'Dam and reservoir releases',
      'State meteorological advisories'
    ]
  }
];

const NAV_ITEMS = [
  { key: 'overview', icon: '&#8962;', label: 'Overview' },
  { key: 'calendar', icon: '&#9638;', label: 'Season Calendar' },
  { key: 'farmer', icon: '&#9752;', label: 'Farmer Help' },
  { key: 'districts', icon: '&#8982;', label: 'Locations' },
  { key: 'disaster', icon: '&#9873;', label: 'Disaster Watch' },
  { key: 'scorecard', icon: '&#9636;', label: 'Scorecard' },
  { key: 'about', icon: '&#9432;', label: 'About' }
];

// Geographic bounds [minLat, maxLat, minLon, maxLon] for SVG state pin mapping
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
  'maharashtra__mumbai_city': [18.94, 72.83], 'maharashtra__mumbai_suburban': [19.12, 72.87],
  'maharashtra__pune': [18.52, 73.86], 'maharashtra__nagpur': [21.15, 79.09],
  'maharashtra__nashik': [20.00, 73.78], 'maharashtra__thane': [19.22, 72.98],
  'maharashtra__kolhapur': [16.70, 74.24], 'maharashtra__chhatrapati_sambhajinagar': [19.88, 75.34],
  'maharashtra__solapur': [17.66, 75.91], 'maharashtra__amravati': [20.93, 77.75],
  'maharashtra__ratnagiri': [16.99, 73.31],
  'karnataka__bengaluru_urban': [12.97, 77.59], 'karnataka__bengaluru_rural': [13.28, 77.55],
  'karnataka__mysuru': [12.30, 76.64], 'karnataka__dakshina_kannada': [12.91, 74.86],
  'karnataka__udupi': [13.34, 74.74], 'karnataka__kodagu': [12.42, 75.74],
  'karnataka__belagavi': [15.85, 74.50], 'karnataka__dharwad': [15.46, 75.01],
  'karnataka__kalaburagi': [17.33, 76.83], 'karnataka__shivamogga': [13.93, 75.57],
  'karnataka__ballari': [15.14, 76.92], 'karnataka__uttara_kannada': [14.80, 74.13],
  'kerala__thiruvananthapuram': [8.52, 76.94], 'kerala__ernakulam': [9.98, 76.28],
  'kerala__kozhikode': [11.25, 75.78], 'kerala__thrissur': [10.53, 76.21],
  'kerala__kollam': [8.89, 76.61], 'kerala__palakkad': [10.78, 76.65],
  'kerala__alappuzha': [9.49, 76.34], 'kerala__idukki': [9.85, 76.97],
  'kerala__kottayam': [9.59, 76.52], 'kerala__kannur': [11.87, 75.37],
  'kerala__kasaragod': [12.50, 74.99], 'kerala__malappuram': [11.07, 76.07],
  'kerala__pathanamthitta': [9.26, 76.79], 'kerala__wayanad': [11.69, 76.13],
  'telangana__hyderabad': [17.39, 78.49], 'telangana__warangal': [17.97, 79.59],
  'telangana__nizamabad': [18.67, 78.09], 'telangana__khammam': [17.25, 80.15],
  'telangana__karimnagar': [18.44, 79.13], 'telangana__adilabad': [19.67, 78.53],
  'andhra_pradesh__visakhapatnam': [17.69, 83.22], 'andhra_pradesh__ntr': [16.51, 80.65],
  'andhra_pradesh__guntur': [16.31, 80.44], 'andhra_pradesh__tirupati': [13.63, 79.42],
  'andhra_pradesh__chittoor': [13.22, 79.10], 'andhra_pradesh__kurnool': [15.83, 78.04],
  'andhra_pradesh__ananthapuramu': [14.68, 77.60], 'andhra_pradesh__kakinada': [16.99, 82.25],
  'andhra_pradesh__srikakulam': [18.30, 83.90], 'andhra_pradesh__ysr_kadapa': [14.47, 78.82],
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

// Application State
const state = {
  page: 'overview',
  country: 'india',
  stateId: 'tamil_nadu',
  district: 'coimbatore',
  districtFocus: 'coimbatore',
  lang: loadSavedLang(),
  theme: loadSavedTheme(),
  month: 'jun',
  selectedDay: 12,
  activity: 'Sowing',
  crop: 'Paddy',
  date: '2027-06-18',
  farmerResult: false,
  search: '',
  risk: 'All',
  alert: 'a1',
  scoreMode: 'adjusted',
  menuOpen: false
};

// --- Storage Helpers ---
function loadSavedLang() {
  try {
    const saved = localStorage.getItem('rainova_lang');
    if (LANGS.indexOf(saved) !== -1) return saved;
  } catch (e) {}
  return 'en';
}

function loadSavedTheme() {
  try {
    if (localStorage.getItem('rainova_theme') === 'dark') return 'dark';
  } catch (e) {}
  return 'light';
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

// --- Translation Helpers ---
function getLangDict() {
  if (typeof RAINOVA_I18N !== 'undefined' && RAINOVA_I18N[state.lang]) {
    return RAINOVA_I18N[state.lang];
  }
  return null;
}

function getText(key, fallback) {
  const dict = getLangDict();
  if (dict && dict[key] !== undefined) return dict[key];
  return fallback;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function unitMM() {
  return getText('unitMM', 'mm');
}

function translateRegime(name) {
  const dict = getLangDict();
  if (dict && dict.regime && dict.regime[name]) return dict.regime[name];
  return name;
}

function translateRisk(name) {
  const dict = getLangDict();
  if (dict && dict.risk && dict.risk[name]) return dict.risk[name];
  return name;
}

function translateTrend(name) {
  const dict = getLangDict();
  if (dict && dict.trend && dict.trend[name]) return dict.trend[name];
  return name;
}

function getStateLabel(stateObj) {
  const dict = getLangDict();
  if (dict && dict.stateNames && dict.stateNames[stateObj.id]) {
    return dict.stateNames[stateObj.id];
  }
  return stateObj.name;
}

function getDistrictLabel(loc) {
  if (state.lang === 'ta' && loc.nameTa) return loc.nameTa;
  return loc.name;
}

function getRegionLabel(loc) {
  if (state.lang === 'ta' && loc.regionTa) return loc.regionTa;
  return loc.region;
}

function getTakeawayText(loc) {
  if (state.lang === 'ta' && loc.takeawayTa) return loc.takeawayTa;
  return loc.takeaway;
}

// --- Location Data Helpers ---
function getCurrentState() {
  for (let i = 0; i < INDIA_STATES.length; i++) {
    if (INDIA_STATES[i].id === state.stateId) return INDIA_STATES[i];
  }
  return INDIA_STATES[0];
}

function getDistrictList(stateObj) {
  const target = stateObj || getCurrentState();
  return target.districts || [];
}

function findDistrictById(id) {
  for (let i = 0; i < INDIA_STATES.length; i++) {
    const dists = INDIA_STATES[i].districts;
    for (let j = 0; j < dists.length; j++) {
      if (dists[j].id === id) return dists[j];
    }
  }
  return getDistrictList()[0];
}

function getCurrentDistrict() {
  const list = getDistrictList();
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === state.district) return list[i];
  }
  return findDistrictById(state.district) || list[0];
}

// --- Deterministic Sample Numbers ---
function getHashNumber(str) {
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    sum = (sum * 31 + str.charCodeAt(i)) % 100000;
  }
  return sum;
}

function getSampleDecimal(seed) {
  const val = Math.abs(Math.sin(seed + 1)) * 1000;
  return val - Math.floor(val);
}

function getRainClass(mm) {
  if (mm < 2.5) return RAIN_CLASSES[0];
  if (mm < 15.6) return RAIN_CLASSES[1];
  if (mm < 35.6) return RAIN_CLASSES[2];
  if (mm < 64.5) return RAIN_CLASSES[3];
  if (mm < 115.6) return RAIN_CLASSES[4];
  return RAIN_CLASSES[5];
}

function getRainLabel(rainObj) {
  const dict = getLangDict();
  if (dict && dict.rainLabels && dict.rainLabels[rainObj.key]) {
    return dict.rainLabels[rainObj.key];
  }
  return rainObj.label;
}

function getRainRange(rainObj) {
  const dict = getLangDict();
  if (dict && dict.rainRanges && dict.rainRanges[rainObj.key]) {
    return dict.rainRanges[rainObj.key];
  }
  return rainObj.range;
}

function buildRainBadge(mm) {
  const cat = getRainClass(mm);
  return '<span class="badge ' + cat.badgeClass + ' mt-1">' + escapeHtml(getRainLabel(cat)) + '</span>';
}

function buildRiskBadge(risk) {
  let cls = 'text-bg-success';
  if (risk === 'High attention') cls = 'text-bg-danger';
  else if (risk === 'Elevated') cls = 'text-bg-warning';
  return '<span class="badge ' + cls + '">' + escapeHtml(translateRisk(risk)) + '</span>';
}

function getOutlookDays(loc) {
  const locSeed = getHashNumber(loc.id) % 5000;
  const datesEn = ['6 Dec', '7 Dec', '8 Dec', '9 Dec', '10 Dec', '11 Dec', '12 Dec'];
  const dict = getLangDict();
  const dates = (dict && dict.decDates) ? dict.decDates : datesEn;
  const wdays = (dict && dict.weekdays) ? dict.weekdays : WEEKDAYS_EN;
  const scale = Math.max(0.35, loc.rain7 / 86.4);
  const days = [];

  for (let i = 0; i < 7; i++) {
    const r = getSampleDecimal(locSeed + i * 17);
    const mm = Math.round((1.5 + r * 28 * scale) * 10) / 10;
    const prob = Math.min(96, Math.round(18 + mm * 1.15 + getSampleDecimal(locSeed + i * 5) * 14));
    days.push({
      day: wdays[i] || WEEKDAYS_EN[i],
      date: dates[i] || datesEn[i],
      mm: mm,
      prob: prob
    });
  }
  return days;
}

function getMonthDays(monthObj) {
  const loc = getCurrentDistrict();
  const locOffset = getHashNumber(loc.id) % 1000;
  const result = [];
  const baseValues = {
    'Active monsoon': 22,
    'Break monsoon': 2,
    'Low / depression': 60,
    'Coastal / hill': 30,
    'Western disturbance': 12
  };

  for (let d = 1; d <= monthObj.days; d++) {
    const seed = monthObj.index * 40 + d + locOffset;
    const roll = getSampleDecimal(seed);
    let regime = 'Western disturbance';
    if (roll < 0.38) regime = 'Active monsoon';
    else if (roll < 0.62) regime = 'Break monsoon';
    else if (roll < 0.78) regime = 'Low / depression';
    else if (roll < 0.92) regime = 'Coastal / hill';

    const mm = Math.round(baseValues[regime] * (0.3 + getSampleDecimal(seed + 7) * 1.9) * 10) / 10;
    const weekday = new Date(Date.UTC(2027, monthObj.index, d)).getUTCDay();

    result.push({
      day: d,
      weekday: weekday,
      mm: mm,
      regime: regime,
      prob: Math.min(95, Math.round(20 + mm * 0.9 + getSampleDecimal(seed + 3) * 15)),
      confidence: Math.round(60 + getSampleDecimal(seed + 11) * 30)
    });
  }
  return result;
}

// --- Toast & Theme Controls ---
function showToast(message) {
  const toastEl = document.getElementById('toast');
  const bodyEl = document.getElementById('toastBody');
  if (!toastEl || !bodyEl) return;
  bodyEl.textContent = message;

  if (window.bootstrap && window.bootstrap.Toast) {
    const instance = window.bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2300 });
    instance.show();
  } else {
    toastEl.classList.add('show');
    setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2300);
  }
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-bs-theme', state.theme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', state.theme === 'dark' ? '#0b1626' : '#0b355d');
  }

  const isDark = state.theme === 'dark';
  const label = isDark ? getText('themeLight', 'Switch to light mode') : getText('themeDark', 'Switch to dark mode');
  const symbol = isDark ? '\u2600' : '\u263E';

  const buttons = [document.getElementById('themeToggle'), document.getElementById('loginThemeToggle')];
  for (let i = 0; i < buttons.length; i++) {
    const btn = buttons[i];
    if (!btn) continue;
    btn.textContent = symbol;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  try {
    localStorage.setItem('rainova_theme', state.theme);
  } catch (e) {}
}

// --- Dropdown Option Builders ---
function buildCountryOptions() {
  return '<option value="india" selected>' + escapeHtml(getText('countryIndia', 'India')) + '</option>';
}

function buildStateOptions() {
  const cur = getCurrentState();
  let statesHtml = '';
  let utsHtml = '';

  for (let i = 0; i < INDIA_STATES.length; i++) {
    const s = INDIA_STATES[i];
    const sel = s.id === cur.id ? ' selected' : '';
    const opt = '<option value="' + s.id + '"' + sel + '>' + escapeHtml(getStateLabel(s)) + '</option>';
    if (s.type === 'state') statesHtml += opt;
    else utsHtml += opt;
  }

  return '<optgroup label="' + escapeHtml(getText('optStates', 'States (28)')) + '">' + statesHtml + '</optgroup>' +
         '<optgroup label="' + escapeHtml(getText('optUTs', 'Union Territories (8)')) + '">' + utsHtml + '</optgroup>';
}

function buildDistrictOptions() {
  const list = getDistrictList();
  let html = '';
  for (let i = 0; i < list.length; i++) {
    const d = list[i];
    const sel = d.id === state.district ? ' selected' : '';
    html += '<option value="' + d.id + '"' + sel + '>' + escapeHtml(getDistrictLabel(d)) + '</option>';
  }
  return html;
}

// --- Page Heading Helper ---
function buildPageIntro(title, desc, tag) {
  const badgeText = tag || getText('illustrativeData', 'ILLUSTRATIVE DATA');
  return '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">' +
    '<div><h2 class="h3 fw-bold mb-1">' + title + '</h2>' +
    '<p class="text-body-secondary small mb-0">' + desc + '</p></div>' +
    '<span class="badge rounded-pill bg-body-tertiary border text-body">' + badgeText + '</span>' +
    '</div>';
}

// --- Shell Rendering ---
function renderShell() {
  document.documentElement.lang = state.lang;
  document.title = getText('pageTitleDoc', 'Rainova');

  document.getElementById('brandTitle').textContent = getText('brandTitle', 'RAINOVA');
  document.getElementById('brandSub').textContent = getText('brandSub', 'MONSOON REGIME FORECAST');
  document.getElementById('sidebarCaption').textContent = getText('sidebarCaption', 'WORKSPACE');
  document.getElementById('seasonTitle').textContent = getText('seasonTitle', 'Monsoon season');
  document.getElementById('seasonDates').textContent = getText('seasonDates', 'June – September 2027');
  document.getElementById('sidebarTagline').innerHTML = getText('sidebarTagline', 'Smarter rain forecasts,<br>one weather pattern at a time.');

  let sideHtml = '';
  let mobileHtml = '';
  for (let i = 0; i < NAV_ITEMS.length; i++) {
    const item = NAV_ITEMS[i];
    const active = state.page === item.key ? ' active' : '';
    const text = getText(item.key, item.label);
    sideHtml += '<button type="button" class="nav-link' + active + '" data-page="' + item.key + '">' +
      '<span>' + item.icon + '</span><span>' + escapeHtml(text) + '</span></button>';
    if (i < 5) {
      mobileHtml += '<button type="button" data-page="' + item.key + '" class="d-flex flex-column align-items-center w-100' + active + '">' +
        '<span class="fs-6">' + item.icon + '</span><span class="mobile-nav-label">' + escapeHtml(text) + '</span></button>';
    }
  }
  document.getElementById('sideNav').innerHTML = sideHtml;
  document.getElementById('mobileNav').innerHTML = mobileHtml;

  document.getElementById('countrySelect').innerHTML = buildCountryOptions();
  document.getElementById('stateSelect').innerHTML = buildStateOptions();
  document.getElementById('districtSelect').innerHTML = buildDistrictOptions();

  const selCountryTxt = getText('selectCountry', 'Select region');
  const selStateTxt = getText('selectState', 'Select state or union territory');
  const selDistTxt = getText('selectDistrict', 'Select district');
  document.getElementById('countrySelect').setAttribute('aria-label', selCountryTxt);
  document.getElementById('stateSelect').setAttribute('aria-label', selStateTxt);
  document.getElementById('districtSelect').setAttribute('aria-label', selDistTxt);
  document.getElementById('countryLabel').textContent = selCountryTxt;
  document.getElementById('stateLabel').textContent = selStateTxt;
  document.getElementById('locationLabel').textContent = selDistTxt;

  document.getElementById('langSelect').value = state.lang;
  applyTheme(state.theme);

  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    const shareLbl = getText('shareLabel', 'Share link');
    shareBtn.setAttribute('aria-label', shareLbl);
    shareBtn.setAttribute('title', shareLbl);
  }
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    const outLbl = getText('logoutLabel', 'Sign out');
    logoutBtn.setAttribute('aria-label', outLbl);
    logoutBtn.setAttribute('title', outLbl);
  }

  document.getElementById('menuToggle').setAttribute('aria-label', getText('menuOpenAria', 'Open navigation'));
  document.getElementById('sideNav').setAttribute('aria-label', getText('mainNavAria', 'Main navigation'));
  document.getElementById('mobileNav').setAttribute('aria-label', getText('mobileNavAria', 'Mobile navigation'));
  document.getElementById('brandHomeLink').setAttribute('aria-label', getText('brandTitle', 'Rainova') + ' home');
  document.getElementById('demoText').textContent = getText('demo', 'DEMO · Sample data only');

  let activeLabel = 'Overview';
  for (let j = 0; j < NAV_ITEMS.length; j++) {
    if (NAV_ITEMS[j].key === state.page) activeLabel = NAV_ITEMS[j].label;
  }
  document.getElementById('pageTitle').textContent = getText(state.page, activeLabel);
  document.getElementById('crumb').textContent = getText('crumb', 'RAINOVA · WEATHER INTELLIGENCE');
}

// --- Page 1: Overview ---
function renderOverviewPage() {
  const loc = getCurrentDistrict();
  const list = getDistrictList();
  const watchList = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].risk !== 'Monitor') watchList.push(list[i]);
  }
  const sourceWatch = watchList.length > 0 ? watchList : list;
  const watchItems = sourceWatch.slice(0, 4);
  const days = getOutlookDays(loc);

  const shares = [
    ['Active monsoon', 38, '#0b4f8a'],
    ['Break monsoon', 24, '#1f6f96'],
    ['Low / depression', 16, '#10285c'],
    ['Coastal / hill', 14, '#0c6478'],
    ['Western disturbance', 8, '#3d5683']
  ];

  const roles = getText('roles', [
    ['&#127793;', 'Farmers', 'Sowing, spraying and harvest windows', 'farmer'],
    ['&#9873;', 'District officers', 'Monitor rainfall patterns and risks', 'disaster'],
    ['&#9636;', 'Forecasters', 'Compare model performance', 'scorecard'],
    ['&#8982;', 'Planners', 'Browse India states and districts', 'districts']
  ]);

  let progressHtml = '<div class="progress mb-3" style="height: 12px;">';
  let legendHtml = '<div class="row g-2">';
  for (let s = 0; s < shares.length; s++) {
    const sh = shares[s];
    const rName = escapeHtml(translateRegime(sh[0]));
    progressHtml += '<div class="progress-bar" role="progressbar" style="width: ' + sh[1] + '%; background-color: ' + sh[2] + ';" aria-label="' + rName + '"></div>';
    legendHtml += '<div class="col-6 small d-flex justify-content-between align-items-center">' +
      '<span><span class="badge me-1" style="background-color:' + sh[2] + '">&nbsp;</span>' + rName + '</span>' +
      '<strong>' + sh[1] + '%</strong></div>';
  }
  progressHtml += '</div>';
  legendHtml += '</div>';

  let rolesHtml = '<div class="row g-2">';
  for (let r = 0; r < roles.length; r++) {
    const role = roles[r];
    rolesHtml += '<div class="col-12 col-sm-6">' +
      '<button type="button" class="btn btn-outline-secondary text-start w-100 h-100 p-2" data-page="' + role[3] + '">' +
      '<div class="d-flex align-items-start gap-2">' +
      '<span class="fs-5">' + role[0] + '</span>' +
      '<span><b class="d-block small text-body">' + role[1] + '</b>' +
      '<small class="text-body-secondary" style="font-size:11px">' + role[2] + '</small></span>' +
      '</div></button></div>';
  }
  rolesHtml += '</div>';

  let outlookHtml = '<div class="row g-2">';
  for (let d = 0; d < days.length; d++) {
    const dayObj = days[d];
    outlookHtml += '<div class="col-6 col-sm-4 col-lg">' +
      '<div class="border rounded-3 p-2 h-100 bg-body-tertiary">' +
      '<div class="fw-bold small">' + escapeHtml(dayObj.day) + '</div>' +
      '<div class="text-body-secondary mb-2" style="font-size:11px">' + escapeHtml(dayObj.date) + '</div>' +
      '<div class="h5 fw-bold mb-1">' + dayObj.mm + ' <small class="fs-6 fw-normal text-body-secondary">' + escapeHtml(unitMM()) + '</small></div>' +
      buildRainBadge(dayObj.mm) +
      '<div class="text-body-secondary mt-2" style="font-size:11px">' + dayObj.prob + escapeHtml(getText('chance', '% chance')) + '</div>' +
      '</div></div>';
  }
  outlookHtml += '</div>';

  let watchHtml = '<div class="list-group list-group-flush">';
  for (let w = 0; w < watchItems.length; w++) {
    const item = watchItems[w];
    watchHtml += '<div class="list-group-item px-0 d-flex justify-content-between align-items-center bg-transparent">' +
      '<div><div class="fw-bold small">' + escapeHtml(getDistrictLabel(item)) + '</div>' +
      '<div class="text-body-secondary" style="font-size:11px">' + item.rain7 + ' ' + escapeHtml(getText('sample7dSuffix', 'mm · sample 7-day rainfall')) + '</div></div>' +
      buildRiskBadge(item.risk) +
      '</div>';
  }
  watchHtml += '</div>';

  return '<section class="hero-banner p-4 p-lg-5 mb-4 shadow-sm">' +
    '<div class="small fw-bold text-uppercase text-info mb-2">' + getText('heroKicker', 'RAINOVA · WEATHER INTELLIGENCE') + '</div>' +
    '<h2 class="display-6 fw-bold mb-2">' + getText('hero', 'See the rain pattern. Plan with confidence.') + '</h2>' +
    '<p class="mb-4" style="max-width:560px">' + getText('heroText', 'Regime-aware rainfall guidance by Rainova to help farmers, district teams and forecasters make clearer local decisions.') + '</p>' +
    '<div class="d-flex flex-wrap gap-2">' +
    '<button type="button" class="btn btn-light fw-semibold" data-page="calendar">' + getText('calendarBtn', 'Explore season calendar') + ' &#8599;</button>' +
    '<button type="button" class="btn btn-outline-light fw-semibold" data-page="farmer">' + getText('farmerBtn', 'Get farmer guidance') + ' &rarr;</button>' +
    '</div></section>' +

    '<div class="row g-3 mb-4">' +
    '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<div class="text-body-secondary small mb-2">' + getText('statRegime', 'Current regime') + '</div>' +
    '<div class="h5 fw-bold mb-1">' + escapeHtml(translateRegime(loc.regime)) + '</div>' +
    '<div class="text-body-secondary" style="font-size:11px">' + getText('statRegimeNote', 'Illustrative classification') + '</div>' +
    '</div></div></div>' +
    '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<div class="text-body-secondary small mb-2">' + getText('statRain7', '7-day sample rainfall') + '</div>' +
    '<div class="h4 fw-bold mb-1">' + loc.rain7 + ' <small class="fs-6 fw-normal">' + escapeHtml(unitMM()) + '</small></div>' +
    '<div class="text-body-secondary" style="font-size:11px">' + getText('statSelectedLoc', 'Selected location:') + ' ' + escapeHtml(getDistrictLabel(loc)) + '</div>' +
    '</div></div></div>' +
    '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<div class="text-body-secondary small mb-2">' + getText('statWatch', 'Locations to watch') + '</div>' +
    '<div class="h4 fw-bold mb-1">' + watchList.length + '</div>' +
    '<div class="text-body-secondary" style="font-size:11px">' + escapeHtml(getStateLabel(getCurrentState())) + ' · ' + getText('statWatchNote', 'Elevated / high') + '</div>' +
    '</div></div></div>' +
    '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<div class="text-body-secondary small mb-2">' + getText('statConf', 'Model confidence') + '</div>' +
    '<div class="h4 fw-bold mb-1">' + loc.confidence + '%</div>' +
    '<div class="text-body-secondary" style="font-size:11px">' + getText('statConfNote', 'Illustrative confidence score') + '</div>' +
    '</div></div></div></div>' +

    '<div class="row g-3 mb-4">' +
    '<div class="col-lg-6"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<h3 class="h6 fw-bold mb-1">' + getText('modelSeesTitle', 'What the model sees') + '</h3>' +
    '<p class="text-body-secondary small mb-3">' + getText('modelSeesSub', 'Illustrative distribution across weather regimes') + '</p>' +
    progressHtml + legendHtml +
    '</div></div></div>' +
    '<div class="col-lg-6"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<h3 class="h6 fw-bold mb-1">' + getText('nextMoveTitle', 'Plan your next move') + '</h3>' +
    '<p class="text-body-secondary small mb-3">' + getText('nextMoveSub', 'Quick pathways for different users') + '</p>' +
    rolesHtml +
    '</div></div></div></div>' +

    '<div class="card shadow-sm mb-4"><div class="card-body">' +
    '<div class="d-flex justify-content-between align-items-center mb-3">' +
    '<div><h3 class="h6 fw-bold mb-1">' + getText('outlookTitle', '7-day rainfall outlook') + '</h3>' +
    '<p class="text-body-secondary small mb-0">' + getText('outlookSubPrefix', 'Sample values') + ' · ' + escapeHtml(getDistrictLabel(loc)) + ' (' + escapeHtml(getStateLabel(getCurrentState())) + ') · ' + getText('outlookMonth', 'December 2026') + '</p></div>' +
    '<button type="button" class="btn btn-link btn-sm text-decoration-none fw-semibold" data-page="calendar">' + getText('openCalendar', 'Open calendar &#8599;') + '</button>' +
    '</div>' + outlookHtml + '</div></div>' +

    '<div class="row g-3">' +
    '<div class="col-lg-6"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<div class="d-flex justify-content-between align-items-center mb-2">' +
    '<div><h3 class="h6 fw-bold mb-1">' + getText('watchTitle', 'Locations to watch') + '</h3>' +
    '<p class="text-body-secondary small mb-0">' + escapeHtml(getStateLabel(getCurrentState())) + ' · ' + getText('watchSub', 'Selected illustrative signals') + '</p></div>' +
    '<button type="button" class="btn btn-link btn-sm text-decoration-none fw-semibold" data-page="disaster">' + getText('viewAll', 'View all &#8599;') + '</button>' +
    '</div>' + watchHtml + '</div></div></div>' +
    '<div class="col-lg-6"><div class="card h-100 shadow-sm"><div class="card-body">' +
    '<h3 class="h6 fw-bold mb-1">' + getText('clearerTitle', 'A clearer way to read rainfall') + '</h3>' +
    '<p class="text-body-secondary small mb-3">' + getText('clearerSub', 'The regime provides context around the number.') + '</p>' +
    '<div class="alert alert-info small mb-3">' + getText('clearerBody', 'A 40 mm rainfall day can mean different things depending on the weather pattern. Rainova groups days into regimes, then presents local rainfall and confidence together to support better interpretation.') + '</div>' +
    '<button type="button" class="btn btn-outline-primary btn-sm fw-semibold" data-page="about">' + getText('understandProject', 'Understand the project &rarr;') + '</button>' +
    '</div></div></div></div>';
}

// --- Page 2: Season Calendar ---
function renderCalendarPage() {
  let monthObj = MONTHS[0];
  for (let i = 0; i < MONTHS.length; i++) {
    if (MONTHS[i].key === state.month) { monthObj = MONTHS[i]; break; }
  }
  const dict = getLangDict();
  const monthLabelFn = function (m) {
    if (dict && dict.months && dict.months[m.key]) return dict.months[m.key];
    return m.name;
  };
  const mName = monthLabelFn(monthObj);
  const days = getMonthDays(monthObj);
  let selected = days[0];
  for (let s = 0; s < days.length; s++) {
    if (days[s].day === state.selectedDay) { selected = days[s]; break; }
  }
  const weekdays = (dict && dict.weekdays) ? dict.weekdays : WEEKDAYS_EN;
  const loc = getCurrentDistrict();

  let tabsHtml = '<ul class="nav nav-pills gap-1">';
  for (let m = 0; m < MONTHS.length; m++) {
    const mo = MONTHS[m];
    const active = state.month === mo.key ? ' active' : '';
    tabsHtml += '<li class="nav-item"><button type="button" class="nav-link py-1 px-3 small' + active + '" data-month="' + mo.key + '">' + escapeHtml(monthLabelFn(mo)) + '</button></li>';
  }
  tabsHtml += '</ul>';

  let calGridHtml = '<div class="calendar-grid">';
  for (let w = 0; w < weekdays.length; w++) {
    calGridHtml += '<div class="text-center text-body-secondary fw-bold text-uppercase py-1" style="font-size:11px">' + escapeHtml(weekdays[w]) + '</div>';
  }
  for (let b = 0; b < days[0].weekday; b++) {
    calGridHtml += '<div></div>';
  }
  for (let d = 0; d < days.length; d++) {
    const dayItem = days[d];
    const cls = dayItem.day === state.selectedDay
      ? 'btn btn-sm border-primary border-2 bg-primary-subtle w-100 day-cell text-body'
      : 'btn btn-sm btn-outline-secondary w-100 day-cell text-body';
    const cat = getRainClass(dayItem.mm);
    calGridHtml += '<button type="button" class="' + cls + '" data-day="' + dayItem.day + '">' +
      '<span class="day-dot" style="background-color:' + cat.color + '"></span>' +
      '<div class="fw-bold small">' + dayItem.day + '</div>' +
      '<div class="text-body-secondary mt-2 day-mm">' + dayItem.mm + ' ' + escapeHtml(unitMM()) + '</div>' +
      '</button>';
  }
  calGridHtml += '</div>';

  let legendHtml = '<div class="d-flex flex-wrap gap-3 mt-3">';
  for (let r = 0; r < RAIN_CLASSES.length; r++) {
    const rc = RAIN_CLASSES[r];
    legendHtml += '<span class="small text-body-secondary d-flex align-items-center gap-1">' +
      '<span class="d-inline-block rounded-1" style="width:10px;height:10px;background-color:' + rc.color + '"></span>' +
      escapeHtml(getRainLabel(rc)) + '</span>';
  }
  legendHtml += '</div>';

  let barsHtml = '<div class="bar-chart">';
  for (let k = 0; k < 14 && k < days.length; k++) {
    const bd = days[k];
    const pct = Math.max(5, Math.min(100, Math.round((bd.mm / 80) * 100)));
    barsHtml += '<div class="bar-col">' +
      '<div class="bar-fill" style="height:' + pct + '%;background-color:' + getRainClass(bd.mm).color + '" title="' + bd.mm + ' ' + escapeHtml(unitMM()) + '"></div>' +
      '<small class="text-body-secondary">' + bd.day + '</small>' +
      '</div>';
  }
  barsHtml += '</div>';

  const whyText = dict
    ? (escapeHtml(translateRegime(selected.regime)) + ' — ' + getText('whyPatternBody', ''))
    : (escapeHtml(selected.regime) + ' conditions are used as the context for this illustrative rainfall value. The rain class is calculated using the displayed daily thresholds.');

  return buildPageIntro(
    getText('calTitle', 'Season calendar'),
    getText('calDesc', 'Explore the illustrative monsoon season day by day. Select any date to inspect its rainfall class, regime and confidence.'),
    getText('calSeasonTag', 'JUNE – SEPTEMBER 2027')
  ) +
  '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
  tabsHtml +
  '<span class="badge bg-body-tertiary border text-body">' + escapeHtml(getDistrictLabel(loc)) + ' · ' + getText('dailyRainUnit', 'Daily rainfall · mm') + '</span>' +
  '</div>' +
  '<div class="row g-3 mb-3">' +
  '<div class="col-lg-8"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + escapeHtml(mName) + ' 2027</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('selectDateSub', 'Select a date to view its sample details') + '</p>' +
  calGridHtml + legendHtml +
  '</div></div></div>' +
  '<div class="col-lg-4"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('selectedDay', 'Selected day') + '</h3>' +
  '<p class="text-body-secondary small mb-2">' + escapeHtml(mName) + ' ' + selected.day + ', 2027</p>' +
  '<span class="badge text-bg-secondary mb-2">' + escapeHtml(translateRegime(selected.regime)) + '</span>' +
  '<div class="h2 fw-bold mb-1">' + selected.mm + ' <small class="fs-6 fw-normal text-body-secondary">' + getText('mmPerDay', 'mm / day') + '</small></div>' +
  buildRainBadge(selected.mm) +
  '<div class="row g-2 my-3">' +
  '<div class="col-6"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('rainProb', 'Rain probability') + '</small><strong>' + selected.prob + '%</strong></div></div>' +
  '<div class="col-6"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('sampleConf', 'Sample confidence') + '</small><strong>' + selected.confidence + '%</strong></div></div>' +
  '</div>' +
  '<div class="alert alert-info small mb-2"><b>' + getText('whyPatternTitle', 'Why this pattern?') + '</b><br>' + whyText + '</div>' +
  '<p class="text-body-secondary mb-0" style="font-size:11px">' + getText('calDisclaimer', 'This date is generated sample data and is not an operational forecast.') + '</p>' +
  '</div></div></div></div>' +
  '<div class="card shadow-sm"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('fortnightTitle', 'Fortnight rainfall pattern') + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('fortnightSub', 'Illustrative daily totals for the first two weeks') + '</p>' +
  barsHtml +
  '</div></div>';
}

// --- Page 3: Farmer Help ---
function renderFarmerPage() {
  const activities = ['Sowing', 'Spraying', 'Harvesting', 'Drying grain'];
  const crops = ['Paddy', 'Cotton', 'Groundnut', 'Banana', 'Other'];
  const dates = ['2027-06-18', '2027-06-21', '2027-06-24', '2027-06-27'];
  const rainValues = [18.4, 4.2, 42.8, 1.2];
  const confValues = [82, 76, 79, 68];

  let dateIdx = dates.indexOf(state.date);
  if (dateIdx < 0) dateIdx = 0;

  const loc = getCurrentDistrict();
  const dict = getLangDict();
  const actMap = (dict && dict.activities) ? dict.activities : {};
  const cropMap = (dict && dict.crops) ? dict.crops : {};
  const juneLabel = (dict && dict.months && dict.months.jun) ? dict.months.jun : 'June';

  const getActLabel = function (a) { return actMap[a] || a; };
  const getCropLabel = function (c) { return cropMap[c] || c; };

  let actButtonsHtml = '<div class="d-flex flex-wrap gap-2">';
  for (let i = 0; i < activities.length; i++) {
    const act = activities[i];
    const cls = state.activity === act ? 'btn btn-primary btn-sm' : 'btn btn-outline-secondary btn-sm';
    actButtonsHtml += '<button type="button" class="' + cls + '" data-activity="' + act + '">' + escapeHtml(getActLabel(act)) + '</button>';
  }
  actButtonsHtml += '</div>';

  let cropButtonsHtml = '<div class="d-flex flex-wrap gap-2">';
  for (let j = 0; j < crops.length; j++) {
    const cr = crops[j];
    const cls = state.crop === cr ? 'btn btn-primary btn-sm' : 'btn btn-outline-secondary btn-sm';
    cropButtonsHtml += '<button type="button" class="' + cls + '" data-crop="' + cr + '">' + escapeHtml(getCropLabel(cr)) + '</button>';
  }
  cropButtonsHtml += '</div>';

  let dateOptionsHtml = '';
  for (let k = 0; k < dates.length; k++) {
    const dayNum = dates[k].split('-')[2];
    const labelDate = dayNum + ' ' + juneLabel + ' 2027';
    const sel = state.date === dates[k] ? ' selected' : '';
    dateOptionsHtml += '<option value="' + dates[k] + '"' + sel + '>' + escapeHtml(labelDate) + ' · ' + rainValues[k] + ' ' + escapeHtml(unitMM()) + '</option>';
  }

  let resultHtml = '';
  if (state.farmerResult) {
    const isSuitable = (state.activity === 'Drying grain' || state.activity === 'Harvesting')
      ? (dateIdx === 0 || dateIdx === 2)
      : (dateIdx === 1);
    const verdict = isSuitable ? getText('moreSuitable', 'More suitable') : getText('waitReview', 'Wait and review');
    const alertStyle = isSuitable ? 'alert-success' : 'alert-warning';
    const tpl = getText('farmerResultTemplate', 'For {activity} · {crop} · {location} ({state}), the selected sample date shows a rainfall context that may need local review.');
    const resultMsg = tpl
      .replace('{activity}', '<b>' + escapeHtml(getActLabel(state.activity)) + '</b>')
      .replace('{crop}', '<b>' + escapeHtml(getCropLabel(state.crop)) + '</b>')
      .replace('{location}', '<b>' + escapeHtml(getDistrictLabel(loc)) + '</b>')
      .replace('{state}', '<b>' + escapeHtml(getStateLabel(getCurrentState())) + '</b>');

    resultHtml = '<div class="alert ' + alertStyle + ' mt-3 mb-0">' +
      '<div class="badge bg-body-tertiary border text-body mb-2">' + getText('guidanceTag', 'ILLUSTRATIVE GUIDANCE · NOT AGRONOMIC ADVICE') + '</div>' +
      '<h4 class="h5 fw-bold mb-1">' + verdict + '</h4>' +
      '<p class="small mb-2">' + resultMsg + '</p>' +
      '<div class="row g-2 mb-2">' +
      '<div class="col-6 col-sm-4"><div class="p-2 bg-body rounded border"><small class="text-body-secondary d-block">' + getText('sampleRain', 'Sample rainfall') + '</small><strong>' + rainValues[dateIdx] + ' ' + escapeHtml(unitMM()) + '</strong></div></div>' +
      '<div class="col-6 col-sm-4"><div class="p-2 bg-body rounded border"><small class="text-body-secondary d-block">' + getText('illConf', 'Illustrative confidence') + '</small><strong>' + confValues[dateIdx] + '%</strong></div></div>' +
      '</div>' +
      '<details><summary class="small fw-bold" style="cursor:pointer">' + getText('whyGuidance', 'Why this guidance?') + '</summary>' +
      '<p class="small mb-0 mt-1">' + getText('whyGuidanceBody', 'This demo uses a small sample table based on activity type and rainfall. It does not use live weather, soil, crop-stage or local extension-service data. Check an official forecast and speak with a local agricultural officer before making decisions.') + '</p>' +
      '</details></div>';
  }

  const terms = getText('terms', [
    ['Active monsoon', 'Widespread monsoon flow with repeated rain over an area.'],
    ['Break spell', 'A period when monsoon rain becomes weaker or less widespread.'],
    ['Heavy rainfall', 'A daily total from 64.5 mm to below 115.6 mm.'],
    ['Low-pressure system', 'A broad area of lower air pressure that can organise rain.']
  ]);

  let termsHtml = '<div class="row g-3">';
  for (let t = 0; t < terms.length; t++) {
    termsHtml += '<div class="col-sm-6 col-lg-3"><div class="border rounded-3 p-3 h-100 bg-body-tertiary">' +
      '<div class="fw-bold small mb-1">' + terms[t][0] + '</div>' +
      '<div class="text-body-secondary" style="font-size:12px">' + terms[t][1] + '</div>' +
      '</div></div>';
  }
  termsHtml += '</div>';

  return buildPageIntro(
    getText('farmerTitle', 'Farmer help'),
    getText('farmerDesc', 'A simple planning guide that translates the sample rainfall outlook into practical questions. Always confirm conditions with local agricultural and official advisories.')
  ) +
  '<div class="card shadow-sm mb-4"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('buildPlan', 'Build your activity plan') + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('buildPlanSub', 'Choose an activity, crop and preferred sample date') + '</p>' +
  '<div class="row g-3">' +
  '<div class="col-md-6"><div class="text-uppercase text-body-secondary fw-bold mb-1" style="font-size:11px">' + getText('step1', 'STEP 01 · ACTIVITY') + '</div>' +
  '<label class="form-label small fw-semibold">' + getText('qActivity', 'What are you planning to do?') + '</label>' + actButtonsHtml + '</div>' +
  '<div class="col-md-6"><div class="text-uppercase text-body-secondary fw-bold mb-1" style="font-size:11px">' + getText('step2', 'STEP 02 · CROP') + '</div>' +
  '<label class="form-label small fw-semibold">' + getText('qCrop', 'Which crop are you working with?') + '</label>' + cropButtonsHtml + '</div>' +
  '<div class="col-md-6"><div class="text-uppercase text-body-secondary fw-bold mb-1" style="font-size:11px">' + getText('step3', 'STEP 03 · DATE') + '</div>' +
  '<label class="form-label small fw-semibold" for="farmerDate">' + getText('qDate', 'Choose a preferred sample date') + '</label>' +
  '<select class="form-select" id="farmerDate">' + dateOptionsHtml + '</select></div>' +
  '<div class="col-md-6"><div class="text-uppercase text-body-secondary fw-bold mb-1" style="font-size:11px">' + getText('yourLoc', 'YOUR LOCATION') + '</div>' +
  '<label class="form-label small fw-semibold">' + getText('selectedLocLabel', 'Selected location') + '</label>' +
  '<div class="alert alert-light border small mb-0"><b>' + escapeHtml(getDistrictLabel(loc)) + '</b> · ' + escapeHtml(getStateLabel(getCurrentState())) + '<br>' +
  getText('currentContext', 'Current context:') + ' ' + escapeHtml(translateRegime(loc.regime)) + '. ' + getText('sampleConf', 'Sample confidence') + ' ' + loc.confidence + '%.</div></div>' +
  '</div>' +
  '<div class="d-flex justify-content-end mt-3"><button type="button" class="btn btn-primary fw-semibold" data-action="farmer-submit">' + getText('getGuidance', 'Get sample guidance &rarr;') + '</button></div>' +
  resultHtml +
  '</div></div>' +
  '<div class="card shadow-sm"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('weatherWords', 'Weather words made simple') + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('weatherWordsSub', 'A quick guide to the regime labels used in Rainova') + '</p>' +
  termsHtml +
  '</div></div>';
}

// --- Page 4: Locations Explorer ---
function findNearestPin(px, py, pins) {
  let bestPin = pins[0];
  let bestDist = Infinity;
  for (let i = 0; i < pins.length; i++) {
    const dx = pins[i][0] - px;
    const dy = pins[i][1] - py;
    const dist = dx * dx + dy * dy;
    if (dist < bestDist) {
      bestDist = dist;
      bestPin = pins[i];
    }
  }
  return bestPin;
}

function getDistrictPin(stateObj, selected, mapData) {
  const pins = (mapData.pins && mapData.pins.length > 0) ? mapData.pins : [[170, 205]];
  const box = mapData.box || [28, 28, 284, 354];
  const bx = box[0];
  const by = box[1];
  const bw = box[2];
  const bh = box[3];

  // Tamil Nadu coordinates are calibrated directly to the Tamil Nadu SVG shape
  if (stateObj.id === 'tamil_nadu' && selected && typeof selected.x === 'number' && typeof selected.y === 'number') {
    const px = Math.round((bx + ((selected.x - 56) / (274 - 56)) * bw) * 10) / 10;
    const py = Math.round((by + ((selected.y - 22) / (388 - 22)) * bh) * 10) / 10;
    return [px, py];
  }

  // Other states: project lat/lon into bounding box and choose nearest interior state pin
  const latlon = selected ? DISTRICT_LATLON[selected.id] : null;
  const bounds = STATE_GEO_BOUNDS[stateObj.id];
  if (latlon && bounds) {
    const rx = Math.max(0.05, Math.min(0.95, (latlon[1] - bounds[2]) / Math.max(0.01, bounds[3] - bounds[2])));
    const ry = Math.max(0.05, Math.min(0.95, (bounds[1] - latlon[0]) / Math.max(0.01, bounds[1] - bounds[0])));
    return findNearestPin(bx + rx * bw, by + ry * bh, pins);
  }

  const pinIndex = selected ? (getHashNumber(selected.id) % pins.length) : 0;
  return pins[pinIndex];
}

function buildStateMapHtml(stateObj, focused, allInState) {
  const mapData = (typeof STATE_MAPS !== 'undefined') ? STATE_MAPS[stateObj.id] : null;
  if (!mapData) return '';

  const selected = focused || allInState[0];
  const pt = getDistrictPin(stateObj, selected, mapData);
  const dark = state.theme === 'dark';
  const fillShape = dark ? '#173d63' : '#d6e8f0';
  const strokeShape = dark ? '#38bdf8' : '#6c95b0';
  const textFill = dark ? '#e2f1ff' : '#123d5e';

  let pinColor = '#247ba5';
  if (selected && selected.risk === 'High attention') pinColor = '#dc3545';
  else if (selected && selected.risk === 'Elevated') pinColor = '#e29a1f';

  const label = selected ? ((selected.id === 'nilgiris' && state.lang !== 'ta') ? 'Nilgiris' : getDistrictLabel(selected)) : '';
  const textX = pt[0] > 210 ? pt[0] - 13 : (pt[0] < 130 ? pt[0] + 13 : pt[0]);
  const textY = (pt[0] >= 130 && pt[0] <= 210) ? (pt[1] > 70 ? pt[1] - 15 : pt[1] + 21) : pt[1] + 4;
  const anchor = pt[0] > 210 ? 'end' : (pt[0] < 130 ? 'start' : 'middle');

  return '<div class="map-box border">' +
    '<svg viewBox="0 0 340 410" role="img" aria-label="' + escapeHtml(getStateLabel(stateObj)) + '">' +
    '<path d="' + mapData.d + '" fill="' + fillShape + '" stroke="' + strokeShape + '" stroke-width="2.2" stroke-linejoin="round" />' +
    '<g class="map-point" data-focus="' + selected.id + '">' +
    '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="14" fill="' + pinColor + '" fill-opacity="0.25" />' +
    '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" fill="' + pinColor + '" stroke="#ffffff" stroke-width="2.5" />' +
    '<text x="' + textX + '" y="' + textY + '" text-anchor="' + anchor + '" fill="' + textFill + '" font-size="10" font-weight="600">' + escapeHtml(label) + '</text>' +
    '</g></svg>' +
    '<div class="text-body-secondary mt-2" style="font-size:11px">' + getText('tnMapNote', 'ILLUSTRATIVE REGIONAL VIEW · NOT TO SCALE') + '</div>' +
    '</div>';
}

function getFilteredDistricts() {
  const query = state.search.trim().toLowerCase();
  const list = getDistrictList();
  if (!query) return list;

  const filtered = [];
  for (let i = 0; i < list.length; i++) {
    const d = list[i];
    const matchName = String(d.name || '').toLowerCase().indexOf(query) !== -1;
    const matchNameTa = String(d.nameTa || '').toLowerCase().indexOf(query) !== -1;
    const matchReg = String(d.region || '').toLowerCase().indexOf(query) !== -1;
    if (matchName || matchNameTa || matchReg) filtered.push(d);
  }
  return filtered;
}

function renderDistrictListHtml(list) {
  if (list.length === 0) {
    return '<div class="text-center text-body-secondary small py-4">' + getText('noLocMatch', 'No locations match your search.') + '</div>';
  }
  const unit7d = getText('unit7d', '7d');
  let html = '';
  for (let i = 0; i < list.length; i++) {
    const d = list[i];
    const active = d.id === state.districtFocus ? ' active' : '';
    html += '<button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center' + active + '" data-focus="' + d.id + '">' +
      '<span><b class="d-block small">' + escapeHtml(getDistrictLabel(d)) + '</b>' +
      '<small class="opacity-75" style="font-size:11px">' + escapeHtml(getRegionLabel(d)) + ' · ' + d.rain7 + ' ' + escapeHtml(unitMM()) + ' / ' + escapeHtml(unit7d) + '</small></span>' +
      buildRiskBadge(d.risk) +
      '</button>';
  }
  return html;
}

function renderLocationsPage() {
  const stateObj = getCurrentState();
  const allInState = getDistrictList(stateObj);
  const filtered = getFilteredDistricts();
  const d = getCurrentDistrict();
  const rawMapSub = getText('tnMapTitle', 'Regional view');
  const mapHeading = escapeHtml(getStateLabel(stateObj)) + ' · ' + rawMapSub.replace(/^.*?·\s*/, '');

  return buildPageIntro(
    getText('locTitle', 'India location explorer'),
    getText('locDesc', 'Select India, drill down across all 28 Indian states and 8 union territories, and pick any district to view its illustrative monsoon outlook.')
  ) +
  '<div class="card shadow-sm mb-3"><div class="card-body"><div class="row g-3">' +
  '<div class="col-md-4"><label class="form-label small fw-bold text-uppercase text-body-secondary" for="explorerCountry">' + getText('labelCountry', 'Country') + '</label>' +
  '<select class="form-select" id="explorerCountry">' + buildCountryOptions() + '</select></div>' +
  '<div class="col-md-4"><label class="form-label small fw-bold text-uppercase text-body-secondary" for="explorerState">' + getText('labelState', 'State / UT') + '</label>' +
  '<select class="form-select" id="explorerState">' + buildStateOptions() + '</select></div>' +
  '<div class="col-md-4"><label class="form-label small fw-bold text-uppercase text-body-secondary" for="explorerDistrict">' + getText('labelDistrict', 'District') + '</label>' +
  '<select class="form-select" id="explorerDistrict">' + buildDistrictOptions() + '</select></div>' +
  '</div></div></div>' +

  '<div class="row g-3 mb-3">' +
  '<div class="col-lg-6"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + mapHeading + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('tnMapSub', 'Select a marker or a district from the list') + '</p>' +
  buildStateMapHtml(stateObj, d, allInState) +
  '</div></div></div>' +
  '<div class="col-lg-6"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<div class="d-flex justify-content-between align-items-center mb-2">' +
  '<h3 class="h6 fw-bold mb-0">' + escapeHtml(getStateLabel(stateObj)) + ' · ' + getText('locListTitle', 'Districts list') + '</h3>' +
  '<span class="small text-body-secondary" id="districtShownCount">' + filtered.length + ' ' + getText('locsShown', 'districts shown') + '</span>' +
  '</div>' +
  '<input type="search" class="form-control mb-3" id="districtSearch" value="' + escapeHtml(state.search) + '" placeholder="' + escapeHtml(getText('searchLocPlaceholder', 'Search a district…')) + '">' +
  '<div class="list-group district-scroll" id="districtListGroup">' + renderDistrictListHtml(filtered) + '</div>' +
  '</div></div></div></div>' +

  '<div class="card shadow-sm"><div class="card-body">' +
  '<div class="d-flex justify-content-between align-items-center mb-3">' +
  '<div><h3 class="h6 fw-bold mb-1">' + escapeHtml(getDistrictLabel(d)) + '</h3>' +
  '<p class="text-body-secondary small mb-0">' + escapeHtml(getRegionLabel(d)) + ' · ' + getText('selectedLocLabel', 'selected location') + '</p></div>' +
  '<span class="badge bg-body-tertiary border text-body">' + getText('profileTag', 'SAMPLE LOCATION PROFILE') + '</span>' +
  '</div>' +
  '<div class="row g-2 mb-3">' +
  '<div class="col-6 col-md-3"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('illRegime', 'Illustrative regime') + '</small><strong>' + escapeHtml(translateRegime(d.regime)) + '</strong></div></div>' +
  '<div class="col-6 col-md-3"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('sample24', '24-hour sample') + '</small><strong>' + d.rain24 + ' ' + escapeHtml(unitMM()) + '</strong></div></div>' +
  '<div class="col-6 col-md-3"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('sample7', '7-day sample') + '</small><strong>' + d.rain7 + ' ' + escapeHtml(unitMM()) + '</strong></div></div>' +
  '<div class="col-6 col-md-3"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('sampleConf', 'Sample confidence') + '</small><strong>' + d.confidence + '%</strong></div></div>' +
  '</div>' +
  '<div class="d-flex flex-wrap align-items-center gap-2 mb-2">' +
  buildRainBadge(d.rain24) + buildRiskBadge(d.risk) +
  '<span class="small text-body-secondary">' + getText('trendLabel', 'Trend:') + ' ' + escapeHtml(translateTrend(d.trend)) + '</span>' +
  '</div>' +
  '<p class="small text-body-secondary mb-0">' + escapeHtml(getTakeawayText(d)) + '</p>' +
  '</div></div>';
}

// --- Page 5: Disaster Watch ---
function getLocalizedAlert(alertObj) {
  const dict = getLangDict();
  const tr = (dict && dict.alerts && dict.alerts[alertObj.id]) ? dict.alerts[alertObj.id] : null;
  return {
    title: tr ? tr.title : alertObj.title,
    summary: tr ? tr.summary : alertObj.summary,
    trigger: tr ? tr.trigger : alertObj.trigger,
    timeline: tr ? tr.timeline : alertObj.timeline,
    monitor: tr ? tr.monitor : alertObj.monitor
  };
}

function renderDisasterPage() {
  const q = state.search.trim().toLowerCase();
  const filteredAlerts = [];

  for (let i = 0; i < ALERTS.length; i++) {
    const item = ALERTS[i];
    const loc = findDistrictById(item.district);
    const riskOk = (state.risk === 'All') || (item.level === state.risk);
    const searchOk = !q || loc.name.toLowerCase().indexOf(q) !== -1 || (loc.nameTa || '').toLowerCase().indexOf(q) !== -1;
    if (riskOk && searchOk) filteredAlerts.push(item);
  }

  let selectedAlert = filteredAlerts[0] || ALERTS[0];
  for (let s = 0; s < filteredAlerts.length; s++) {
    if (filteredAlerts[s].id === state.alert) { selectedAlert = filteredAlerts[s]; break; }
  }

  const levels = ['All', 'Monitor', 'Elevated', 'High attention'];
  let riskOptionsHtml = '';
  for (let l = 0; l < levels.length; l++) {
    const lvl = levels[l];
    const sel = state.risk === lvl ? ' selected' : '';
    riskOptionsHtml += '<option value="' + lvl + '"' + sel + '>' + escapeHtml(translateRisk(lvl)) + '</option>';
  }

  let cardsHtml = '<div class="row g-3 mb-3">';
  if (filteredAlerts.length === 0) {
    cardsHtml += '<div class="col-12"><div class="alert alert-secondary small">' + getText('noAlertMatch', 'No sample items match these filters.') + '</div></div>';
  } else {
    for (let c = 0; c < filteredAlerts.length; c++) {
      const a = filteredAlerts[c];
      const aLoc = findDistrictById(a.district);
      const trAlert = getLocalizedAlert(a);
      const borderCls = selectedAlert.id === a.id ? 'border-primary border-2 bg-primary-subtle' : '';
      cardsHtml += '<div class="col-md-4">' +
        '<button type="button" class="card shadow-sm h-100 w-100 text-start p-3 ' + borderCls + '" data-alert="' + a.id + '">' +
        '<div class="mb-2">' + buildRiskBadge(a.level) + '</div>' +
        '<h3 class="h6 fw-bold mb-1">' + escapeHtml(trAlert.title) + '</h3>' +
        '<p class="small text-body-secondary mb-2">' + escapeHtml(trAlert.summary) + '</p>' +
        '<small class="text-body-secondary">' + escapeHtml(getDistrictLabel(aLoc)) + ' · ' + a.confidence + '% ' + getText('sampleConf', 'sample confidence') + '</small>' +
        '</button></div>';
    }
  }
  cardsHtml += '</div>';

  let detailHtml = '';
  if (filteredAlerts.length > 0) {
    const selLoc = findDistrictById(selectedAlert.district);
    const selTr = getLocalizedAlert(selectedAlert);
    const dayWord = getText('dayWord', 'Day');

    let timelineHtml = '<ul class="list-group list-group-flush mb-0">';
    for (let t = 0; t < selTr.timeline.length; t++) {
      timelineHtml += '<li class="list-group-item px-0 bg-transparent small">' +
        '<strong class="text-primary me-2">' + escapeHtml(dayWord + ' ' + t) + '</strong>' +
        escapeHtml(selTr.timeline[t]) + '</li>';
    }
    timelineHtml += '</ul>';

    let monitorHtml = '';
    for (let m = 0; m < selTr.monitor.length; m++) {
      const cid = 'chk_' + selectedAlert.id + '_' + m;
      monitorHtml += '<div class="form-check mb-2">' +
        '<input class="form-check-input" type="checkbox" id="' + cid + '">' +
        '<label class="form-check-label small" for="' + cid + '">' + escapeHtml(selTr.monitor[m]) + '</label>' +
        '</div>';
    }

    detailHtml = '<div class="row g-3">' +
      '<div class="col-md-6"><div class="card shadow-sm h-100"><div class="card-body">' +
      '<h3 class="h6 fw-bold mb-1">' + escapeHtml(selTr.title) + '</h3>' +
      '<p class="text-body-secondary small mb-2">' + escapeHtml(getDistrictLabel(selLoc)) + ' · ' + getText('selectedSampleItem', 'selected sample item') + '</p>' +
      '<span class="badge bg-body-tertiary border text-body mb-2">' + getText('triggerTag', 'TRIGGER') + '</span>' +
      '<p class="small text-body-secondary">' + escapeHtml(selTr.trigger) + '</p>' +
      '<div class="row g-2 mb-3">' +
      '<div class="col-6"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('sampleConf', 'Sample confidence') + '</small><strong>' + selectedAlert.confidence + '%</strong></div></div>' +
      '<div class="col-6"><div class="p-2 rounded bg-body-tertiary border"><small class="text-body-secondary d-block">' + getText('monLevel', 'Monitoring level') + '</small><strong>' + escapeHtml(translateRisk(selectedAlert.level)) + '</strong></div></div>' +
      '</div>' +
      '<h4 class="h6 fw-bold mb-2">' + getText('illTimeline', 'Illustrative timeline') + '</h4>' +
      timelineHtml +
      '</div></div></div>' +
      '<div class="col-md-6"><div class="card shadow-sm h-100"><div class="card-body">' +
      '<h3 class="h6 fw-bold mb-1">' + getText('whatToMonitor', 'What to monitor') + '</h3>' +
      '<p class="text-body-secondary small mb-3">' + getText('whatToMonitorSub', 'A planning checklist, not emergency instructions') + '</p>' +
      monitorHtml +
      '<div class="alert alert-info small mt-3 mb-0">' + getText('disInsight', 'Always follow official warnings and instructions from relevant authorities. This screen is only a demonstration of how monitoring information could be organised.') + '</div>' +
      '</div></div></div></div>';
  }

  return buildPageIntro(
    getText('disTitle', 'Disaster watch'),
    getText('disDesc', 'A prototype view for exploring district monitoring signals and rainfall triggers. It is not an emergency warning system.')
  ) +
  '<div class="alert alert-warning small">' + getText('disNotice', '<b>Prototype only — not an official warning service.</b> All risk levels, rainfall triggers and timelines below are fabricated sample data. For real-time alerts, use official IMD and district administration channels.') + '</div>' +
  '<div class="d-flex flex-wrap align-items-center gap-2 mb-3">' +
  '<label class="small fw-bold mb-0" for="riskFilter">' + getText('riskLevelLabel', 'Risk level') + '</label>' +
  '<select class="form-select form-select-sm w-auto" id="riskFilter">' + riskOptionsHtml + '</select>' +
  '<input type="search" class="form-control form-control-sm" style="max-width:220px" id="alertSearch" value="' + escapeHtml(state.search) + '" placeholder="' + escapeHtml(getText('filterPlace', 'Filter by location…')) + '">' +
  '</div>' +
  cardsHtml + detailHtml;
}

// --- Page 6: Scorecard ---
function buildScoreChartSvg(mode) {
  const isRaw = mode === 'raw';
  const vals = isRaw ? [36, 50, 44, 67, 58, 72, 64] : [31, 43, 38, 55, 48, 60, 54];
  const obs = [30, 42, 35, 53, 46, 59, 52];
  const W = 640;
  const H = 225;
  const getX = function (i) { return 25 + i * 97; };
  const getY = function (v) { return 188 - v * 2.3; };

  let obsPoints = '';
  let valPoints = '';
  let dotsHtml = '';
  let labelsHtml = '';
  const shortDay = getText('dayShort', 'D');
  const lineColor = isRaw ? '#e29a1f' : '#0b4f8a';

  for (let i = 0; i < 7; i++) {
    const px = getX(i);
    const pyObs = getY(obs[i]);
    const pyVal = getY(vals[i]);
    obsPoints += px + ',' + pyObs + ' ';
    valPoints += px + ',' + pyVal + ' ';
    dotsHtml += '<circle cx="' + px + '" cy="' + pyVal + '" r="4" fill="' + lineColor + '" />';
    labelsHtml += '<text x="' + px + '" y="212" text-anchor="middle" fill="#8195a5" font-size="10">' + escapeHtml(shortDay + (i + 1)) + '</text>';
  }

  let gridLines = '';
  const guides = [30, 50, 70];
  for (let g = 0; g < guides.length; g++) {
    gridLines += '<line x1="20" x2="625" y1="' + getY(guides[g]) + '" y2="' + getY(guides[g]) + '" stroke="#dce7f0" stroke-width="1" />';
  }

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-100" role="img" aria-label="' + escapeHtml(getText('rainComp', 'Illustrative comparison chart')) + '">' +
    gridLines +
    '<polyline points="' + obsPoints.trim() + '" fill="none" stroke="#479f76" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />' +
    '<polyline points="' + valPoints.trim() + '" fill="none" stroke="' + lineColor + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />' +
    dotsHtml + labelsHtml +
    '<text x="22" y="15" fill="#8195a5" font-size="9">' + escapeHtml(getText('chartAxis', 'ILLUSTRATIVE RAINFALL INDEX')) + '</text>' +
    '</svg>';
}

function renderScorecardPage() {
  const isRaw = state.scoreMode === 'raw';
  const unitDay = getText('unitDay', 'day');
  const defs = getText('metricDefs', [
    ['MAE', 'Average size of the forecast error.', 'Lower is better'],
    ['RMSE', 'Penalises larger errors more strongly.', 'Lower is better'],
    ['Probability skill', 'How useful the rain-probability estimate is.', 'Higher is better'],
    ['Calibration', 'Whether stated probabilities match outcomes.', 'Closer to 1']
  ]);
  const headers = getText('tableHeaders', ['Regime', 'MAE (mm)', 'RMSE (mm)', 'Probability skill', 'Calibration']);
  const rows = [
    ['Active monsoon', '13.8', '20.4', '0.59', '0.86'],
    ['Break monsoon', '8.2', '12.5', '0.55', '0.82'],
    ['Low / depression', '22.1', '31.6', '0.48', '0.75'],
    ['Coastal / hill', '16.4', '23.2', '0.61', '0.84'],
    ['Western disturbance', '12.9', '19.1', '0.52', '0.79']
  ];

  let defsHtml = '<div class="list-group list-group-flush">';
  for (let i = 0; i < defs.length; i++) {
    defsHtml += '<div class="list-group-item px-0 bg-transparent d-flex justify-content-between align-items-center">' +
      '<div><strong class="small">' + defs[i][0] + '</strong>' +
      '<div class="text-body-secondary" style="font-size:12px">' + defs[i][1] + '</div></div>' +
      '<span class="badge bg-body-tertiary border text-body">' + defs[i][2] + '</span>' +
      '</div>';
  }
  defsHtml += '</div>';

  let thHtml = '';
  for (let h = 0; h < headers.length; h++) {
    thHtml += '<th>' + headers[h] + '</th>';
  }
  let tbHtml = '';
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    tbHtml += '<tr><td class="fw-bold">' + escapeHtml(translateRegime(row[0])) + '</td>' +
      '<td>' + row[1] + '</td><td>' + row[2] + '</td><td>' + row[3] + '</td><td>' + row[4] + '</td></tr>';
  }

  return buildPageIntro(
    getText('scoreTitle', 'Model scorecard'),
    getText('scoreDesc', 'A transparent example of how raw forecasts and regime-aware adjustments could be compared. These numbers are illustrative only.'),
    getText('scoreTag', 'EXAMPLE METRICS · NOT VALIDATED')
  ) +
  '<div class="alert alert-warning small">' + getText('scoreNotice', '<b>Example evaluation metrics — not validated results.</b> No actual forecast archive, observation dataset or verification run is connected to this prototype.') + '</div>' +
  '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
  '<ul class="nav nav-pills gap-1">' +
  '<li class="nav-item"><button type="button" class="nav-link py-1 px-3 small' + (isRaw ? ' active' : '') + '" data-score="raw">' + getText('rawForecast', 'Raw forecast') + '</button></li>' +
  '<li class="nav-item"><button type="button" class="nav-link py-1 px-3 small' + (!isRaw ? ' active' : '') + '" data-score="adjusted">' + getText('adjDemo', 'Regime-adjusted demo') + '</button></li>' +
  '</ul>' +
  '<span class="badge bg-body-tertiary border text-body">' + getText('selectedView', 'Selected view:') + ' ' + (isRaw ? getText('rawForecast', 'Raw forecast') : getText('adjDemo', 'Regime-adjusted demo')) + '</span>' +
  '</div>' +

  '<div class="row g-3 mb-3">' +
  '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body"><small class="text-body-secondary">MAE · ' + escapeHtml(unitMM()) + '/' + escapeHtml(unitDay) + '</small><div class="h4 fw-bold my-1">' + (isRaw ? '18.6' : '14.2') + '</div><small class="text-body-secondary">' + (isRaw ? getText('maeSubRaw', 'Example baseline') : getText('maeSubAdj', 'Example adjusted value')) + '</small></div></div></div>' +
  '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body"><small class="text-body-secondary">RMSE · ' + escapeHtml(unitMM()) + '/' + escapeHtml(unitDay) + '</small><div class="h4 fw-bold my-1">' + (isRaw ? '27.4' : '21.8') + '</div><small class="text-body-secondary">' + getText('rmseSub', 'Illustrative error scale') + '</small></div></div></div>' +
  '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body"><small class="text-body-secondary">' + getText('probSkill', 'Probability skill') + '</small><div class="h4 fw-bold my-1">' + (isRaw ? '0.42' : '0.57') + '</div><small class="text-body-secondary">' + getText('probSub', 'Higher can be better') + '</small></div></div></div>' +
  '<div class="col-6 col-lg-3"><div class="card h-100 shadow-sm"><div class="card-body"><small class="text-body-secondary">' + getText('calibration', 'Calibration') + '</small><div class="h4 fw-bold my-1">' + (isRaw ? '0.71' : '0.83') + '</div><small class="text-body-secondary">' + getText('calSub', 'Illustrative reliability') + '</small></div></div></div>' +
  '</div>' +

  '<div class="row g-3 mb-3">' +
  '<div class="col-lg-7"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('rainComp', 'Rainfall comparison') + '</h3>' +
  '<p class="text-body-secondary small mb-2">' + getText('rainCompSub', 'Illustrative seven-day comparison · not observed weather') + '</p>' +
  buildScoreChartSvg(state.scoreMode) +
  '<div class="d-flex gap-3 small text-body-secondary mt-2">' +
  '<span><span class="d-inline-block rounded-pill me-1" style="width:14px;height:4px;background:#479f76;vertical-align:middle"></span>' + getText('sampleRef', 'Sample reference') + '</span>' +
  '<span><span class="d-inline-block rounded-pill me-1" style="width:14px;height:4px;background:' + (isRaw ? '#e29a1f' : '#0b4f8a') + ';vertical-align:middle"></span>' + (isRaw ? getText('rawForecast', 'Raw forecast') : getText('adjDemo', 'Regime-adjusted demo')) + '</span>' +
  '</div></div></div></div>' +
  '<div class="col-lg-5"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('howToRead', 'How to read the metrics') + '</h3>' +
  '<p class="text-body-secondary small mb-2">' + getText('howToReadSub', 'Metric definitions in plain language') + '</p>' +
  defsHtml +
  '</div></div></div></div>' +

  '<div class="card shadow-sm"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('regimeTableTitle', 'Regime-wise example table') + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('regimeTableSub', 'Illustrative values only · no verification dataset attached') + '</p>' +
  '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
  '<thead class="small text-body-secondary"><tr>' + thHtml + '</tr></thead><tbody>' + tbHtml + '</tbody></table></div>' +
  '</div></div>';
}

// --- Page 7: About ---
function renderAboutPage() {
  const roles = getText('roles', [
    ['&#127793;', 'Farmers', 'Plan field activities with more context.', 'farmer'],
    ['&#9873;', 'District teams', 'Organise monitoring information.', 'disaster'],
    ['&#9636;', 'Forecasters', 'Compare model behaviour by regime.', 'scorecard'],
    ['&#8982;', 'Planners', 'Explore India states and districts.', 'districts']
  ]);
  const steps = getText('aboutSteps', [
    ['01', 'Read the weather pattern', 'Group conditions into regimes such as active monsoon, break or low-pressure influence.'],
    ['02', 'Interpret local rainfall', 'View rainfall amount, probability and regime together across Indian states and districts.'],
    ['03', 'Communicate useful context', 'Present the information in language suited to different planning needs.']
  ]);
  const team = getText('teamNames', ['Jaidev E', 'Jaswant M P', 'Jeevan D']);

  let rolesHtml = '<div class="row g-2">';
  for (let r = 0; r < roles.length; r++) {
    rolesHtml += '<div class="col-sm-6"><div class="p-2 border rounded-3 bg-body-tertiary d-flex align-items-start gap-2">' +
      '<span class="fs-5">' + roles[r][0] + '</span>' +
      '<div><strong class="d-block small">' + roles[r][1] + '</strong><small class="text-body-secondary">' + roles[r][2] + '</small></div>' +
      '</div></div>';
  }
  rolesHtml += '</div>';

  let stepsHtml = '';
  for (let s = 0; s < steps.length; s++) {
    stepsHtml += '<div class="p-2 border rounded-3 mb-2 d-flex align-items-start gap-2">' +
      '<span class="badge text-bg-primary">' + steps[s][0] + '</span>' +
      '<div><strong class="d-block small">' + steps[s][1] + '</strong><small class="text-body-secondary">' + steps[s][2] + '</small></div>' +
      '</div>';
  }

  let catsHtml = '<div class="row g-2">';
  for (let c = 0; c < RAIN_CLASSES.length; c++) {
    const rc = RAIN_CLASSES[c];
    catsHtml += '<div class="col-6 col-md-4 col-lg-2"><div class="p-2 border rounded-3 h-100">' +
      '<span class="d-inline-block rounded-1 me-1" style="width:10px;height:10px;background-color:' + rc.color + '"></span>' +
      '<strong class="small">' + escapeHtml(getRainLabel(rc)) + '</strong>' +
      '<div class="text-body-secondary small mt-1">' + escapeHtml(getRainRange(rc)) + '</div>' +
      '</div></div>';
  }
  catsHtml += '</div>';

  let teamHtml = '<div class="row g-2">';
  for (let m = 0; m < team.length; m++) {
    teamHtml += '<div class="col-sm-4"><div class="p-2 border rounded-3 bg-body-tertiary">' +
      '<small class="text-body-secondary d-block" style="font-size:10px">' + getText('teamMember', 'TEAM MEMBER') + '</small>' +
      '<strong class="small">' + team[m] + '</strong>' +
      '</div></div>';
  }
  teamHtml += '</div>';

  return buildPageIntro(
    getText('aboutTitle', 'About Rainova'),
    getText('aboutDesc', 'A student prototype exploring how weather regimes can add context to rainfall forecasts.')
  ) +
  '<div class="row g-3 mb-3">' +
  '<div class="col-lg-7"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-2">' + getText('whyProject', 'Why Rainova?') + '</h3>' +
  '<p class="small text-body-secondary">' + getText('whyP1', 'Rainfall forecasts are often communicated as a number or probability. But rainfall patterns behave differently during an active monsoon spell, a break period, a low-pressure system or a coastal and hill-influenced setup.') + '</p>' +
  '<p class="small text-body-secondary">' + getText('whyP2', 'Rainova (Monsoon Regime Forecast) explores a regime-aware post-processing concept: first identify the broad weather pattern, then use that context to interpret and refine local rainfall guidance.') + '</p>' +
  '<h4 class="h6 fw-bold mt-3 mb-2">' + getText('whoBenefit', 'Who could benefit?') + '</h4>' +
  rolesHtml +
  '</div></div></div>' +
  '<div class="col-lg-5"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('howWorks', 'How the concept works') + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('howWorksSub', 'A simplified view of the idea') + '</p>' +
  stepsHtml +
  '</div></div></div></div>' +

  '<div class="card shadow-sm mb-3"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('dailyCats', 'Daily rainfall categories') + '</h3>' +
  '<p class="text-body-secondary small mb-3">' + getText('dailyCatsSub', 'Classification thresholds used in this prototype') + '</p>' +
  catsHtml +
  '</div></div>' +

  '<div class="row g-3">' +
  '<div class="col-lg-6"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('impLimits', 'Important limitations') + '</h3>' +
  '<p class="text-body-secondary small mb-2">' + getText('impLimitsSub', 'Please read before interpreting any screen') + '</p>' +
  '<div class="alert alert-warning small mb-0">' + getText('impLimitsBody', '<b>Demo only · Not an operational forecast.</b><br>All dates, rainfall values, districts, risk levels, confidence scores and model metrics in this project are illustrative sample data. Always consult official IMD bulletins, district administration and relevant agricultural experts.') + '</div>' +
  '</div></div></div>' +
  '<div class="col-lg-6"><div class="card shadow-sm h-100"><div class="card-body">' +
  '<h3 class="h6 fw-bold mb-1">' + getText('sihCardTitle', 'Rainova · SIH 2026 · Project SIH26080') + '</h3>' +
  '<p class="text-body-secondary small mb-2">' + getText('sihCardSub', 'Monsoon Regime Forecast') + '</p>' +
  '<p class="small text-body-secondary fst-italic">' + getText('sihQuote', '“Smarter rain forecasts, one weather pattern at a time.”') + '</p>' +
  teamHtml +
  '</div></div></div></div>';
}

// --- Router ---
function renderApp() {
  renderShell();
  let pageHtml = '';
  if (state.page === 'calendar') pageHtml = renderCalendarPage();
  else if (state.page === 'farmer') pageHtml = renderFarmerPage();
  else if (state.page === 'districts') pageHtml = renderLocationsPage();
  else if (state.page === 'disaster') pageHtml = renderDisasterPage();
  else if (state.page === 'scorecard') pageHtml = renderScorecardPage();
  else if (state.page === 'about') pageHtml = renderAboutPage();
  else pageHtml = renderOverviewPage();

  const mainEl = document.getElementById('mainContent');
  mainEl.innerHTML = pageHtml;
  mainEl.focus({ preventScroll: true });
  document.getElementById('sidebar').classList.toggle('open', state.menuOpen);
}

function navigateTo(pageKey) {
  const validPages = ['overview', 'calendar', 'farmer', 'districts', 'disaster', 'scorecard', 'about'];
  if (validPages.indexOf(pageKey) === -1) return;
  state.page = pageKey;
  state.menuOpen = false;
  renderApp();
  window.scrollTo(0, 0);
}

// --- Selection Handlers ---
function selectCountry() {
  state.country = 'india';
  state.search = '';
  state.stateId = 'tamil_nadu';
  const dists = getDistrictList(getCurrentState());
  const defaultDist = findDistrictById('coimbatore') || dists[0];
  state.district = defaultDist.id;
  state.districtFocus = defaultDist.id;
  renderApp();
  showToast(getText('toastLocChanged', 'Location changed to') + ' ' + getDistrictLabel(defaultDist));
}

function selectState(stateId) {
  state.stateId = stateId;
  state.search = '';
  const st = getCurrentState();
  const dists = getDistrictList(st);
  const first = dists[0];
  state.district = first.id;
  state.districtFocus = first.id;
  renderApp();
  showToast(getText('toastLocChanged', 'Selected') + ' ' + getStateLabel(st) + ' · ' + getDistrictLabel(first));
}

function selectDistrict(distId) {
  state.district = distId;
  state.districtFocus = distId;
  renderApp();
  showToast(getText('toastLocChanged', 'Location changed to') + ' ' + getDistrictLabel(getCurrentDistrict()));
}

// --- Share URL Helpers ---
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
    const validPages = ['overview', 'calendar', 'farmer', 'districts', 'disaster', 'scorecard', 'about'];

    if (lg && LANGS.indexOf(lg) !== -1) state.lang = lg;
    if (p && validPages.indexOf(p) !== -1) state.page = p;

    if (st) {
      for (let i = 0; i < INDIA_STATES.length; i++) {
        if (INDIA_STATES[i].id === st) {
          state.stateId = st;
          const dists = getDistrictList(INDIA_STATES[i]);
          let chosen = dists[0];
          for (let j = 0; j < dists.length; j++) {
            if (dists[j].id === d) { chosen = dists[j]; break; }
          }
          if (chosen) {
            state.district = chosen.id;
            state.districtFocus = chosen.id;
          }
          break;
        }
      }
    }
  } catch (e) {}
}

// --- Login Validation Helpers ---
function calcAgeFromDob(dobStr) {
  const parts = String(dobStr || '').trim().split('-');
  if (parts.length !== 3) return '';
  const y = Number(parts[0]);
  const mo = Number(parts[1]);
  const d = Number(parts[2]);
  if (!y || !mo || !d || y < 1900) return '';

  const dob = new Date(y, mo - 1, d);
  if (dob.getFullYear() !== y || dob.getMonth() !== mo - 1 || dob.getDate() !== d) return '';

  const now = new Date();
  if (dob > now) return '';

  let age = now.getFullYear() - y;
  const monthDiff = (now.getMonth() + 1) - mo;
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d)) age--;

  if (age >= 0 && age <= 120) return String(age);
  return '';
}

function validateUserName(raw) {
  const clean = String(raw || '').trim().replace(/\s+/g, ' ');
  if (clean.length < 2 || clean.length > 60) return { ok: false, clean: clean };
  // Disallow numbers and special symbols while allowing English and Indian script letters
  if (/[0-9!@#$%^&*()_+=[\]{};:"\\|<>/?~`]/.test(clean)) return { ok: false, clean: clean };
  return { ok: true, clean: clean };
}

function validateUserPhone(raw) {
  const str = String(raw || '').trim();
  if (!/^[+\d\s()-]+$/.test(str)) return { ok: false, normalized: '' };
  let digits = str.replace(/\D/g, '');
  if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
  else if (digits.length === 11 && digits.indexOf('0') === 0) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return { ok: false, normalized: digits };
  if (/^(\d)\1{9}$/.test(digits) || digits === '1234567890' || digits === '9876543210') {
    return { ok: false, normalized: digits };
  }
  return { ok: true, normalized: '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5) };
}

function showLoginError(message) {
  const errEl = document.getElementById('loginError');
  if (!errEl) return;
  if (!message) {
    errEl.hidden = true;
    errEl.classList.add('d-none');
    errEl.textContent = '';
  } else {
    errEl.textContent = message;
    errEl.hidden = false;
    errEl.classList.remove('d-none');
  }
}

function setFieldInvalid(el, invalid) {
  if (!el) return;
  if (invalid) el.classList.add('is-invalid');
  else el.classList.remove('is-invalid');
}

function syncAgeFromDob() {
  const dobEl = document.getElementById('loginDob');
  const ageEl = document.getElementById('loginAge');
  if (!dobEl || !ageEl) return;
  const computed = calcAgeFromDob(dobEl.value);
  ageEl.value = computed;

  if (dobEl.value && computed === '') {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    showLoginError(getText('loginErrorDob', 'Please enter a valid past date of birth.'));
  } else if (computed !== '' && Number(computed) < 12) {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    showLoginError(getText('loginErrorAge12', 'You must be at least 12 years old to sign in.'));
  } else {
    setFieldInvalid(dobEl, false);
    setFieldInvalid(ageEl, false);
    if (computed) showLoginError('');
  }
}

function renderLoginPage() {
  document.documentElement.lang = state.lang;
  document.title = getText('pageTitleDoc', 'Rainova');
  applyTheme(state.theme);

  const lLang = document.getElementById('loginLangSelect');
  if (lLang) lLang.value = state.lang;

  document.getElementById('loginBrandTitle').textContent = getText('brandTitle', 'RAINOVA');
  document.getElementById('loginBrandSub').textContent = getText('brandSub', 'MONSOON REGIME FORECAST');
  document.getElementById('loginKicker').textContent = getText('loginKicker', 'WEATHER INTELLIGENCE');
  document.getElementById('loginTitle').textContent = getText('loginTitle', 'Welcome to Rainova');
  document.getElementById('loginSub').textContent = getText('loginSub', 'Enter your details and sign in with your phone number to access the monsoon forecast workspace.');
  document.getElementById('loginNameLabel').textContent = getText('loginNameLabel', 'Full Name');
  document.getElementById('loginName').placeholder = getText('loginNamePh', 'Enter your name');
  document.getElementById('loginDobLabel').textContent = getText('loginDobLabel', 'Date of Birth');

  const dobInput = document.getElementById('loginDob');
  if (dobInput) dobInput.max = new Date().toISOString().split('T')[0];

  document.getElementById('loginAgeLabel').textContent = getText('loginAgeLabel', 'Age');
  document.getElementById('loginAge').placeholder = getText('loginAgePh', 'Age');
  document.getElementById('loginPhoneLabel').textContent = getText('loginPhoneLabel', 'Phone Number');
  document.getElementById('loginPhone').placeholder = getText('loginPhonePh', '+91 98765 43210');
  document.getElementById('loginPhoneBtn').textContent = getText('loginPhoneBtn', 'Continue with Phone Number →');
}

function showApp() {
  const gate = document.getElementById('loginGate');
  const shell = document.getElementById('appShell');
  gate.hidden = true;
  gate.classList.add('d-none');
  shell.hidden = false;
  shell.classList.remove('d-none');
  renderApp();
}

function showLogin() {
  const gate = document.getElementById('loginGate');
  const shell = document.getElementById('appShell');
  shell.hidden = true;
  shell.classList.add('d-none');
  gate.hidden = false;
  gate.classList.remove('d-none');
  renderLoginPage();
}

function submitLogin() {
  const nameEl = document.getElementById('loginName');
  const dobEl = document.getElementById('loginDob');
  const ageEl = document.getElementById('loginAge');
  const phoneEl = document.getElementById('loginPhone');

  const nameCheck = validateUserName(nameEl.value);
  const dob = dobEl.value.trim();
  const computedAge = calcAgeFromDob(dob);
  ageEl.value = computedAge;
  const ageNum = Number(computedAge);
  const phoneCheck = validateUserPhone(phoneEl.value);

  setFieldInvalid(nameEl, false);
  setFieldInvalid(dobEl, false);
  setFieldInvalid(ageEl, false);
  setFieldInvalid(phoneEl, false);

  if (!nameCheck.ok) {
    setFieldInvalid(nameEl, true);
    nameEl.focus();
    showLoginError(getText('loginErrorName', 'Please enter a valid name (at least 2 letters, no numbers or symbols).'));
    return;
  }
  if (!dob || computedAge === '' || isNaN(ageNum) || ageNum < 0 || ageNum > 120) {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    dobEl.focus();
    showLoginError(getText('loginErrorDob', 'Please enter a valid past date of birth.'));
    return;
  }
  if (ageNum < 12) {
    setFieldInvalid(dobEl, true);
    setFieldInvalid(ageEl, true);
    dobEl.focus();
    showLoginError(getText('loginErrorAge12', 'You must be at least 12 years old to sign in.'));
    return;
  }
  if (!phoneCheck.ok) {
    setFieldInvalid(phoneEl, true);
    phoneEl.focus();
    showLoginError(getText('loginErrorPhone', 'Please enter a valid 10-digit mobile number (starting with 6–9).'));
    return;
  }

  showLoginError('');
  saveUser({
    name: nameCheck.clean,
    dob: dob,
    age: ageNum,
    phone: phoneCheck.normalized
  });
  showApp();
  showToast(getText('loginWelcome', 'Welcome,') + ' ' + nameCheck.clean);
}

// --- Event Listeners ---
document.addEventListener('click', function (e) {
  const target = e.target.closest('[data-page],[data-month],[data-day],[data-activity],[data-crop],[data-focus],[data-alert],[data-score],[data-action]');
  if (!target) {
    if (state.menuOpen && !e.target.closest('#sidebar') && !e.target.closest('#menuToggle')) {
      state.menuOpen = false;
      document.getElementById('sidebar').classList.remove('open');
    }
    return;
  }

  if (target.dataset.page) { navigateTo(target.dataset.page); return; }
  if (target.dataset.month) { state.month = target.dataset.month; state.selectedDay = 12; renderApp(); return; }
  if (target.dataset.day) { state.selectedDay = Number(target.dataset.day); renderApp(); return; }
  if (target.dataset.activity) { state.activity = target.dataset.activity; state.farmerResult = false; renderApp(); return; }
  if (target.dataset.crop) { state.crop = target.dataset.crop; state.farmerResult = false; renderApp(); return; }
  if (target.dataset.focus) { selectDistrict(target.dataset.focus); return; }
  if (target.dataset.alert) { state.alert = target.dataset.alert; renderApp(); return; }
  if (target.dataset.score) { state.scoreMode = target.dataset.score; renderApp(); return; }
  if (target.dataset.action === 'farmer-submit') {
    state.farmerResult = true;
    renderApp();
    showToast(getText('toastGuidance', 'Sample guidance generated'));
  }
});

document.addEventListener('change', function (e) {
  if (e.target.id === 'countrySelect' || e.target.id === 'explorerCountry') {
    selectCountry();
  } else if (e.target.id === 'stateSelect' || e.target.id === 'explorerState') {
    selectState(e.target.value);
  } else if (e.target.id === 'districtSelect' || e.target.id === 'explorerDistrict') {
    selectDistrict(e.target.value);
  } else if (e.target.id === 'farmerDate') {
    state.date = e.target.value;
    if (state.farmerResult) {
      state.farmerResult = false;
      renderApp();
    }
  } else if (e.target.id === 'riskFilter') {
    state.risk = e.target.value;
    renderApp();
  }
});

document.addEventListener('input', function (e) {
  if (e.target.id === 'districtSearch') {
    state.search = e.target.value;
    const list = getFilteredDistricts();
    document.getElementById('districtListGroup').innerHTML = renderDistrictListHtml(list);
    document.getElementById('districtShownCount').textContent = list.length + ' ' + getText('locsShown', 'districts shown');
  } else if (e.target.id === 'alertSearch') {
    state.search = e.target.value;
    const pos = e.target.selectionStart;
    renderApp();
    const el = document.getElementById('alertSearch');
    if (el) { el.focus(); el.setSelectionRange(pos, pos); }
  }
});

document.getElementById('menuToggle').addEventListener('click', function () {
  state.menuOpen = !state.menuOpen;
  document.getElementById('sidebar').classList.toggle('open', state.menuOpen);
});

document.getElementById('themeToggle').addEventListener('click', function () {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  if (state.page === 'districts') renderApp();
  showToast(next === 'dark' ? getText('themeToastDark', 'Dark mode enabled') : getText('themeToastLight', 'Light mode enabled'));
});

document.getElementById('langSelect').addEventListener('change', function (e) {
  const nextLang = LANGS.indexOf(e.target.value) !== -1 ? e.target.value : 'en';
  state.lang = nextLang;
  try { localStorage.setItem('rainova_lang', nextLang); } catch (err) {}
  renderApp();
  showToast(nextLang === 'en' ? 'English selected' : getText('langToast', 'Language updated'));
});

document.getElementById('shareBtn').addEventListener('click', function () {
  const shareUrl = buildShareUrl();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).catch(function () {});
  }
  showToast(getText('shareToast', 'Share link copied to clipboard!'));
});

document.getElementById('logoutBtn').addEventListener('click', function () {
  clearUser();
  showLogin();
  showToast(getText('logoutToast', 'Signed out'));
});

document.getElementById('loginDob').addEventListener('input', syncAgeFromDob);
document.getElementById('loginDob').addEventListener('change', syncAgeFromDob);

document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  submitLogin();
});

document.getElementById('loginThemeToggle').addEventListener('click', function () {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? getText('themeToastDark', 'Dark mode enabled') : getText('themeToastLight', 'Light mode enabled'));
});

document.getElementById('loginLangSelect').addEventListener('change', function (e) {
  const nextLang = LANGS.indexOf(e.target.value) !== -1 ? e.target.value : 'en';
  state.lang = nextLang;
  try { localStorage.setItem('rainova_lang', nextLang); } catch (err) {}
  renderLoginPage();
  showToast(nextLang === 'en' ? 'English selected' : getText('langToast', 'Language updated'));
});

// --- Application Startup ---
applyShareParams();
if (getSavedUser()) {
  showApp();
} else {
  showLogin();
}
