import { buildExtraMandis, buildStateMandis, mandiImageFor } from './stateHubs';

/** Extra featured mandis (in addition to one per state). */
const featuredMandis = [
  {
    id: 'warangal-market',
    name: 'Warangal Agricultural Market',
    image: mandiImageFor(0),
    location: { state: 'Telangana', district: 'Warangal', mandal: 'Geesukonda', village: 'Enumamula' },
    distanceKm: 12,
    status: 'Open',
    openingTime: '6:00 AM',
    contact: '0870-2551234',
    crops: [
      { name: 'Paddy', price: 2300 },
      { name: 'Cotton', price: 7200 },
    ],
  },
  {
    id: 'nizamabad-grain',
    name: 'Nizamabad Grain Market',
    image: mandiImageFor(2),
    location: { state: 'Telangana', district: 'Nizamabad', mandal: 'Nizamabad', village: 'Dichpally' },
    distanceKm: 28,
    status: 'Open',
    openingTime: '7:00 AM',
    contact: '08462-224410',
    crops: [
      { name: 'Chickpea', price: 6100 },
      { name: 'Maize', price: 2150 },
    ],
  },
  {
    id: 'khammam-yard',
    name: 'Khammam Market Yard',
    image: mandiImageFor(3),
    location: { state: 'Telangana', district: 'Khammam', mandal: 'Khammam Urban', village: 'Khammam' },
    distanceKm: 46,
    status: 'Auction',
    openingTime: '8:00 AM',
    contact: '08742-226090',
    crops: [
      { name: 'Cotton', price: 7050 },
      { name: 'Brinjal', price: 1800 },
    ],
  },
  {
    id: 'guntur-mirchi',
    name: 'Guntur Mirchi Yard',
    image: mandiImageFor(4),
    location: { state: 'Andhra Pradesh', district: 'Guntur', mandal: 'Guntur', village: 'Brodipet' },
    distanceKm: 64,
    status: 'Open',
    openingTime: '6:30 AM',
    contact: '0863-2223344',
    crops: [
      { name: 'Peanut', price: 5800 },
      { name: 'Maize', price: 2090 },
    ],
  },
  {
    id: 'nandyal-yard',
    name: 'Nandyal Market Yard',
    image: mandiImageFor(1),
    location: { state: 'Andhra Pradesh', district: 'Kurnool', mandal: 'Nandyal', village: 'Nandyal' },
    distanceKm: 81,
    status: 'Closed',
    openingTime: '9:00 AM',
    contact: '08514-242210',
    crops: [
      { name: 'Paddy', price: 2260 },
      { name: 'Tomato', price: 1400 },
    ],
  },
  {
    id: 'raichur-apmc',
    name: 'Raichur APMC',
    image: mandiImageFor(5),
    location: { state: 'Karnataka', district: 'Raichur', mandal: 'Raichur', village: 'Yeramarus' },
    distanceKm: 120,
    status: 'Open',
    openingTime: '7:30 AM',
    contact: '08532-235678',
    crops: [
      { name: 'Paddy', price: 2380 },
      { name: 'Cotton', price: 7400 },
    ],
  },
  {
    id: 'nagpur-apmc',
    name: 'Nagpur APMC',
    image: mandiImageFor(2),
    location: { state: 'Maharashtra', district: 'Nagpur', mandal: 'Nagpur Rural', village: 'Kamptee' },
    distanceKm: 210,
    status: 'Open',
    openingTime: '8:00 AM',
    contact: '0712-2567890',
    crops: [
      { name: 'Maize', price: 2210 },
      { name: 'Chickpea', price: 6400 },
    ],
  },
  {
    id: 'solapur-market',
    name: 'Solapur Agricultural Market',
    image: mandiImageFor(1),
    location: { state: 'Maharashtra', district: 'Solapur', mandal: 'Solapur North', village: 'Kegaon' },
    distanceKm: 260,
    status: 'Auction',
    openingTime: '8:30 AM',
    contact: '0217-2723344',
    crops: [
      { name: 'Peanut', price: 5600 },
      { name: 'Tomato', price: 1550 },
    ],
  },
];

export const mandis = [...buildStateMandis(), ...buildExtraMandis(40), ...featuredMandis];
