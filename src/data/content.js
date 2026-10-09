export const portalStats = [
  { id: 'farmers', label: 'Registered Farmers', value: 128450 },
  { id: 'acres', label: 'Cultivated Acres', value: 344600 },
  { id: 'approved', label: 'Approved Applications', value: 96200 },
  { id: 'buyers', label: 'Verified Buyers', value: 4860 },
  { id: 'sellers', label: 'Verified Sellers', value: 8240 },
];

export const homeServices = [
  { id: 'cultivation', title: 'Crop Cultivation', text: 'Apply for a crop, submit survey numbers, and track the cultivation request.', to: '/farmer/crops', icon: 'sprout' },
  { id: 'buying', title: 'Crop Buying', text: 'Register what you need and connect with verified sellers.', to: '/buyer/buy-crop', icon: 'cart' },
  { id: 'selling', title: 'Crop Selling', text: 'List harvested crops and reach verified buyers.', to: '/seller/sell-crop', icon: 'tag' },
  { id: 'mandi', title: 'Mandi Information', text: 'Check market status, opening time, and today’s prices.', to: '/mandis', icon: 'store' },
  { id: 'storage', title: 'Godown & Cold Storage', text: 'Find warehouse, godown, and cold storage capacity near you.', to: '/storage', icon: 'warehouse' },
  { id: 'approvals', title: 'Government Approvals', text: 'See cultivated area and approval status for each crop.', to: '/farmer/cultivated-crops', icon: 'shield' },
];

export const serviceCatalog = [
  { id: 'cultivation', title: 'Crop Cultivation', text: 'Farmers can choose a crop, enter survey numbers and acres, and submit a cultivation application.' },
  { id: 'approvals', title: 'Government Approval', text: 'Applications move through Pending, Under Review, Approved, and Rejected so farmers can follow the status.' },
  { id: 'buying', title: 'Crop Buying', text: 'Buyers publish quantity, crop, and location so verified sellers can respond.' },
  { id: 'selling', title: 'Crop Selling', text: 'Sellers register stock, unit, storage, and documents to reach the marketplace.' },
  { id: 'mandi', title: 'Mandi Services', text: 'Market yards publish opening time, traded crops, and indicative prices.' },
  { id: 'storage', title: 'Storage Management', text: 'Register a godown, warehouse, or cold store, and browse capacity, availability, and contact details.' },
  { id: 'assistance', title: 'Farmer Assistance', text: 'Helpline, help centre, and support requests are available in simple language.' },
  { id: 'marketplace', title: 'Marketplace', text: 'Buy and sell listings can be filtered by crop, place, quantity, price, and verification.' },
  { id: 'documents', title: 'Document Verification', text: 'Registration documents can be attached for later review. This prototype stores the file name only.' },
];

export const howItWorks = [
  { step: '1', title: 'Register', text: 'Create an account as a farmer, seller, or buyer with your mobile number and location.' },
  { step: '2', title: 'Apply / List Crop', text: 'Submit a cultivation application or publish a buy or sell requirement.' },
  { step: '3', title: 'Verification', text: 'Confirm the prototype OTP and attach a registration document where it is asked.' },
  { step: '4', title: 'Approval / Matching', text: 'Follow government-style approval status or browse matching marketplace listings.' },
  { step: '5', title: 'Sell / Buy', text: 'Contact a verified party and complete the trade outside this demonstration.' },
];

export const trustPoints = [
  { title: 'Secure & Verified', text: 'Verification badges and document upload keep buyer and seller records structured.' },
  { title: 'Farmer Friendly', text: 'Large type, clear labels, and big buttons are designed for mobile use in the field.' },
  { title: 'Government Connected', text: 'Cultivation, insurance, mandi, and storage services sit in one services portal.' },
  { title: 'Fast Processing', text: 'Applications and listings are saved immediately in this prototype for review.' },
];

export const faqs = [
  { q: 'Is this an official government website?', a: 'No. AgriPortal is a government-style agriculture services portal prototype. It is not the Government of India website and it does not submit data to a government server.' },
  { q: 'How does OTP verification work?', a: 'OTP is simulated. Choose Send OTP, then enter 123456 and press Verify. No SMS is sent.' },
  { q: 'Which file types can I upload?', a: 'PDF, JPG, and PNG files up to 5 MB. The prototype keeps the file name and size on this device.' },
  { q: 'How do I try the dashboards?', a: 'On the login page choose Farmer, Seller, or Buyer. Use mobile 9876543210 and password demo123, or register a new account.' },
  { q: 'Can I change the language?', a: 'Yes. Open Language from the menu and choose English, తెలుగు, or हिन्दी. Missing phrases stay in English until a translation is added.' },
];
