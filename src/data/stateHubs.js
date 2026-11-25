/** One agri hub per state / UT so mandi and warehouse filters always have results. */
export const stateHubs = [
  { state: 'Andaman And Nicobar Islands', district: 'South Andaman', mandal: 'Port Blair', village: 'Port Blair' },
  { state: 'Andhra Pradesh', district: 'Guntur', mandal: 'Guntur', village: 'Brodipet' },
  { state: 'Arunachal Pradesh', district: 'Papum Pare', mandal: 'Itanagar', village: 'Itanagar' },
  { state: 'Assam', district: 'Kamrup Metropolitan', mandal: 'Guwahati', village: 'Dispur' },
  { state: 'Bihar', district: 'Patna', mandal: 'Patna Sadar', village: 'Patna' },
  { state: 'Chandigarh', district: 'Chandigarh', mandal: 'Chandigarh', village: 'Sector 17' },
  { state: 'Chhattisgarh', district: 'Raipur', mandal: 'Raipur', village: 'Raipur' },
  { state: 'Delhi', district: 'New Delhi', mandal: 'New Delhi', village: 'Azadpur' },
  { state: 'Goa', district: 'North Goa', mandal: 'Panaji', village: 'Panaji' },
  { state: 'Gujarat', district: 'Ahmedabad', mandal: 'Ahmedabad City', village: 'Jamalpur' },
  { state: 'Haryana', district: 'Karnal', mandal: 'Karnal', village: 'Karnal' },
  { state: 'Himachal Pradesh', district: 'Shimla', mandal: 'Shimla', village: 'Shimla' },
  { state: 'Jammu And Kashmir', district: 'Jammu', mandal: 'Jammu', village: 'Jammu' },
  { state: 'Jharkhand', district: 'Ranchi', mandal: 'Ranchi', village: 'Ranchi' },
  { state: 'Karnataka', district: 'Raichur', mandal: 'Raichur', village: 'Yeramarus' },
  { state: 'Kerala', district: 'Ernakulam', mandal: 'Kochi', village: 'Ernakulam' },
  { state: 'Ladakh', district: 'Leh', mandal: 'Leh', village: 'Leh' },
  { state: 'Lakshadweep', district: 'Lakshadweep', mandal: 'Kavaratti', village: 'Kavaratti' },
  { state: 'Madhya Pradesh', district: 'Indore', mandal: 'Indore', village: 'Indore' },
  { state: 'Maharashtra', district: 'Nagpur', mandal: 'Nagpur Rural', village: 'Kamptee' },
  { state: 'Manipur', district: 'Imphal West', mandal: 'Imphal', village: 'Imphal' },
  { state: 'Meghalaya', district: 'East Khasi Hills', mandal: 'Shillong', village: 'Shillong' },
  { state: 'Mizoram', district: 'Aizawl', mandal: 'Aizawl', village: 'Aizawl' },
  { state: 'Nagaland', district: 'Kohima', mandal: 'Kohima', village: 'Kohima' },
  { state: 'Odisha', district: 'Cuttack', mandal: 'Cuttack', village: 'Cuttack' },
  { state: 'Puducherry', district: 'Puducherry', mandal: 'Puducherry', village: 'Puducherry' },
  { state: 'Punjab', district: 'Ludhiana', mandal: 'Ludhiana', village: 'Ludhiana' },
  { state: 'Rajasthan', district: 'Jaipur', mandal: 'Jaipur', village: 'Jaipur' },
  { state: 'Sikkim', district: 'Gangtok', mandal: 'Gangtok', village: 'Gangtok' },
  { state: 'Tamil Nadu', district: 'Coimbatore', mandal: 'Coimbatore South', village: 'Coimbatore' },
  { state: 'Telangana', district: 'Warangal', mandal: 'Geesukonda', village: 'Enumamula' },
  { state: 'The Dadra And Nagar Haveli And Daman And Diu', district: 'Dadra And Nagar Haveli', mandal: 'Silvassa', village: 'Silvassa' },
  { state: 'Tripura', district: 'West Tripura', mandal: 'Agartala', village: 'Agartala' },
  { state: 'Uttar Pradesh', district: 'Lucknow', mandal: 'Lucknow', village: 'Lucknow' },
  { state: 'Uttarakhand', district: 'Dehradun', mandal: 'Dehradun', village: 'Dehradun' },
  { state: 'West Bengal', district: 'Bardhaman', mandal: 'Bardhaman Sadar', village: 'Bardhaman' },
];

/** Extra agri hubs used to expand mandi and warehouse listings. */
export const extraHubs = [
  { state: 'Telangana', district: 'Hyderabad', mandal: 'Secunderabad', village: 'Bowenpally' },
  { state: 'Telangana', district: 'Karimnagar', mandal: 'Karimnagar', village: 'Choppadandi' },
  { state: 'Telangana', district: 'Adilabad', mandal: 'Adilabad', village: 'Dasnapur' },
  { state: 'Telangana', district: 'Mahbubnagar', mandal: 'Mahbubnagar', village: 'Jadcherla' },
  { state: 'Telangana', district: 'Nalgonda', mandal: 'Nalgonda', village: 'Miryalaguda' },
  { state: 'Telangana', district: 'Siddipet', mandal: 'Siddipet', village: 'Gajwel' },
  { state: 'Andhra Pradesh', district: 'Krishna', mandal: 'Vijayawada', village: 'Gannavaram' },
  { state: 'Andhra Pradesh', district: 'East Godavari', mandal: 'Kakinada', village: 'Samalkota' },
  { state: 'Andhra Pradesh', district: 'West Godavari', mandal: 'Eluru', village: 'Bhimavaram' },
  { state: 'Andhra Pradesh', district: 'Visakhapatnam', mandal: 'Anakapalle', village: 'Anakapalle' },
  { state: 'Andhra Pradesh', district: 'Nellore', mandal: 'Nellore', village: 'Kavali' },
  { state: 'Andhra Pradesh', district: 'Anantapur', mandal: 'Anantapur', village: 'Hindupur' },
  { state: 'Karnataka', district: 'Bengaluru Rural', mandal: 'Doddaballapur', village: 'Doddaballapur' },
  { state: 'Karnataka', district: 'Belagavi', mandal: 'Belagavi', village: 'Bailhongal' },
  { state: 'Karnataka', district: 'Dharwad', mandal: 'Hubballi', village: 'Navalgund' },
  { state: 'Karnataka', district: 'Mysuru', mandal: 'Mysuru', village: 'Nanjangud' },
  { state: 'Karnataka', district: 'Ballari', mandal: 'Ballari', village: 'Siruguppa' },
  { state: 'Maharashtra', district: 'Pune', mandal: 'Haveli', village: 'Hadapsar' },
  { state: 'Maharashtra', district: 'Nashik', mandal: 'Nashik', village: 'Sinnar' },
  { state: 'Maharashtra', district: 'Aurangabad', mandal: 'Aurangabad', village: 'Paithan' },
  { state: 'Maharashtra', district: 'Kolhapur', mandal: 'Karvir', village: 'Ichalkaranji' },
  { state: 'Maharashtra', district: 'Amravati', mandal: 'Amravati', village: 'Achalpur' },
  { state: 'Tamil Nadu', district: 'Madurai', mandal: 'Madurai North', village: 'Melur' },
  { state: 'Tamil Nadu', district: 'Salem', mandal: 'Salem', village: 'Attur' },
  { state: 'Tamil Nadu', district: 'Thanjavur', mandal: 'Thanjavur', village: 'Kumbakonam' },
  { state: 'Tamil Nadu', district: 'Erode', mandal: 'Erode', village: 'Perundurai' },
  { state: 'Gujarat', district: 'Rajkot', mandal: 'Rajkot', village: 'Gondal' },
  { state: 'Gujarat', district: 'Surat', mandal: 'Surat City', village: 'Olpad' },
  { state: 'Gujarat', district: 'Vadodara', mandal: 'Vadodara', village: 'Dabhoi' },
  { state: 'Rajasthan', district: 'Kota', mandal: 'Kota', village: 'Sangod' },
  { state: 'Rajasthan', district: 'Jodhpur', mandal: 'Jodhpur', village: 'Bilara' },
  { state: 'Rajasthan', district: 'Udaipur', mandal: 'Girwa', village: 'Mavli' },
  { state: 'Uttar Pradesh', district: 'Kanpur Nagar', mandal: 'Kanpur', village: 'Bilhaur' },
  { state: 'Uttar Pradesh', district: 'Varanasi', mandal: 'Varanasi', village: 'Chiraigaon' },
  { state: 'Uttar Pradesh', district: 'Agra', mandal: 'Agra', village: 'Fatehabad' },
  { state: 'Madhya Pradesh', district: 'Bhopal', mandal: 'Huzur', village: 'Berasia' },
  { state: 'Madhya Pradesh', district: 'Jabalpur', mandal: 'Jabalpur', village: 'Patan' },
  { state: 'Punjab', district: 'Amritsar', mandal: 'Amritsar', village: 'Ajnala' },
  { state: 'Haryana', district: 'Hisar', mandal: 'Hisar', village: 'Hansi' },
  { state: 'West Bengal', district: 'Murshidabad', mandal: 'Berhampore', village: 'Beldanga' },
];

function slug(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const cropSets = [
  [
    { name: 'Paddy', price: 2300 },
    { name: 'Cotton', price: 7200 },
  ],
  [
    { name: 'Maize', price: 2150 },
    { name: 'Chickpea', price: 6100 },
  ],
  [
    { name: 'Peanut', price: 5800 },
    { name: 'Tomato', price: 1400 },
  ],
  [
    { name: 'Cotton', price: 7050 },
    { name: 'Brinjal', price: 1800 },
  ],
  [
    { name: 'Chilli', price: 12500 },
    { name: 'Turmeric', price: 8200 },
  ],
  [
    { name: 'Soybean', price: 4500 },
    { name: 'Onion', price: 2100 },
  ],
  [
    { name: 'Wheat', price: 2450 },
    { name: 'Mustard', price: 5600 },
  ],
  [
    { name: 'Sugarcane', price: 3200 },
    { name: 'Jowar', price: 2800 },
  ],
];

const storageKinds = [
  { type: 'Warehouse', temperature: 'Ambient', suitableCrops: 'Paddy, Maize, Cotton' },
  { type: 'Godown', temperature: 'Ambient', suitableCrops: 'Paddy, Chickpea, Peanut' },
  { type: 'Cold Storage', temperature: '2°C to 8°C', suitableCrops: 'Vegetables, Fruits, Tomato' },
  { type: 'Warehouse', temperature: 'Ambient', suitableCrops: 'Wheat, Soybean, Mustard' },
  { type: 'Godown', temperature: 'Ambient', suitableCrops: 'Chilli, Turmeric, Onion' },
  { type: 'Cold Storage', temperature: '0°C to 4°C', suitableCrops: 'Fruits, Onion, Potato' },
];

const statuses = ['Open', 'Open', 'Auction', 'Open', 'Closed'];
const availability = ['Available', 'Available', 'Limited', 'Available', 'Full'];

export const mandiImages = [
  '/images/mandis/mandi-01.jpg',
  '/images/mandis/mandi-02.jpg',
  '/images/mandis/mandi-03.jpg',
  '/images/mandis/mandi-04.jpg',
  '/images/mandis/mandi-05.jpg',
  '/images/mandis/mandi-06.jpg',
];

export const storageImagesByType = {
  Warehouse: ['/images/storage/storage-01.jpg', '/images/storage/storage-04.jpg'],
  Godown: ['/images/storage/storage-02.jpg', '/images/storage/storage-05.jpg'],
  'Cold Storage': ['/images/storage/storage-03.jpg', '/images/storage/storage-06.jpg'],
};

export function mandiImageFor(index) {
  return mandiImages[index % mandiImages.length];
}

export function storageImageFor(type, index = 0) {
  const pool = storageImagesByType[type] || storageImagesByType.Warehouse;
  return pool[index % pool.length];
}

function buildWarehouseFromHub(hub, index, idPrefix) {
  const kind = storageKinds[index % storageKinds.length];
  const capacity = 4000 + (index % 10) * 800;
  const freeRatio = [0.35, 0.2, 0.45, 0.1, 0][index % 5];
  const available = Math.round(capacity * freeRatio);
  const squareFeet = [2000, 5000, 8000, 10000, 15000, 20000, 25000, 35000, 50000, 75000][index % 10];
  return {
    id: `${idPrefix}-${slug(hub.district)}-${index}`,
    name: `${hub.district} ${kind.type}`,
    type: kind.type,
    image: storageImageFor(kind.type, index),
    location: {
      ...hub,
      pincode: String(500000 + ((index * 137) % 49999)).padStart(6, '0'),
    },
    capacity: `${capacity.toLocaleString('en-IN')} MT`,
    available: `${available.toLocaleString('en-IN')} MT`,
    squareFeet,
    temperature: kind.temperature,
    contact: `+91 9${String(800000000 + index * 1111).slice(0, 9)}`,
    distanceKm: 6 + (index % 14) * 5,
    availability: availability[index % availability.length],
    suitableCrops: kind.suitableCrops,
  };
}

function buildMandiFromHub(hub, index, idPrefix) {
  return {
    id: `${idPrefix}-${slug(hub.district)}-${index}`,
    name: `${hub.district} Agricultural Market`,
    image: mandiImageFor(index),
    location: { ...hub },
    distanceKm: 8 + (index % 12) * 7,
    status: statuses[index % statuses.length],
    openingTime: ['6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM'][index % 5],
    contact: `1800-${String(2000000 + index).slice(0, 7)}`,
    crops: cropSets[index % cropSets.length],
  };
}

/** At least one mandi for every state / UT. */
export function buildStateMandis() {
  return stateHubs.map((hub, index) => buildMandiFromHub(hub, index, 'state-mandi'));
}

/** Extra featured mandis across major agri districts. */
export function buildExtraMandis(count = 40) {
  return extraHubs.slice(0, count).map((hub, index) => buildMandiFromHub(hub, index + stateHubs.length, 'extra-mandi'));
}

/** At least one warehouse / godown / cold storage for every state / UT. */
export function buildStateWarehouses() {
  return stateHubs.map((hub, index) => buildWarehouseFromHub(hub, index, 'state-storage'));
}

/** Extra warehouses / godowns / cold storages across major agri districts. */
export function buildExtraWarehouses(count = 40) {
  return extraHubs.slice(0, count).map((hub, index) => buildWarehouseFromHub(hub, index + stateHubs.length, 'extra-storage'));
}
