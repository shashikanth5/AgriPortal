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
