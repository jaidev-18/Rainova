// India States, Union Territories, Districts, Tamil Names & Sample Data Builders

const EXPLICIT_TA = {
  'Mumbai City': 'மும்பை நகரம்', 'Mumbai Suburban': 'மும்பை புறநகர்', 'Pune': 'புனே', 'Nagpur': 'நாக்பூர்', 'Nashik': 'நாசிக்', 'Thane': 'தானே',
  'Bengaluru Urban': 'பெங்களூரு நகரம்', 'Bengaluru Rural': 'பெங்களூரு ஊரகம்', 'Mysuru': 'மைசூரு', 'Mangaluru': 'மங்களூரு', 'Dakshina Kannada': 'தட்சிண கன்னடா', 'Udupi': 'உடுப்பி', 'Kodagu': 'குடகு',
  'Thiruvananthapuram': 'திருவனந்தபுரம்', 'Ernakulam': 'எர்ணாகுளம்', 'Kozhikode': 'கோழிக்கோடு', 'Thrissur': 'திருச்சூர்', 'Kollam': 'கொல்லம்', 'Palakkad': 'பாலக்காடு', 'Alappuzha': 'ஆலப்புழா', 'Idukki': 'இடுக்கி', 'Kottayam': 'கோட்டயம்', 'Kannur': 'கண்ணூர்', 'Kasaragod': 'காசர்கோடு', 'Malappuram': 'மலப்புரம்', 'Pathanamthitta': 'பத்தனம்திட்டா', 'Wayanad': 'வயநாடு',
  'Hyderabad': 'ஹைதராபாத்', 'Warangal': 'வாரங்கல்', 'Nizamabad': 'நிஜாமாபாத்', 'Khammam': 'கம்மம்',
  'Visakhapatnam': 'விசாகப்பட்டினம்', 'Vijayawada': 'விஜயவாடா', 'Guntur': 'குண்டூர்', 'Tirupati': 'திருப்பதி', 'Chittoor': 'சித்தூர்', 'Kurnool': 'கர்நூல்', 'Ananthapuramu': 'அனந்தபூர்', 'Sri Potti Sriramulu Nellore': 'நெல்லூர்',
  'Kolkata': 'கொல்கத்தா', 'Darjeeling': 'டார்ஜிலிங்', 'Howrah': 'ஹவுரா', 'Kalimpong': 'கலிம்போங்',
  'New Delhi': 'புது தில்லி', 'Central Delhi': 'மத்திய தில்லி', 'East Delhi': 'கிழக்கு தில்லி', 'North Delhi': 'வட தில்லி', 'North East Delhi': 'வடகிழக்கு தில்லி', 'North West Delhi': 'வடமேற்கு தில்லி', 'South Delhi': 'தென் தில்லி', 'South East Delhi': 'தென்கிழக்கு தில்லி', 'South West Delhi': 'தென்மேற்கு தில்லி', 'West Delhi': 'மேற்கு தில்லி', 'Shahdara': 'ஷாஹ்தரா',
  'Ahmedabad': 'அகமதாபாத்', 'Surat': 'சூரத்', 'Vadodara': 'வதோதரா', 'Rajkot': 'ராஜ்கோட்', 'Gandhinagar': 'காந்திநகர்', 'Kutch': 'கட்ச்',
  'Jaipur': 'ஜெய்ப்பூர்', 'Jodhpur': 'ஜோத்பூர்', 'Udaipur': 'உதய்பூர்', 'Kota': 'கோட்டா', 'Ajmer': 'அஜ்மீர்', 'Bikaner': 'பிகானேர்', 'Jaisalmer': 'ஜெய்சல்மேர்',
  'Lucknow': 'லக்னோ', 'Varanasi': 'வாரணாசி', 'Agra': 'ஆக்ரா', 'Kanpur Nagar': 'கான்பூர் நகரம்', 'Prayagraj': 'பிரயாக்ராஜ்', 'Ayodhya': 'அயோத்தி', 'Mathura': 'மதுரா', 'Gorakhpur': 'கோரக்பூர்', 'Meerut': 'மீரட்',
  'Patna': 'பாட்னா', 'Gaya': 'கயா', 'Muzaffarpur': 'முசாபர்பூர்', 'Darbhanga': 'தர்பங்கா',
  'Bhopal': 'போபால்', 'Indore': 'இந்தூர்', 'Gwalior': 'குவாலியர்', 'Jabalpur': 'ஜபல்பூர்', 'Ujjain': 'உஜ்ஜைன்',
  'Amritsar': 'அமிர்தசரஸ்', 'Ludhiana': 'லூதியானா', 'Jalandhar': 'ஜலந்தர்', 'Patiala': 'பாட்டியாலா', 'Chandigarh': 'சண்டிகர்',
  'Puducherry': 'புதுச்சேரி', 'Karaikal': 'காரைக்கால்', 'Mahe': 'மாஹே', 'Yanam': 'ஏனாம்',
  'Srinagar': 'ஸ்ரீநகர்', 'Jammu': 'ஜம்மு', 'Leh': 'லே', 'Kargil': 'கார்கில்',
  'North Goa': 'வட கோவா', 'South Goa': 'தென் கோவா', 'Shimla': 'சிம்லா', 'Dehradun': 'டேராடூன்', 'Haridwar': 'ஹரித்வார்', 'Nainital': 'நைனிடால்',
  'Ranchi': 'ராஞ்சி', 'Dhanbad': 'தன்பாத்', 'Raipur': 'ராய்ப்பூர்', 'Puri': 'பூரி', 'Cuttack': 'கட்டாக்', 'Khordha': 'கோர்தா',
  'Kamrup Metropolitan': 'காம்ரூப் மாநகரம்', 'Dibrugarh': 'திப்ருகர்', 'Imphal East': 'கிழக்கு இம்பால்', 'Imphal West': 'மேற்கு இம்பால்',
  'Aizawl': 'அய்சால்', 'Kohima': 'கோஹிமா', 'Dimapur': 'திமாபூர்', 'Gangtok': 'கேங்டாக்', 'Tawang': 'தவாங்',
  'Gurugram': 'குருகிராம்', 'Faridabad': 'ஃபரிதாபாத்', 'Panipat': 'பானிபட்', 'Kurukshetra': 'குருக்ஷேத்திரம்',
  'Nicobar': 'நிக்கோபார்', 'South Andaman': 'தென் அந்தமான்', 'North and Middle Andaman': 'வட மற்றும் மத்திய அந்தமான்',
  'Lakshadweep': 'லட்சத்தீவு', 'Daman': 'தாமன்', 'Diu': 'தியூ', 'Dadra and Nagar Haveli': 'தாத்ரா மற்றும் நகர் ஹவேலி'
};

const WORD_REPL = {
  north: 'வட', south: 'தென்', east: 'கிழக்கு', west: 'மேற்கு', central: 'மத்திய',
  upper: 'மேல்', lower: 'கீழ்', new: 'புது', hills: 'மலை', hill: 'மலை',
  valley: 'பள்ளத்தாக்கு', rural: 'ஊரகம்', urban: 'நகரம்', city: 'நகரம்',
  and: 'மற்றும்', middle: 'மத்திய', sub: 'துணை', greater: 'பெரு'
};

// Simple phonetic converter to show Tamil district names
function translitWord(word) {
  const low = word.toLowerCase();
  if (WORD_REPL[low]) return WORD_REPL[low];

  const vowels = {
    a: ['அ', ''], aa: ['ஆ', 'ா'], i: ['இ', 'ி'], ii: ['ஈ', 'ீ'], ee: ['ஈ', 'ீ'],
    u: ['உ', 'ு'], uu: ['ஊ', 'ூ'], oo: ['ஊ', 'ூ'], e: ['எ', 'ெ'], ae: ['ஏ', 'ே'],
    ai: ['ஐ', 'ை'], o: ['ஒ', 'ொ'], oa: ['ஓ', 'ோ'], au: ['ஔ', 'ௌ'], ou: ['ஔ', 'ௌ']
  };
  const consonants = [
    ['ksh', 'க்ஷ'], ['sh', 'ஷ'], ['ch', 'ச'], ['th', 'த'], ['dh', 'த'], ['bh', 'ப'], ['ph', 'ப'],
    ['kh', 'க'], ['gh', 'க'], ['jh', 'ஜ'], ['ng', 'ங்'], ['nj', 'ஞ்'],
    ['k', 'க'], ['g', 'க'], ['c', 'ச'], ['s', 'ச'], ['j', 'ஜ'], ['t', 'ட'], ['d', 'ட'],
    ['n', 'ந'], ['p', 'ப'], ['b', 'ப'], ['m', 'ம'], ['y', 'ய'], ['r', 'ர'], ['l', 'ல'],
    ['v', 'வ'], ['w', 'வ'], ['f', 'ஃப'], ['z', 'ஜ'], ['h', 'ஹ'], ['q', 'க'], ['x', 'க்ஸ']
  ];
  const vowelKeys = ['aa', 'ee', 'ii', 'oo', 'uu', 'ai', 'au', 'ou', 'ae', 'oa', 'a', 'e', 'i', 'o', 'u'];

  const s = low.replace(/[^a-z]/g, '');
  if (!s) return word;

  let out = '';
  let lastWasConsonant = false;
  let i = 0;

  while (i < s.length) {
    let foundConsonant = null;
    for (let j = 0; j < consonants.length; j++) {
      if (s.startsWith(consonants[j][0], i)) {
        foundConsonant = consonants[j];
        break;
      }
    }
    if (foundConsonant) {
      if (lastWasConsonant) out += '்';
      let baseChar = foundConsonant[1];
      if (foundConsonant[0] === 'n' && i > 0) baseChar = 'ன';
      if (foundConsonant[0] === 's' && (i === 0 || s[i + 1] === 's')) baseChar = 'ஸ';
      out += baseChar;
      i += foundConsonant[0].length;
      lastWasConsonant = true;
      continue;
    }

    let foundVowel = null;
    for (let k = 0; k < vowelKeys.length; k++) {
      if (s.startsWith(vowelKeys[k], i)) {
        foundVowel = vowelKeys[k];
        break;
      }
    }
    if (foundVowel) {
      out += lastWasConsonant ? vowels[foundVowel][1] : vowels[foundVowel][0];
      i += foundVowel.length;
      lastWasConsonant = false;
      continue;
    }

    i++;
  }

  if (lastWasConsonant) out += '்';
  return out || word;
}

function toTamilName(name) {
  if (EXPLICIT_TA[name]) return EXPLICIT_TA[name];
  const parts = name.split(/(\s+|-)/);
  let result = '';
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    result += /^[A-Za-z]+$/.test(part) ? translitWord(part) : part;
  }
  return result;
}

const TN_DETAILS = [
  { id: 'ariyalur', name: 'Ariyalur', nameTa: 'அரியலூர்', x: 215, y: 175 },
  { id: 'chengalpattu', name: 'Chengalpattu', nameTa: 'செங்கல்பட்டு', x: 256, y: 80 },
  { id: 'chennai', name: 'Chennai', nameTa: 'சென்னை', x: 263, y: 58, featured: true, region: 'North coast', regionTa: 'வட கடற்கரை', regime: 'Break monsoon', rain24: 3.1, rain7: 21.7, confidence: 76, trend: 'Steady', risk: 'Monitor', takeaway: 'Mostly dry spells with brief evening showers in this sample.', takeawayTa: 'பெரும்பாலும் வறண்ட வானிலையும் மாலை நேரத்தில் லேசான தூறலும் காணப்படுகிறது.' },
  { id: 'coimbatore', name: 'Coimbatore', nameTa: 'கோயம்புத்தூர்', x: 105, y: 208, featured: true, region: 'Western interior', regionTa: 'மேற்கு உள்பகுதி', regime: 'Coastal / hill', rain24: 18.4, rain7: 86.4, confidence: 82, trend: 'Rising', risk: 'Elevated', takeaway: 'Ghat-side showers feature in this sample; plains remain mostly moderate.', takeawayTa: 'மலைச்சரிவு பகுதிகளில் மழை காணப்படுகிறது; சமவெளியில் மிதமான மழையே நீடிக்கிறது.' },
  { id: 'cuddalore', name: 'Cuddalore', nameTa: 'கடலூர்', x: 251, y: 148, featured: true, region: 'Central coast', regionTa: 'மத்திய கடற்கரை', regime: 'Low / depression', rain24: 38.0, rain7: 104.2, confidence: 74, trend: 'Rising', risk: 'Elevated', takeaway: 'Rather heavy coastal bursts are included in this illustrative outlook.', takeawayTa: 'கடலோரப் பகுதிகளில் சற்று கனமழை பெய்ய வாய்ப்புள்ளதாக மாதிரி காட்டுகிறது.' },
  { id: 'dharmapuri', name: 'Dharmapuri', nameTa: 'தர்மபுரி', x: 140, y: 120 },
  { id: 'dindigul', name: 'Dindigul', nameTa: 'திண்டுக்கல்', x: 155, y: 248 },
  { id: 'erode', name: 'Erode', nameTa: 'ஈரோடு', x: 126, y: 175 },
  { id: 'kallakurichi', name: 'Kallakurichi', nameTa: 'கள்ளக்குறிச்சி', x: 212, y: 142 },
  { id: 'kanchipuram', name: 'Kanchipuram', nameTa: 'காஞ்சிபுரம்', x: 234, y: 82 },
  { id: 'kanyakumari', name: 'Kanyakumari', nameTa: 'கன்னியாகுமரி', x: 158, y: 378 },
  { id: 'karur', name: 'Karur', nameTa: 'கரூர்', x: 165, y: 212 },
  { id: 'krishnagiri', name: 'Krishnagiri', nameTa: 'கிருஷ்ணகிரி', x: 132, y: 92 },
  { id: 'madurai', name: 'Madurai', nameTa: 'மதுரை', x: 173, y: 276, featured: true, region: 'South interior', regionTa: 'தெற்கு உள்பகுதி', regime: 'Active monsoon', rain24: 12.2, rain7: 54.0, confidence: 71, trend: 'Steady', risk: 'Monitor', takeaway: 'Scattered light-to-moderate rain; continue routine field checks.', takeawayTa: 'பரவலாக லேசானது முதல் மிதமான மழை; வழக்கமான வயல் ஆய்வுகளைத் தொடரவும்.' },
  { id: 'mayiladuthurai', name: 'Mayiladuthurai', nameTa: 'மயிலாடுதுறை', x: 256, y: 194 },
  { id: 'nagapattinam', name: 'Nagapattinam', nameTa: 'நாகப்பட்டினம்', x: 265, y: 230, featured: true, region: 'Delta coast', regionTa: 'டெல்டா கடற்கரை', regime: 'Western disturbance', rain24: 24.5, rain7: 77.1, confidence: 63, trend: 'Easing', risk: 'Monitor', takeaway: 'Erratic showers ease in the sample; review updated local information.', takeawayTa: 'விட்டு விட்டு பெய்யும் மழை குறைகிறது; புதுப்பிக்கப்பட்ட உள்ளூர் தகவலைப் பார்க்கவும்.' },
  { id: 'namakkal', name: 'Namakkal', nameTa: 'நாமக்கல்', x: 166, y: 184 },
  { id: 'nilgiris', name: 'The Nilgiris', nameTa: 'நீலகிரி', x: 87, y: 172, featured: true, region: 'Western hills', regionTa: 'மேற்கு மலைப்பகுதி', regime: 'Coastal / hill', rain24: 71.6, rain7: 212.3, confidence: 84, trend: 'Rising', risk: 'High attention', takeaway: 'Heavy hill rain in this sample; monitor slope and road conditions.', takeawayTa: 'மலைப்பகுதியில் கனமழை; சரிவுகள் மற்றும் சாலை நிலைகளைக் கண்காணிக்கவும்.' },
  { id: 'perambalur', name: 'Perambalur', nameTa: 'பெரம்பலூர்', x: 202, y: 172 },
  { id: 'pudukkottai', name: 'Pudukkottai', nameTa: 'புதுக்கோட்டை', x: 206, y: 246 },
  { id: 'ramanathapuram', name: 'Ramanathapuram', nameTa: 'ராமநாதபுரம்', x: 204, y: 310 },
  { id: 'ranipet', name: 'Ranipet', nameTa: 'ராணிப்பேட்டை', x: 212, y: 72 },
  { id: 'salem', name: 'Salem', nameTa: 'சேலம்', x: 162, y: 152 },
  { id: 'sivaganga', name: 'Sivaganga', nameTa: 'சிவகங்கை', x: 194, y: 280 },
  { id: 'tenkasi', name: 'Tenkasi', nameTa: 'தென்காசி', x: 122, y: 334 },
  { id: 'thanjavur', name: 'Thanjavur', nameTa: 'தஞ்சாவூர்', x: 230, y: 211, featured: true, region: 'Delta', regionTa: 'டெல்டா பகுதி', regime: 'Low / depression', rain24: 42.8, rain7: 138.5, confidence: 79, trend: 'Rising', risk: 'High attention', takeaway: 'Repeated rain bands could increase waterlogging in low-lying fields.', takeawayTa: 'தொடர் மழைப் பட்டைகளால் தாழ்வான வயல்களில் நீர் தேங்கும் வாய்ப்பு உள்ளது.' },
  { id: 'theni', name: 'Theni', nameTa: 'தேனி', x: 128, y: 284 },
  { id: 'thoothukudi', name: 'Thoothukudi', nameTa: 'தூத்துக்குடி', x: 176, y: 350 },
  { id: 'tiruchirappalli', name: 'Tiruchirappalli', nameTa: 'திருச்சிராப்பள்ளி', x: 190, y: 204 },
  { id: 'tirunelveli', name: 'Tirunelveli', nameTa: 'திருநெல்வேலி', x: 142, y: 355, featured: true, region: 'Far south', regionTa: 'தென் பகுதி', regime: 'Break monsoon', rain24: 1.2, rain7: 9.8, confidence: 68, trend: 'Easing', risk: 'Monitor', takeaway: 'A relatively dry sample spell; review local conditions before field work.', takeawayTa: 'ஒப்பீட்டளவில் வறண்ட காலம்; வயல் பணிகளுக்கு முன் உள்ளூர் நிலையைச் சரிபார்க்கவும்.' },
  { id: 'tirupathur', name: 'Tirupathur', nameTa: 'திருப்பத்தூர்', x: 165, y: 98 },
  { id: 'tiruppur', name: 'Tiruppur', nameTa: 'திருப்பூர்', x: 126, y: 214 },
  { id: 'tiruvallur', name: 'Tiruvallur', nameTa: 'திருவள்ளூர்', x: 245, y: 46 },
  { id: 'tiruvannamalai', name: 'Tiruvannamalai', nameTa: 'திருவண்ணாமலை', x: 204, y: 112 },
  { id: 'tiruvarur', name: 'Tiruvarur', nameTa: 'திருவாரூர்', x: 248, y: 222 },
  { id: 'vellore', name: 'Vellore', nameTa: 'வேலூர்', x: 192, y: 78 },
  { id: 'viluppuram', name: 'Viluppuram', nameTa: 'விழுப்புரம்', x: 228, y: 128 },
  { id: 'virudhunagar', name: 'Virudhunagar', nameTa: 'விருதுநகர்', x: 154, y: 306 }
];

const RAW_STATES = [
  ['andhra_pradesh', 'Andhra Pradesh', 'ஆந்திரப் பிரதேசம்', 'state', 'Active monsoon', 24,
    ['Alluri Sitharama Raju', 'Anakapalli', 'Ananthapuramu', 'Annamayya', 'Bapatla', 'Chittoor', 'Dr. B.R. Ambedkar Konaseema', 'East Godavari', 'Eluru', 'Guntur', 'Kakinada', 'Krishna', 'Kurnool', 'Nandyal', 'NTR', 'Palnadu', 'Parvathipuram Manyam', 'Prakasam', 'Sri Potti Sriramulu Nellore', 'Sri Sathya Sai', 'Srikakulam', 'Tirupati', 'Visakhapatnam', 'Vizianagaram', 'West Godavari', 'YSR Kadapa']],
  ['arunachal_pradesh', 'Arunachal Pradesh', 'அருணாச்சலப் பிரதேசம்', 'state', 'Coastal / hill', 38,
    ['Anjaw', 'Bichom', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang', 'Kamle', 'Keyi Panyor', 'Kra Daadi', 'Kurung Kumey', 'Lepa Rada', 'Lohit', 'Longding', 'Lower Dibang Valley', 'Lower Siang', 'Lower Subansiri', 'Namsai', 'Pakke-Kessang', 'Papum Pare', 'Shi Yomi', 'Siang', 'Tawang', 'Tirap', 'Upper Siang', 'Upper Subansiri', 'West Kameng', 'West Siang']],
  ['assam', 'Assam', 'அசாம்', 'state', 'Active monsoon', 42,
    ['Bajali', 'Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo', 'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Dima Hasao', 'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai', 'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong', 'Karimganj', 'Kokrajhar', 'Lakhimpur', 'Majuli', 'Morigaon', 'Nagaon', 'Nalbari', 'Sivasagar', 'Sonitpur', 'South Salmara-Mankachar', 'Tamulpur', 'Tinsukia', 'Udalguri', 'West Karbi Anglong']],
  ['bihar', 'Bihar', 'பீகார்', 'state', 'Low / depression', 28,
    ['Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur', 'Bhojpur', 'Buxar', 'Darbhanga', 'East Champaran', 'Gaya', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur', 'Katihar', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Munger', 'Muzaffarpur', 'Nalanda', 'Nawada', 'Patna', 'Purnia', 'Rohtas', 'Saharsa', 'Samastipur', 'Saran', 'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul', 'Vaishali', 'West Champaran']],
  ['chhattisgarh', 'Chhattisgarh', 'சத்தீஸ்கர்', 'state', 'Active monsoon', 29,
    ['Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur', 'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariaband', 'Gaurela-Pendra-Marwahi', 'Janjgir-Champa', 'Jashpur', 'Kabirdham', 'Kanker', 'Khairagarh-Chhuikhadan-Gandai', 'Kondagaon', 'Korba', 'Korea', 'Mahasamund', 'Manendragarh-Chirmiri-Bharatpur', 'Mohla-Manpur-Ambagarh Chowki', 'Mungeli', 'Narayanpur', 'Raigarh', 'Raipur', 'Rajnandgaon', 'Sakti', 'Sarangarh-Bilaigarh', 'Sukma', 'Surajpur', 'Surguja']],
  ['goa', 'Goa', 'கோவா', 'state', 'Coastal / hill', 54,
    ['North Goa', 'South Goa']],
  ['gujarat', 'Gujarat', 'குஜராத்', 'state', 'Low / depression', 22,
    ['Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar', 'Botad', 'Chhota Udaipur', 'Dahod', 'Dang', 'Devbhoomi Dwarka', 'Gandhinagar', 'Gir Somnath', 'Jamnagar', 'Junagadh', 'Kheda', 'Kutch', 'Mahisagar', 'Mehsana', 'Morbi', 'Narmada', 'Navsari', 'Panchmahal', 'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha', 'Surat', 'Surendranagar', 'Tapi', 'Vadodara', 'Valsad']],
  ['haryana', 'Haryana', 'ஹரியானா', 'state', 'Western disturbance', 11,
    ['Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal', 'Karnal', 'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal', 'Panchkula', 'Panipat', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar']],
  ['himachal_pradesh', 'Himachal Pradesh', 'இமாச்சலப் பிரதேசம்', 'state', 'Western disturbance', 26,
    ['Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu', 'Lahaul and Spiti', 'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una']],
  ['jharkhand', 'Jharkhand', 'ஜார்க்கண்ட்', 'state', 'Low / depression', 30,
    ['Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahibganj', 'Seraikela Kharsawan', 'Simdega', 'West Singhbhum']],
  ['karnataka', 'Karnataka', 'கர்நாடகா', 'state', 'Coastal / hill', 33,
    ['Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban', 'Bidar', 'Chamarajanagar', 'Chikkaballapur', 'Chikkamagaluru', 'Chitradurga', 'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir']],
  ['kerala', 'Kerala', 'கேரளா', 'state', 'Active monsoon', 49,
    ['Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam', 'Kottayam', 'Kozhikode', 'Malappuram', 'Palakkad', 'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur', 'Wayanad']],
  ['madhya_pradesh', 'Madhya Pradesh', 'மத்தியப் பிரதேசம்', 'state', 'Active monsoon', 24,
    ['Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior', 'Harda', 'Narmadapuram', 'Indore', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Maihar', 'Mandla', 'Mandsaur', 'Mauganj', 'Morena', 'Narsinghpur', 'Neemuch', 'Niwari', 'Pandhurna', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha']],
  ['maharashtra', 'Maharashtra', 'மகாராஷ்டிரா', 'state', 'Active monsoon', 35,
    ['Ahmednagar', 'Akola', 'Amravati', 'Chhatrapati Sambhajinagar', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Dharashiv', 'Palghar', 'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal']],
  ['manipur', 'Manipur', 'மணிப்பூர்', 'state', 'Coastal / hill', 31,
    ['Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West', 'Jiribam', 'Kakching', 'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl', 'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul']],
  ['meghalaya', 'Meghalaya', 'மேகாலயா', 'state', 'Coastal / hill', 62,
    ['East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills', 'Eastern West Khasi Hills', 'North Garo Hills', 'Ri-Bhoi', 'South Garo Hills', 'South West Garo Hills', 'South West Khasi Hills', 'West Garo Hills', 'West Jaintia Hills', 'West Khasi Hills']],
  ['mizoram', 'Mizoram', 'மிசோரம்', 'state', 'Coastal / hill', 36,
    ['Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib', 'Lawngtlai', 'Lunglei', 'Mamit', 'Saiha', 'Saitual', 'Serchhip']],
  ['nagaland', 'Nagaland', 'நாகாலாந்து', 'state', 'Coastal / hill', 29,
    ['Chümoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Mokokchung', 'Mon', 'Niuland', 'Noklak', 'Peren', 'Phek', 'Shamator', 'Tseminyü', 'Tuensang', 'Wokha', 'Zunheboto']],
  ['odisha', 'Odisha', 'ஒடிசா', 'state', 'Low / depression', 36,
    ['Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh', 'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri', 'Mayurbhanj', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh']],
  ['punjab', 'Punjab', 'பஞ்சாப்', 'state', 'Western disturbance', 13,
    ['Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur', 'Jalandhar', 'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa', 'Moga', 'Pathankot', 'Patiala', 'Rupnagar', 'Sahibzada Ajit Singh Nagar', 'Sangrur', 'Shahid Bhagat Singh Nagar', 'Sri Muktsar Sahib', 'Tarn Taran']],
  ['rajasthan', 'Rajasthan', 'ராஜஸ்தான்', 'state', 'Break monsoon', 9,
    ['Ajmer', 'Alwar', 'Anupgarh', 'Balotra', 'Banswara', 'Baran', 'Barmer', 'Beawar', 'Bharatpur', 'Bhilwara', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa', 'Deeg', 'Dholpur', 'Didwana-Kuchaman', 'Dudu', 'Dungarpur', 'Gangapur City', 'Hanumangarh', 'Jaipur', 'Jaipur Rural', 'Jaisalmer', 'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Jodhpur Rural', 'Karauli', 'Kekri', 'Khairthal-Tijara', 'Kota', 'Kotputli-Behror', 'Nagaur', 'Neem Ka Thana', 'Pali', 'Phalodi', 'Pratapgarh', 'Rajsamand', 'Salumbar', 'Sanchore', 'Sawai Madhopur', 'Shahpura', 'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur']],
  ['sikkim', 'Sikkim', 'சிக்கிம்', 'state', 'Coastal / hill', 44,
    ['Gangtok', 'Gyalshing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng']],
  ['tamil_nadu', 'Tamil Nadu', 'தமிழ்நாடு', 'state', 'Active monsoon', 24, null],
  ['telangana', 'Telangana', 'தெலங்கானா', 'state', 'Active monsoon', 23,
    ['Adilabad', 'Bhadradri Kothagudem', 'Hanamkonda', 'Hyderabad', 'Jagtial', 'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal', 'Kamareddy', 'Karimnagar', 'Khammam', 'Kumuram Bheem Asifabad', 'Mahabubabad', 'Mahabubnagar', 'Mancherial', 'Medak', 'Medchal-Malkajgiri', 'Mulugu', 'Nagarkurnool', 'Nalgonda', 'Narayanpet', 'Nirmal', 'Nizamabad', 'Peddapalli', 'Rajanna Sircilla', 'Rangareddy', 'Sangareddy', 'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Yadadri Bhuvanagiri']],
  ['tripura', 'Tripura', 'திரிபுரா', 'state', 'Active monsoon', 37,
    ['Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala', 'South Tripura', 'Unakoti', 'West Tripura']],
  ['uttar_pradesh', 'Uttar Pradesh', 'உத்தரப் பிரதேசம்', 'state', 'Low / depression', 19,
    ['Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya', 'Ayodhya', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti', 'Bhadohi', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah', 'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar', 'Ghaziabad', 'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jalaun', 'Jaunpur', 'Jhansi', 'Kannauj', 'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi', 'Kushinagar', 'Lakhimpur Kheri', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba', 'Mainpuri', 'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad', 'Muzaffarnagar', 'Pilibhit', 'Pratapgarh', 'Prayagraj', 'Raebareli', 'Rampur', 'Saharanpur', 'Sambhal', 'Sant Kabir Nagar', 'Shahjahanpur', 'Shamli', 'Shravasti', 'Siddharthnagar', 'Sitapur', 'Sonbhadra', 'Sultanpur', 'Unnao', 'Varanasi']],
  ['uttarakhand', 'Uttarakhand', 'உத்தராகண்ட்', 'state', 'Coastal / hill', 32,
    ['Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar', 'Nainital', 'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag', 'Tehri Garhwal', 'Udham Singh Nagar', 'Uttarkashi']],
  ['west_bengal', 'West Bengal', 'மேற்கு வங்காளம்', 'state', 'Low / depression', 34,
    ['Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur', 'Darjeeling', 'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram', 'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia', 'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur', 'Purba Bardhaman', 'Purba Medinipur', 'Purulia', 'South 24 Parganas', 'Uttar Dinajpur']],
  // 8 Union Territories
  ['andaman_nicobar', 'Andaman & Nicobar Islands', 'அந்தமான் & நிக்கோபார் தீவுகள்', 'ut', 'Low / depression', 46,
    ['Nicobar', 'North and Middle Andaman', 'South Andaman']],
  ['chandigarh', 'Chandigarh', 'சண்டிகர்', 'ut', 'Western disturbance', 14,
    ['Chandigarh']],
  ['dadra_nagar_daman_diu', 'Dadra & Nagar Haveli and Daman & Diu', 'தாத்ரா & நகர் ஹவேலி மற்றும் தாமன் & தியூ', 'ut', 'Coastal / hill', 39,
    ['Dadra and Nagar Haveli', 'Daman', 'Diu']],
  ['delhi', 'Delhi (NCT)', 'டெல்லி', 'ut', 'Western disturbance', 14,
    ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'North East Delhi', 'North West Delhi', 'Shahdara', 'South Delhi', 'South East Delhi', 'South West Delhi', 'West Delhi']],
  ['jammu_kashmir', 'Jammu & Kashmir', 'ஜம்மு & காஷ்மீர்', 'ut', 'Western disturbance', 18,
    ['Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal', 'Jammu', 'Kathua', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian', 'Srinagar', 'Udhampur']],
  ['ladakh', 'Ladakh', 'லடாக்', 'ut', 'Break monsoon', 3,
    ['Kargil', 'Leh']],
  ['lakshadweep', 'Lakshadweep', 'லட்சத்தீவு', 'ut', 'Active monsoon', 44,
    ['Lakshadweep']],
  ['puducherry', 'Puducherry', 'புதுச்சேரி', 'ut', 'Coastal / hill', 26,
    ['Karaikal', 'Mahe', 'Puducherry', 'Yanam']]
];

// Simple deterministic seed number from a district name string
function simpleSeed(text) {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum = (sum * 31 + text.charCodeAt(i)) % 100000;
  }
  return sum;
}

// Simple deterministic decimal between 0 and 1
function simpleRand(seed) {
  const value = Math.abs(Math.sin(seed + 1)) * 1000;
  return value - Math.floor(value);
}

function makeSlug(stateId, name) {
  return stateId + '__' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

const REGIMES = ['Active monsoon', 'Break monsoon', 'Low / depression', 'Coastal / hill', 'Western disturbance'];
const REGIME_TA_MAP = {
  'Active monsoon': 'செயலில் உள்ள பருவமழை',
  'Break monsoon': 'இடைவெளி பருவமழை',
  'Low / depression': 'குறைந்த காற்றழுத்தம்',
  'Coastal / hill': 'கடலோர / மலை மழை',
  'Western disturbance': 'மேற்கத்திய இடையூறு'
};

function makeDistrictObj(stateMeta, dName, idx) {
  const seed = simpleSeed(stateMeta.id + ':' + dName + ':' + idx);
  const r1 = simpleRand(seed);
  const r2 = simpleRand(seed + 11);
  const r3 = simpleRand(seed + 23);

  const rain24 = Math.round((stateMeta.baseRain * (0.45 + r1 * 1.35)) * 10) / 10;
  const rain7 = Math.round((rain24 * (2.8 + r2 * 1.5)) * 10) / 10;
  const confidence = Math.round(64 + r3 * 24);
  const regime = r2 < 0.6 ? stateMeta.baseRegime : REGIMES[seed % REGIMES.length];

  let trend = 'Easing';
  if (r1 < 0.34) trend = 'Rising';
  else if (r1 < 0.68) trend = 'Steady';

  let risk = 'Monitor';
  if (rain24 >= 52 || rain7 >= 175) risk = 'High attention';
  else if (rain24 >= 24 || rain7 >= 90) risk = 'Elevated';

  const nameTa = toTamilName(dName);
  const regTa = REGIME_TA_MAP[regime] || regime;

  return {
    id: makeSlug(stateMeta.id, dName),
    country: 'india',
    stateId: stateMeta.id,
    stateName: stateMeta.name,
    stateNameTa: stateMeta.nameTa,
    name: dName,
    nameTa: nameTa,
    region: stateMeta.name + ' · India',
    regionTa: stateMeta.nameTa + ' · இந்தியா',
    regime: regime,
    rain24: rain24,
    rain7: rain7,
    confidence: confidence,
    trend: trend,
    risk: risk,
    takeaway: 'Illustrative ' + regime.toLowerCase() + ' outlook for ' + dName + ', ' + stateMeta.name + '; confirm with local bulletins.',
    takeawayTa: stateMeta.nameTa + ' மாநிலம் ' + nameTa + ' மாவட்டத்திற்கான ' + regTa + ' மாதிரி முன்னோட்டம்; உள்ளூர் அறிவிப்புகளை உறுதிப்படுத்தவும்.'
  };
}

function buildIndiaStates() {
  const statesList = [];

  for (let i = 0; i < RAW_STATES.length; i++) {
    const row = RAW_STATES[i];
    const stateMeta = {
      id: row[0],
      name: row[1],
      nameTa: row[2],
      type: row[3],
      baseRegime: row[4],
      baseRain: row[5]
    };
    const rawList = row[6];
    const districts = [];

    if (stateMeta.id === 'tamil_nadu') {
      for (let j = 0; j < TN_DETAILS.length; j++) {
        const td = TN_DETAILS[j];
        if (td.featured) {
          districts.push({
            id: td.id,
            country: 'india',
            stateId: 'tamil_nadu',
            stateName: 'Tamil Nadu',
            stateNameTa: 'தமிழ்நாடு',
            name: td.name,
            nameTa: td.nameTa,
            region: td.region + ' · Tamil Nadu',
            regionTa: td.regionTa + ' · தமிழ்நாடு',
            regime: td.regime,
            rain24: td.rain24,
            rain7: td.rain7,
            confidence: td.confidence,
            trend: td.trend,
            risk: td.risk,
            x: td.x,
            y: td.y,
            featured: true,
            takeaway: td.takeaway,
            takeawayTa: td.takeawayTa
          });
        } else {
          const gen = makeDistrictObj(stateMeta, td.name, j);
          gen.id = td.id;
          gen.nameTa = td.nameTa;
          gen.x = td.x;
          gen.y = td.y;
          districts.push(gen);
        }
      }
    } else {
      for (let j = 0; j < rawList.length; j++) {
        districts.push(makeDistrictObj(stateMeta, rawList[j], j));
      }
    }

    statesList.push({
      id: stateMeta.id,
      name: stateMeta.name,
      nameTa: stateMeta.nameTa,
      type: stateMeta.type,
      baseRegime: stateMeta.baseRegime,
      baseRain: stateMeta.baseRain,
      districts: districts
    });
  }

  return statesList;
}

const INDIA_STATES = buildIndiaStates();
