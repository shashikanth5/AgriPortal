import { samePlace } from './locations';

export const marketplaceListings = [
  {
    id: 'm-paddy-sell',
    type: 'sell',
    cropId: 'paddy',
    crop: 'Paddy',
    quantity: 250,
    unit: 'Quintals',
    price: 2300,
    verified: true,
    partyName: 'Enumamula Farmers Collective',
    contact: '9876502211',
    location: {
      state: 'Telangana',
      district: 'Warangal',
      mandal: 'Geesukonda',
      village: 'Enumamula',
      pincode: '506006',
    },
    date: '2024-11-02',
    warehouse: 'Enumamula Collective Godown',
  },
  {
    id: 'm-cotton-sell',
    type: 'sell',
    cropId: 'cotton',
    crop: 'Cotton',
    quantity: 80,
    unit: 'Quintals',
    price: 7200,
    verified: true,
    partyName: 'Kazipet Cotton Growers',
    contact: '9848011002',
    location: {
      state: 'Telangana',
      district: 'Warangal',
      mandal: 'Warangal',
      village: 'Kazipet',
      pincode: '506003',
    },
    date: '2024-11-08',
    warehouse: 'Kazipet Cotton Yard',
  },
  {
    id: 'm-maize-buy',
    type: 'buy',
    cropId: 'maize',
    crop: 'Maize',
    quantity: 400,
    unit: 'Quintals',
    price: 2100,
    verified: true,
    partyName: 'Deccan Grain Traders',
    contact: '9988771122',
    location: {
      state: 'Telangana',
      district: 'Hyderabad',
      mandal: 'Secunderabad',
      village: 'Bowenpally',
      pincode: '500003',
    },
    date: '2024-11-12',
  },
  {
    id: 'm-chickpea-sell',
    type: 'sell',
    cropId: 'chickpea',
    crop: 'Chickpea',
    quantity: 120,
    unit: 'Quintals',
    price: 6100,
    verified: true,
    partyName: 'Armoor Pulse Producers',
    contact: '9701234560',
    location: {
      state: 'Telangana',
      district: 'Nizamabad',
      mandal: 'Armoor',
      village: 'Balkonda',
      pincode: '503224',
    },
    date: '2024-10-29',
    warehouse: 'Balkonda Pulse Store',
  },
  {
    id: 'm-tomato-buy',
    type: 'buy',
    cropId: 'tomato',
    crop: 'Tomato',
    quantity: 60,
    unit: 'Quintals',
    price: 1600,
    verified: false,
    partyName: 'Raichur Fresh Mart',
    contact: '9900112233',
    location: {
      state: 'Karnataka',
      district: 'Raichur',
      mandal: 'Raichur',
      village: 'Yeramarus',
      pincode: '584101',
    },
    date: '2024-11-15',
  },
  {
    id: 'm-peanut-sell',
    type: 'sell',
    cropId: 'peanut',
    crop: 'Peanut',
    quantity: 90,
    unit: 'Quintals',
    price: 5750,
    verified: true,
    partyName: 'Tenali Oilseed Society',
    contact: '9866001122',
    location: {
      state: 'Andhra Pradesh',
      district: 'Guntur',
      mandal: 'Tenali',
      village: 'Kollipara',
      pincode: '522301',
    },
    date: '2024-11-05',
    warehouse: 'Tenali Cold Room 2',
  },
  {
    id: 'm-tomato-sell',
    type: 'sell',
    cropId: 'tomato',
    crop: 'Tomato',
    quantity: 75,
    unit: 'Quintals',
    price: 1850,
    verified: true,
    partyName: 'Warangal Fresh Growers',
    contact: '9876503344',
    location: {
      state: 'Telangana',
      district: 'Warangal',
      mandal: 'Geesukonda',
      village: 'Enumamula',
      pincode: '506006',
    },
    date: '2024-11-14',
    warehouse: 'Enumamula Pack House',
  },
  {
    id: 'm-maize-sell',
    type: 'sell',
    cropId: 'maize',
    crop: 'Maize',
    quantity: 320,
    unit: 'Quintals',
    price: 2050,
    verified: true,
    partyName: 'Nizamabad Grain Traders',
    contact: '9848099001',
    location: {
      state: 'Telangana',
      district: 'Nizamabad',
      mandal: 'Armoor',
      village: 'Balkonda',
      pincode: '503224',
    },
    date: '2024-11-16',
    warehouse: 'Armoor Godown A',
  },
  {
    id: 'm-brinjal-sell',
    type: 'sell',
    cropId: 'brinjal',
    crop: 'Brinjal',
    quantity: 45,
    unit: 'Quintals',
    price: 2100,
    verified: false,
    partyName: 'Madhira Veg Collective',
    contact: '9700456123',
    location: {
      state: 'Telangana',
      district: 'Khammam',
      mandal: 'Madhira',
      village: 'Madhira',
      pincode: '507203',
    },
    date: '2024-11-19',
    warehouse: 'Madhira Market Yard Store',
  },
  {
    id: 'm-paddy-sell-2',
    type: 'sell',
    cropId: 'paddy',
    crop: 'Paddy',
    quantity: 500,
    unit: 'Quintals',
    price: 2250,
    verified: true,
    partyName: 'Hanamkonda Rice Producers',
    contact: '9988776655',
    location: {
      state: 'Telangana',
      district: 'Warangal',
      mandal: 'Warangal',
      village: 'Kazipet',
      pincode: '506003',
    },
    date: '2024-11-21',
    warehouse: 'Kazipet Warehouse 4',
  },
  {
    id: 'm-chickpea-sell-2',
    type: 'sell',
    cropId: 'chickpea',
    crop: 'Chickpea',
    quantity: 150,
    unit: 'Quintals',
    price: 6050,
    verified: true,
    partyName: 'Guntur Pulse House',
    contact: '9866123450',
    location: {
      state: 'Andhra Pradesh',
      district: 'Guntur',
      mandal: 'Tenali',
      village: 'Kollipara',
      pincode: '522301',
    },
    date: '2024-11-22',
    warehouse: 'Kollipara Pulse Store',
  },
  {
    id: 'm-brinjal-buy',
    type: 'buy',
    cropId: 'brinjal',
    crop: 'Brinjal',
    quantity: 30,
    unit: 'Quintals',
    price: 1900,
    verified: true,
    partyName: 'Khammam Vegetable Desk',
    contact: '9440123987',
    location: {
      state: 'Telangana',
      district: 'Khammam',
      mandal: 'Madhira',
      village: 'Madhira',
      pincode: '507203',
    },
    date: '2024-11-18',
  },
  {
    id: 'm-paddy-buy',
    type: 'buy',
    cropId: 'paddy',
    crop: 'Paddy',
    quantity: 500,
    unit: 'Quintals',
    price: 2280,
    verified: true,
    partyName: 'Godavari Procurement House',
    contact: '9823012340',
    location: {
      state: 'Maharashtra',
      district: 'Nagpur',
      mandal: 'Nagpur Rural',
      village: 'Kamptee',
      pincode: '441002',
    },
    date: '2024-11-20',
  },
];

export function filterListings(items, filters) {
  const search = filters.search?.trim().toLowerCase();
  return items.filter((item) => {
    if (filters.mode === 'sell' && item.type !== 'sell') return false;
    if (filters.mode === 'buy' && item.type !== 'buy') return false;
    if (filters.crop && item.cropId !== filters.crop) return false;
    if (filters.location && !samePlace(item.location, filters.location, 'state')) return false;
    if (filters.location && !samePlace(item.location, filters.location, 'district')) return false;
    if (filters.location && !samePlace(item.location, filters.location, 'subDistrict')) return false;
    if (filters.location && !samePlace(item.location, filters.location, 'village')) return false;
    if (filters.location?.pincode) {
      const wantedPin = String(filters.location.pincode).trim();
      const itemPin = String(item.location?.pincode || '').trim();
      if (wantedPin && itemPin && itemPin !== wantedPin) return false;
    }
    if (filters.verified && !item.verified) return false;
    if (filters.quantity && Number(item.quantity) < Number(filters.quantity)) return false;
    if (filters.maxPrice && (!item.price || Number(item.price) > Number(filters.maxPrice))) return false;
    if (search) {
      const blob = [
        item.crop,
        item.partyName,
        item.location?.village,
        item.location?.district,
        item.location?.state,
        item.location?.villageName,
        item.location?.districtName,
        item.location?.stateName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!blob.includes(search)) return false;
    }
    return true;
  });
}

/** Merge user sell listings with sample sell offers. */
export function getSellListings(userSells = []) {
  const samples = marketplaceListings.filter((item) => item.type === 'sell');
  const own = (userSells || []).map((item) => ({
    ...item,
    type: 'sell',
    date: item.date || item.createdAt,
  }));
  return [...own, ...samples];
}

/** Match sellers by crop, location, and minimum available quantity. */
export function matchSellers(items, { cropId = '', location = null, quantity = '' } = {}) {
  return filterListings(items, {
    mode: 'sell',
    crop: cropId || '',
    location: location || null,
    quantity: quantity || '',
  });
}
