export const emptyLocation = {
  state: '',
  district: '',
  mandal: '',
  village: '',
  pincode: '',
};

export const locationData = [
  {
    name: 'Telangana',
    districts: [
      {
        name: 'Hyderabad',
        mandals: [
          { name: 'Secunderabad', villages: ['Bowenpally', 'Trimulgherry', 'Marredpally'] },
          { name: 'Khairatabad', villages: ['Himayatnagar', 'Barkatpura', 'Basheerbagh'] },
        ],
      },
      {
        name: 'Warangal',
        mandals: [
          { name: 'Warangal', villages: ['Kazipet', 'Hanamkonda', 'Matwada'] },
          { name: 'Geesukonda', villages: ['Enumamula', 'Geesukonda', 'Kadipikonda'] },
        ],
      },
      {
        name: 'Nizamabad',
        mandals: [
          { name: 'Nizamabad', villages: ['Dichpally', 'Arsapally', 'Makloor'] },
          { name: 'Armoor', villages: ['Armoor', 'Balkonda', 'Mamidipally'] },
        ],
      },
      {
        name: 'Khammam',
        mandals: [
          { name: 'Khammam Urban', villages: ['Khammam', 'Danavaigudem', 'Ballepalli'] },
          { name: 'Madhira', villages: ['Madhira', 'Yellandu Road', 'Sathupalli'] },
        ],
      },
    ],
  },
  {
    name: 'Andhra Pradesh',
    districts: [
      {
        name: 'Guntur',
        mandals: [
          { name: 'Guntur', villages: ['Brodipet', 'Arundelpet', 'Pattabhipuram'] },
          { name: 'Tenali', villages: ['Tenali', 'Kollipara', 'Angalakuduru'] },
        ],
      },
      {
        name: 'Kurnool',
        mandals: [
          { name: 'Nandyal', villages: ['Nandyal', 'Allagadda', 'Banaganapalle'] },
          { name: 'Kurnool', villages: ['Kallur', 'B. Camp', 'Nerawada'] },
        ],
      },
    ],
  },
  {
    name: 'Karnataka',
    districts: [
      {
        name: 'Bengaluru Urban',
        mandals: [
          { name: 'Bengaluru North', villages: ['Yelahanka', 'Hebbal', 'Jakkur'] },
          { name: 'Bengaluru South', villages: ['Jayanagar', 'Banashankari', 'Kengeri'] },
        ],
      },
      {
        name: 'Raichur',
        mandals: [
          { name: 'Raichur', villages: ['Raichur', 'Yeramarus', 'Deosugur'] },
          { name: 'Manvi', villages: ['Manvi', 'Sirwar', 'Kavital'] },
        ],
      },
    ],
  },
  {
    name: 'Maharashtra',
    districts: [
      {
        name: 'Nagpur',
        mandals: [
          { name: 'Nagpur Rural', villages: ['Hingna', 'Kamptee', 'Parseoni'] },
          { name: 'Kalmeshwar', villages: ['Kalmeshwar', 'Gondkhairi', 'Mohpa'] },
        ],
      },
      {
        name: 'Solapur',
        mandals: [
          { name: 'Solapur North', villages: ['Solapur', 'Barshi', 'Kegaon'] },
          { name: 'Pandharpur', villages: ['Pandharpur', 'Sangola', 'Mangalwedha'] },
        ],
      },
    ],
  },
];

export function getDistricts(state) {
  return locationData.find((item) => item.name === state)?.districts ?? [];
}

export function getMandals(state, district) {
  return getDistricts(state).find((item) => item.name === district)?.mandals ?? [];
}

export function getVillages(state, district, mandal) {
  return getMandals(state, district).find((item) => item.name === mandal)?.villages ?? [];
}

export function formatLocation(location) {
  if (!location) return '';
  return [location.village, location.mandal, location.district, location.state, location.pincode]
    .filter(Boolean)
    .join(', ');
}
