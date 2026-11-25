export const insuranceOptions = [
  'Pradhan Mantri Fasal Bima Yojana',
  'Weather Based Crop Insurance Scheme',
  'No insurance required',
];

export const quantityUnits = ['Quintals', 'Tonnes', 'Kg'];

/** Sentinel id for free-text / Other crop entry. */
export const OTHER_CROP_ID = 'other';

export function isOtherCrop(id) {
  return id === OTHER_CROP_ID;
}

/** Official / widely used regional language by state (lowercase keys). */
const STATE_LANG = {
  'andhra pradesh': 'te',
  telangana: 'te',
  karnataka: 'kn',
  'tamil nadu': 'ta',
  kerala: 'ml',
  maharashtra: 'mr',
  goa: 'mr',
  gujarat: 'gu',
  'west bengal': 'bn',
  odisha: 'or',
  orissa: 'or',
  punjab: 'pa',
  'uttar pradesh': 'hi',
  'madhya pradesh': 'hi',
  bihar: 'hi',
  rajasthan: 'hi',
  haryana: 'hi',
  delhi: 'hi',
  'nct of delhi': 'hi',
  jharkhand: 'hi',
  chhattisgarh: 'hi',
  uttarakhand: 'hi',
  'himachal pradesh': 'hi',
  'jammu and kashmir': 'hi',
  ladakh: 'hi',
};

export const crops = [
  {
    id: 'paddy',
    name: 'Paddy',
    names: { te: 'వరి', hi: 'धान', kn: 'ಭತ್ತ', ta: 'நெல்', ml: 'നെല്ല്', mr: 'भात', gu: 'ડાંગર', bn: 'ধান', or: 'ଧାନ', pa: 'ਝੋਨਾ' },
    image: '/images/crops/paddy.jpg',
    targetAcres: 100000,
    seedsTaken: 10000,
    cultivated: 120000,
    approved: 100000,
    status: 'Approved',
    applicationDate: '2024-06-18',
    surveyNumbers: ['245/A', '246/B', '247/1'],
    location: {
      state: 'Telangana',
      district: 'Warangal',
      mandal: 'Geesukonda',
      village: 'Enumamula',
      pincode: '506006',
    },
    insurance: 'Pradhan Mantri Fasal Bima Yojana',
    season: 'Kharif 2024',
  },
  {
    id: 'chickpea',
    name: 'Chickpea',
    names: { te: 'శనగలు', hi: 'चना', kn: 'ಕಡಲೆ', ta: 'கொண்டைக்கடலை', ml: 'കടല', mr: 'हरभरा', gu: 'ચણા', bn: 'ছোলা', or: 'ବୁଟ', pa: 'ਛੋਲੇ' },
    image: '/images/crops/chickpea.jpg',
    targetAcres: 50000,
    seedsTaken: 7000,
    cultivated: 50000,
    approved: 60000,
    status: 'Approved',
    applicationDate: '2024-10-04',
    surveyNumbers: ['118', '119/C'],
    location: {
      state: 'Telangana',
      district: 'Nizamabad',
      mandal: 'Armoor',
      village: 'Balkonda',
      pincode: '503224',
    },
    insurance: 'Weather Based Crop Insurance Scheme',
    season: 'Rabi 2024',
  },
  {
    id: 'maize',
    name: 'Maize',
    names: { te: 'మొక్కజొన్న', hi: 'मक्का', kn: 'ಮೆಕ್ಕೆಜೋಳ', ta: 'மக்காச்சோளம்', ml: 'ചോളം', mr: 'मका', gu: 'મકાઈ', bn: 'ভুট্টা', or: 'ମକା', pa: 'ਮੱਕੀ' },
    image: '/images/crops/maize.jpg',
    targetAcres: 80000,
    seedsTaken: 12000,
    cultivated: 65000,
    approved: 80000,
    status: 'Under Review',
    applicationDate: '2024-07-22',
    surveyNumbers: ['88/2', '89', '90/A'],
    location: {
      state: 'Andhra Pradesh',
      district: 'Kurnool',
      mandal: 'Nandyal',
      village: 'Allagadda',
      pincode: '518543',
    },
    insurance: 'Pradhan Mantri Fasal Bima Yojana',
    season: 'Kharif 2024',
  },
  {
    id: 'peanut',
    name: 'Peanut',
    names: { te: 'వేరుశనగ', hi: 'मूंगफली', kn: 'ಕಡಲೆಕಾಯಿ', ta: 'நிலக்கடலை', ml: 'നിലക്കടല', mr: 'शेंगदाणे', gu: 'મગફળી', bn: 'চিনাবাদাম', or: 'ଚିନାବାଦାମ', pa: 'ਮੂੰਗਫਲੀ' },
    image: '/images/crops/peanut.jpg',
    targetAcres: 30000,
    seedsTaken: 9000,
    cultivated: 26000,
    approved: 30000,
    status: 'Approved',
    applicationDate: '2024-06-30',
    surveyNumbers: ['52', '53/B'],
    location: {
      state: 'Andhra Pradesh',
      district: 'Guntur',
      mandal: 'Tenali',
      village: 'Kollipara',
      pincode: '522301',
    },
    insurance: 'Pradhan Mantri Fasal Bima Yojana',
    season: 'Kharif 2024',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    names: { te: 'పత్తి', hi: 'कपास', kn: 'ಹತ್ತಿ', ta: 'பருத்தி', ml: 'പരുത്തി', mr: 'कापूस', gu: 'કપાસ', bn: 'তুলা', or: 'କପାସ', pa: 'ਕਪਾਹ' },
    image: '/images/crops/cotton.jpg',
    targetAcres: 40000,
    seedsTaken: 20000,
    cultivated: 32500,
    approved: 30000,
    status: 'Pending',
    applicationDate: '2024-08-11',
    surveyNumbers: ['301', '302/A', '304'],
    location: {
      state: 'Telangana',
      district: 'Warangal',
      mandal: 'Warangal',
      village: 'Kazipet',
      pincode: '506003',
    },
    insurance: 'Weather Based Crop Insurance Scheme',
    season: 'Kharif 2024',
  },
  {
    id: 'brinjal',
    name: 'Brinjal',
    names: { te: 'వంకాయ', hi: 'बैंगन', kn: 'ಬದನೆಕಾಯಿ', ta: 'கத்தரிக்காய்', ml: 'വഴുതനങ്ങ', mr: 'वांगी', gu: 'રીંગણ', bn: 'বেগুন', or: 'ବାଇଗଣ', pa: 'ਬੈਂਗਣ' },
    image: '/images/crops/brinjal.jpg',
    targetAcres: 10000,
    seedsTaken: 2000,
    cultivated: 9100,
    approved: 10000,
    status: 'Rejected',
    applicationDate: '2024-09-02',
    surveyNumbers: ['14/1'],
    location: {
      state: 'Telangana',
      district: 'Khammam',
      mandal: 'Madhira',
      village: 'Madhira',
      pincode: '507203',
    },
    insurance: 'No insurance required',
    season: 'Rabi 2024',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    names: { te: 'టమాటో', hi: 'टमाटर', kn: 'ಟೊಮ್ಯಾಟೊ', ta: 'தக்காளி', ml: 'തക്കാളി', mr: 'टोमॅटो', gu: 'ટમેટા', bn: 'টমেটো', or: 'ଟମାଟୋ', pa: 'ਟਮਾਟਰ' },
    image: '/images/crops/tomato.jpg',
    targetAcres: 60000,
    seedsTaken: 9000,
    cultivated: 42000,
    approved: 30000,
    status: 'Under Review',
    applicationDate: '2024-08-28',
    surveyNumbers: ['77', '78/C', '79'],
    location: {
      state: 'Karnataka',
      district: 'Raichur',
      mandal: 'Manvi',
      village: 'Sirwar',
      pincode: '584129',
    },
    insurance: 'Pradhan Mantri Fasal Bima Yojana',
    season: 'Kharif 2024',
  },
];

const cropImagePool = [
  '/images/crops/paddy.jpg',
  '/images/crops/chickpea.jpg',
  '/images/crops/maize.jpg',
  '/images/crops/peanut.jpg',
  '/images/crops/cotton.jpg',
  '/images/crops/brinjal.jpg',
  '/images/crops/tomato.jpg',
];

const cropLocations = [
  { state: 'Telangana', district: 'Warangal', mandal: 'Geesukonda', village: 'Enumamula', pincode: '506006' },
  { state: 'Andhra Pradesh', district: 'Guntur', mandal: 'Tenali', village: 'Kollipara', pincode: '522301' },
  { state: 'Karnataka', district: 'Raichur', mandal: 'Manvi', village: 'Sirwar', pincode: '584129' },
  { state: 'Maharashtra', district: 'Nagpur', mandal: 'Nagpur Rural', village: 'Kamptee', pincode: '441001' },
  { state: 'Tamil Nadu', district: 'Coimbatore', mandal: 'Coimbatore South', village: 'Coimbatore', pincode: '641001' },
  { state: 'Gujarat', district: 'Ahmedabad', mandal: 'Ahmedabad City', village: 'Jamalpur', pincode: '380001' },
  { state: 'Rajasthan', district: 'Jaipur', mandal: 'Jaipur', village: 'Jaipur', pincode: '302001' },
  { state: 'Uttar Pradesh', district: 'Lucknow', mandal: 'Lucknow', village: 'Lucknow', pincode: '226001' },
  { state: 'Madhya Pradesh', district: 'Indore', mandal: 'Indore', village: 'Indore', pincode: '452001' },
  { state: 'Punjab', district: 'Ludhiana', mandal: 'Ludhiana', village: 'Ludhiana', pincode: '141001' },
];

const seasons = ['Kharif 2024', 'Rabi 2024', 'Kharif 2025', 'Rabi 2025'];
const statuses = ['Approved', 'Under Review', 'Pending', 'Approved', 'Approved'];
const insurances = [
  'Pradhan Mantri Fasal Bima Yojana',
  'Weather Based Crop Insurance Scheme',
  'No insurance required',
];

/** Extra crop catalog entries (images reuse the existing crop photo pool). */
const extraCropDefs = [
  { id: 'wheat', name: 'Wheat', names: { te: 'గోధుమ', hi: 'गेहूँ', kn: 'ಗೋಧಿ', ta: 'கோதுமை', ml: 'ഗോതമ്പ്', mr: 'गहू', gu: 'ઘઉં', bn: 'গম', or: 'ଗହମ', pa: 'ਕਣਕ' } },
  { id: 'chilli', name: 'Chilli', names: { te: 'మిర్చి', hi: 'मिर्च', kn: 'ಮೆಣಸಿನಕಾಯಿ', ta: 'மிளகாய்', ml: 'മുളക്', mr: 'मिरची', gu: 'મરચું', bn: 'লঙ্কা', or: 'ଲଙ୍କା', pa: 'ਮਿਰਚ' } },
  { id: 'turmeric', name: 'Turmeric', names: { te: 'పసుపు', hi: 'हल्दी', kn: 'ಅರಿಶಿನ', ta: 'மஞ்சள்', ml: 'മഞ്ഞൾ', mr: 'हळद', gu: 'હળદર', bn: 'হলুদ', or: 'ହଳଦୀ', pa: 'ਹਲਦੀ' } },
  { id: 'soybean', name: 'Soybean', names: { te: 'సోయాబీన్', hi: 'सोयाबीन', kn: 'ಸೋಯಾಬೀನ್', ta: 'சோயாபீன்', ml: 'സോയാബീൻ', mr: 'सोयाबीन', gu: 'સોયાબીન', bn: 'সয়াবিন', or: 'ସୋୟାବିନ', pa: 'ਸੋਇਆਬੀਨ' } },
  { id: 'onion', name: 'Onion', names: { te: 'ఉల్లి', hi: 'प्याज', kn: 'ಈರುಳ್ಳಿ', ta: 'வெங்காயம்', ml: 'സവാള', mr: 'कांदा', gu: 'ડુંગળી', bn: 'পেঁয়াজ', or: 'ପିଆଜ', pa: 'ਪਿਆਜ਼' } },
  { id: 'mustard', name: 'Mustard', names: { te: 'ఆవాలు', hi: 'सरसों', kn: 'ಸಾಸಿವೆ', ta: 'கடுகு', ml: 'കടുക്', mr: 'मोहरी', gu: 'રાઈ', bn: 'সরিষা', or: 'ସୋରିଷ', pa: 'ਸਰ੍ਹੋਂ' } },
  { id: 'sugarcane', name: 'Sugarcane', names: { te: 'చెరకు', hi: 'गन्ना', kn: 'ಕಬ್ಬು', ta: 'கரும்பு', ml: 'കരിമ്പ്', mr: 'ऊस', gu: 'શેરડી', bn: 'আখ', or: 'ଆଖୁ', pa: 'ਗੰਨਾ' } },
  { id: 'jowar', name: 'Jowar', names: { te: 'జొన్న', hi: 'ज्वार', kn: 'ಜೋಳ', ta: 'சோளம்', ml: 'ചോളം', mr: 'ज्वारी', gu: 'જુવાર', bn: 'জোয়ার', or: 'ଜୁଆର', pa: 'ਜਵਾਰ' } },
  { id: 'bajra', name: 'Bajra', names: { te: 'సజ్జలు', hi: 'बाजरा', kn: 'ಸಜ್ಜೆ', ta: 'கம்பு', ml: 'ബജ്റ', mr: 'बाजरी', gu: 'બાજરી', bn: 'বাজরা', or: 'ବାଜରା', pa: 'ਬਾਜਰਾ' } },
  { id: 'ragi', name: 'Ragi', names: { te: 'రాగి', hi: 'रागी', kn: 'ರಾಗಿ', ta: 'கேழ்வரகு', ml: 'രാഗി', mr: 'नाचणी', gu: 'નાગલી', bn: 'মারুয়া', or: 'ମାଣ୍ଡିଆ', pa: 'ਮੰਡੂਆ' } },
  { id: 'potato', name: 'Potato', names: { te: 'బంగాళదుంప', hi: 'आलू', kn: 'ಆಲೂಗಡ್ಡೆ', ta: 'உருளைக்கிழங்கு', ml: 'ഉരുളക്കിഴങ്ങ്', mr: 'बटाटा', gu: 'બટાકા', bn: 'আলু', or: 'ଆଳୁ', pa: 'ਆਲੂ' } },
  { id: 'garlic', name: 'Garlic', names: { te: 'వెల్లుల్లి', hi: 'लहसुन', kn: 'ಬೆಳ್ಳುಳ್ಳಿ', ta: 'பூண்டு', ml: 'വെളുത്തുള്ളി', mr: 'लसूण', gu: 'લસણ', bn: 'রসুন', or: 'ରସୁଣ', pa: 'ਲਸਣ' } },
  { id: 'ginger', name: 'Ginger', names: { te: 'అల్లం', hi: 'अदरक', kn: 'ಶುಂಠಿ', ta: 'இஞ்சி', ml: 'ഇഞ്ചി', mr: 'आले', gu: 'આદુ', bn: 'আদা', or: 'ଅଦା', pa: 'ਅਦਰਕ' } },
  { id: 'banana', name: 'Banana', names: { te: 'అరటి', hi: 'केला', kn: 'ಬಾಳೆ', ta: 'வாழை', ml: 'വാഴ', mr: 'केळी', gu: 'કેળા', bn: 'কলা', or: 'କଦଳୀ', pa: 'ਕੇਲਾ' } },
  { id: 'mango', name: 'Mango', names: { te: 'మామిడి', hi: 'आम', kn: 'ಮಾವು', ta: 'மாம்பழம்', ml: 'മാങ്ങ', mr: 'आंबा', gu: 'કેરી', bn: 'আম', or: 'ଆମ୍ବ', pa: 'ਅੰਬ' } },
  { id: 'coconut', name: 'Coconut', names: { te: 'కొబ్బరి', hi: 'नारियल', kn: 'ತೆಂಗಿನಕಾಯಿ', ta: 'தேங்காய்', ml: 'തേങ്ങ', mr: 'नारळ', gu: 'નારિયેળ', bn: 'নারকেল', or: 'ନଡ଼ିଆ', pa: 'ਨਾਰੀਅਲ' } },
  { id: 'sesame', name: 'Sesame', names: { te: 'నువ్వులు', hi: 'तिल', kn: 'ಎಳ್ಳು', ta: 'எள்', ml: 'എള്ള്', mr: 'तीळ', gu: 'તલ', bn: 'তিল', or: 'ରାଶି', pa: 'ਤਿਲ' } },
  { id: 'sunflower', name: 'Sunflower', names: { te: 'పొద్దుతిరుగుడు', hi: 'सूरजमुखी', kn: 'ಸೂರ್ಯಕಾಂತಿ', ta: 'சூரியகாந்தி', ml: 'സൂര്യകാന്തി', mr: 'सूर्यफूल', gu: 'સૂર્યમુખી', bn: 'সূর্যমুখী', or: 'ସୂର୍ଯ୍ୟମୁଖୀ', pa: 'ਸੂਰਜਮੁਖੀ' } },
  { id: 'greengram', name: 'Green Gram', names: { te: 'పెసలు', hi: 'मूंग', kn: 'ಹೆಸರುಕಾಳು', ta: 'பச்சைப்பயறு', ml: 'ചെറുപയർ', mr: 'मुग', gu: 'મગ', bn: 'মুগ', or: 'ମୁଗ', pa: 'ਮੂੰਗ' } },
  { id: 'blackgram', name: 'Black Gram', names: { te: 'మినుములు', hi: 'उड़द', kn: 'ಉದ್ದು', ta: 'உளுந்து', ml: 'ഉഴുന്ന്', mr: 'उडीद', gu: 'અડદ', bn: 'মাষকলাই', or: 'ବିରି', pa: 'ਮਾਂਹ' } },
  { id: 'redgram', name: 'Red Gram', names: { te: 'కంది', hi: 'अरहर', kn: 'ತೊಗರಿ', ta: 'துவரை', ml: 'തുവര', mr: 'तूर', gu: 'તુવેર', bn: 'অড়হর', or: 'ହରଡ', pa: 'ਅਰਹਰ' } },
  { id: 'castor', name: 'Castor', names: { te: 'ఆముదం', hi: 'अरंडी', kn: 'ಹರಳು', ta: 'ஆமணக்கு', ml: 'ആവണക്ക്', mr: 'एरंड', gu: 'એરંડા', bn: 'রেড়ি', or: 'ଜଡା', pa: 'ਅਰੰਡੀ' } },
  { id: 'coriander', name: 'Coriander', names: { te: 'ధనియాలు', hi: 'धनिया', kn: 'ಕೊತ್ತಂಬರಿ', ta: 'கொத்தமல்லி', ml: 'മല്ലി', mr: 'कोथिंबीर', gu: 'ધાણા', bn: 'ধনে', or: 'ଧନିଆ', pa: 'ਧਨੀਆ' } },
  { id: 'cumin', name: 'Cumin', names: { te: 'జీలకర్ర', hi: 'जीरा', kn: 'ಜೀರಿಗೆ', ta: 'சீரகம்', ml: 'ജീരകം', mr: 'जिरे', gu: 'જીરું', bn: 'জিরা', or: 'ଜିରା', pa: 'ਜੀਰਾ' } },
  { id: 'fenugreek', name: 'Fenugreek', names: { te: 'మెంతులు', hi: 'मेथी', kn: 'ಮೆಂತ್ಯ', ta: 'வெந்தயம்', ml: 'ഉലുവ', mr: 'मेथी', gu: 'મેથી', bn: 'মেথি', or: 'ମେଥି', pa: 'ਮੇਥੀ' } },
  { id: 'okra', name: 'Okra', names: { te: 'బెండకాయ', hi: 'भिंडी', kn: 'ಬೆಂಡೆಕಾಯಿ', ta: 'வெண்டைக்காய்', ml: 'വെണ്ടക്ക', mr: 'भेंडी', gu: 'ભીંડા', bn: 'ঢেঁড়স', or: 'ଭେଣ୍ଡି', pa: 'ਭਿੰਡੀ' } },
  { id: 'cabbage', name: 'Cabbage', names: { te: 'క్యాబేజీ', hi: 'पत्ता गोभी', kn: 'ಎಲೆಕೋಸು', ta: 'முட்டைக்கோஸ்', ml: 'കാബേജ്', mr: 'कोबी', gu: 'કોબી', bn: 'বাঁধাকপি', or: 'ବନ୍ଧାକୋବି', pa: 'ਬੰਦ ਗੋਭੀ' } },
  { id: 'cauliflower', name: 'Cauliflower', names: { te: 'కాలీఫ్లవర్', hi: 'फूलगोभी', kn: 'ಹೂಕೋಸು', ta: 'காலிஃபிளவர்', ml: 'കോളിഫ്ലവർ', mr: 'फुलकोबी', gu: 'ફ્લાવર', bn: 'ফুলকপি', or: 'ଫୁଲକୋବି', pa: 'ਫੁੱਲ ਗੋਭੀ' } },
  { id: 'carrot', name: 'Carrot', names: { te: 'క్యారెట్', hi: 'गाजर', kn: 'ಕ್ಯಾರೆಟ್', ta: 'கேரட்', ml: 'ക്യാരറ്റ്', mr: 'गाजर', gu: 'ગાજર', bn: 'গাজর', or: 'ଗାଜର', pa: 'ਗਾਜਰ' } },
  { id: 'cucumber', name: 'Cucumber', names: { te: 'దోసకాయ', hi: 'खीरा', kn: 'ಸೌತೆಕಾಯಿ', ta: 'வெள்ளரிக்காய்', ml: 'വെള്ളരി', mr: 'काकडी', gu: 'કાકડી', bn: 'শসা', or: 'କାକୁଡି', pa: 'ਖੀਰਾ' } },
  { id: 'watermelon', name: 'Watermelon', names: { te: 'పుచ్చకాయ', hi: 'तरबूज', kn: 'ಕಲ್ಲಂಗಡಿ', ta: 'தர்பூசணி', ml: 'തണ്ണിമത്തൻ', mr: 'टरबूज', gu: 'તરબૂચ', bn: 'তরমুজ', or: 'ତରଭୁଜ', pa: 'ਤਰਬੂਜ' } },
  { id: 'papaya', name: 'Papaya', names: { te: 'బొప్పాయి', hi: 'पपीता', kn: 'ಪಪ್ಪಾಯಿ', ta: 'பப்பாளி', ml: 'പപ്പായ', mr: 'पपई', gu: 'પપીટા', bn: 'পেঁপে', or: 'ଅମୃତଭଣ୍ଡା', pa: 'ਪਪੀਤਾ' } },
  { id: 'guava', name: 'Guava', names: { te: 'జామ', hi: 'अमरूद', kn: 'ಸೀಬೆ', ta: 'கொய்யா', ml: 'പേരക്ക', mr: 'पेरू', gu: 'જામફળ', bn: 'পেয়ারা', or: 'ପିଜୁଳି', pa: 'ਅਮਰੂਦ' } },
  { id: 'pomegranate', name: 'Pomegranate', names: { te: 'దానిమ్మ', hi: 'अनार', kn: 'ದಾಳಿಂಬೆ', ta: 'மாதுளை', ml: 'മാതളനാരങ്ങ', mr: 'डाळिंब', gu: 'દાડમ', bn: 'ডালিম', or: 'ଡାଳିମ୍ବ', pa: 'ਅਨਾਰ' } },
  { id: 'lemon', name: 'Lemon', names: { te: 'నిమ్మకాయ', hi: 'नींबू', kn: 'ನಿಂಬೆ', ta: 'எலுமிச்சை', ml: 'നാരങ്ങ', mr: 'लिंबू', gu: 'લીંબુ', bn: 'লেবু', or: 'ଲେମ୍ବୁ', pa: 'ਨਿੰਬੂ' } },
  { id: 'orange', name: 'Orange', names: { te: 'నారింజ', hi: 'संतरा', kn: 'ಕಿತ್ತಳೆ', ta: 'ஆரஞ்சு', ml: 'ഓറഞ്ച്', mr: 'संत्रे', gu: 'સંતરા', bn: 'কমলা', or: 'କମଳା', pa: 'ਸੰਤਰਾ' } },
  { id: 'grape', name: 'Grape', names: { te: 'ద్రాక్ష', hi: 'अंगूर', kn: 'ದ್ರಾಕ್ಷಿ', ta: 'திராட்சை', ml: 'മുന്തിരി', mr: 'द्राक्ष', gu: 'દ્રાક્ષ', bn: 'আঙ্গুর', or: 'ଅଙ୍ଗୁର', pa: 'ਅੰਗੂਰ' } },
  { id: 'tobacco', name: 'Tobacco', names: { te: 'పొగాకు', hi: 'तंबाकू', kn: 'ತಂಬಾಕು', ta: 'புகையிலை', ml: 'പുകയില', mr: 'तंबाखू', gu: 'તમાકુ', bn: 'তামাক', or: 'ତମାଖୁ', pa: 'ਤਮਾਕੂ' } },
  { id: 'coffee', name: 'Coffee', names: { te: 'కాఫీ', hi: 'कॉफी', kn: 'ಕಾಫಿ', ta: 'காபி', ml: 'കാപ്പി', mr: 'कॉफी', gu: 'કૉફી', bn: 'কফি', or: 'କଫି', pa: 'ਕਾਫੀ' } },
  { id: 'tea', name: 'Tea', names: { te: 'టీ', hi: 'चाय', kn: 'ಚಹಾ', ta: 'தேநீர்', ml: 'ചായ', mr: 'चहा', gu: 'ચા', bn: 'চা', or: 'ଚା', pa: 'ਚਾਹ' } },
];

extraCropDefs.forEach((def, index) => {
  const location = cropLocations[index % cropLocations.length];
  const targetAcres = 8000 + (index % 12) * 3500;
  const seedsTaken = Math.round(targetAcres * (0.45 + (index % 5) * 0.08));
  crops.push({
    id: def.id,
    name: def.name,
    names: def.names,
    image: cropImagePool[index % cropImagePool.length],
    targetAcres,
    seedsTaken,
    cultivated: Math.round(targetAcres * (0.7 + (index % 4) * 0.08)),
    approved: Math.round(targetAcres * (0.85 + (index % 3) * 0.05)),
    status: statuses[index % statuses.length],
    applicationDate: `2024-${String((index % 9) + 1).padStart(2, '0')}-${String((index % 27) + 1).padStart(2, '0')}`,
    surveyNumbers: [`${100 + index}`, `${100 + index}/A`],
    location: { ...location },
    insurance: insurances[index % insurances.length],
    season: seasons[index % seasons.length],
  });
});

export function getCrop(id) {
  return crops.find((crop) => crop.id === id);
}

export function regionalLangFromLocation(location) {
  const state = (location?.stateName || location?.state || '').trim().toLowerCase();
  if (!state) return null;
  return STATE_LANG[state] || null;
}

function resolveCrop(cropOrName) {
  if (!cropOrName) return null;
  if (typeof cropOrName === 'string') {
    return crops.find((crop) => crop.name === cropOrName || crop.id === cropOrName) || null;
  }
  return cropOrName;
}

/** English crop name with regional name for the selected location, e.g. Paddy(వరి) in Telangana. */
export function formatCropName(cropOrName, location) {
  const crop = resolveCrop(cropOrName);
  if (!crop) return typeof cropOrName === 'string' ? cropOrName : '';
  const lang = regionalLangFromLocation(location);
  const regional = lang ? crop.names?.[lang] : null;
  return regional ? `${crop.name}(${regional})` : crop.name;
}

/** Resolve a display name for a catalog crop or a custom Other entry. */
export function resolveCropLabel({ cropId, cropName, customName } = {}, location = null) {
  if (cropId && cropId !== OTHER_CROP_ID) return formatCropName(cropId, location) || cropName || '';
  return (customName || cropName || '').trim();
}

export function cropProgress(crop) {
  if (!crop?.targetAcres) return 0;
  return Math.round((crop.seedsTaken / crop.targetAcres) * 100);
}

/** Extra survey numbers kept available for cultivation applications. */
const extraSurveyNumbers = [
  '12/A', '15', '21/B', '33', '41/1', '45/C', '58', '61/A', '67/2', '72',
  '84/B', '91', '102/A', '110', '125/1', '132/C', '140', '156/A', '163', '171/2',
  '188', '195/B', '210', '220/A', '235', '250/1', '268', '275/C', '288', '290/A',
  '312', '325/B', '340', '355/1', '368', '380/A', '392', '405', '418/C', '430',
];

/** Unique survey numbers from crop records, prior applications, and the master list. */
export function getSurveyNumberOptions(extra = []) {
  const fromCrops = crops.flatMap((crop) => crop.surveyNumbers || []);
  const fromExtra = Array.isArray(extra) ? extra.flatMap((item) => (Array.isArray(item) ? item : [item])) : [];
  const unique = [...new Set([...fromCrops, ...extraSurveyNumbers, ...fromExtra].map((value) => String(value).trim()).filter(Boolean))];
  unique.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  return unique.map((value) => ({ id: value, label: value }));
}

export const cultivatedTotals = crops.reduce(
  (totals, crop) => ({
    cultivated: totals.cultivated + crop.cultivated,
    approved: totals.approved + crop.approved,
  }),
  { cultivated: 0, approved: 0 },
);
