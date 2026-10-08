export const insuranceOptions = [
  'Pradhan Mantri Fasal Bima Yojana',
  'Weather Based Crop Insurance Scheme',
  'No insurance required',
];

export const quantityUnits = ['Quintals', 'Tonnes', 'Kg'];

export const crops = [
  {
    id: 'paddy',
    name: 'Paddy',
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

export function cropProgress(crop) {
  if (!crop?.targetAcres) return 0;
  return Math.round((crop.seedsTaken / crop.targetAcres) * 100);
}

export const cultivatedTotals = crops.reduce(
  (totals, crop) => ({
    cultivated: totals.cultivated + crop.cultivated,
    approved: totals.approved + crop.approved,
  }),
  { cultivated: 0, approved: 0 },
);
