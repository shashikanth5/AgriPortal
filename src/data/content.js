export const portalStats = [
  { id: 'farmers', label: 'Registered Farmers', value: 128450, icon: 'users', image: '/images/home/stat-farmers.jpg' },
  { id: 'acres', label: 'Cultivated Acres', value: 344600, icon: 'sprout', image: '/images/home/stat-acres.jpg' },
  { id: 'approved', label: 'Approved Applications', value: 96200, icon: 'shield', image: '/images/home/stat-approved.jpg' },
  { id: 'buyers', label: 'Verified Buyers', value: 4860, icon: 'cart', image: '/images/home/stat-buyers.jpg' },
  { id: 'sellers', label: 'Verified Sellers', value: 8240, icon: 'tag', image: '/images/home/stat-sellers.jpg' },
];

export const homeServices = [
  { id: 'cultivation', title: 'Crop Cultivation', text: 'Apply for a crop, submit survey numbers, and track the cultivation request.', to: '/farmer/crops', icon: 'sprout', image: '/images/services/service-cultivation.jpg' },
  { id: 'buying', title: 'Crop Buyer (For Traders Only)', text: 'Register what you need and connect with verified sellers.', to: '/buyer/buy-crop', icon: 'cart', image: '/images/services/service-buying.jpg' },
  { id: 'selling', title: 'Crop Seller (For Traders Only)', text: 'List harvested crops and reach verified buyers.', to: '/seller/sell-crop', icon: 'tag', image: '/images/services/service-selling.jpg' },
  { id: 'mandi', title: 'Mandi Information', text: 'Check market status, opening time, and today’s prices.', to: '/mandis', icon: 'store', image: '/images/services/service-mandi.jpg' },
  { id: 'storage', title: 'Godown & Cold Storage', text: 'Find warehouse, godown, and cold storage capacity near you.', to: '/storage', icon: 'warehouse', image: '/images/services/service-storage.jpg' },
  { id: 'approvals', title: 'Government Approvals', text: 'See cultivated area and approval status for each crop.', to: '/farmer/cultivated-crops', icon: 'shield', image: '/images/services/service-approvals.jpg' },
];

export const serviceCatalog = [
  { id: 'cultivation', title: 'Crop Cultivation', text: 'Farmers can choose a crop, enter survey numbers and acres, and submit a cultivation application.', image: '/images/services/service-cultivation.jpg' },
  { id: 'approvals', title: 'Government Approval', text: 'Applications move through Submitted, Under Review, Approved, and Rejected so farmers can follow the status.', image: '/images/services/service-approvals.jpg' },
  { id: 'buying', title: 'Crop Buyer (For Traders Only)', text: 'Buyers publish quantity, crop, and location so verified sellers can respond.', image: '/images/services/service-buying.jpg' },
  { id: 'selling', title: 'Crop Seller (For Traders Only)', text: 'Sellers register stock, unit, storage, and documents to reach the marketplace.', image: '/images/services/service-selling.jpg' },
  { id: 'mandi', title: 'Mandi Services', text: 'Market yards publish opening time, traded crops, and indicative prices.', image: '/images/services/service-mandi.jpg' },
  { id: 'storage', title: 'Storage Management', text: 'Register a godown, warehouse, or cold store, and browse capacity, availability, and contact details.', image: '/images/services/service-storage.jpg' },
  { id: 'assistance', title: 'Farmer Assistance', text: 'Helpline, help centre, and support requests are available in simple language.', image: '/images/home/trust-friendly.jpg' },
  { id: 'marketplace', title: 'Marketplace', text: 'Buy and sell listings can be filtered by crop, place, quantity, price, and verification.', image: '/images/steps/step-trade.jpg' },
  { id: 'documents', title: 'Document Verification', text: 'Registration documents can be attached for later review. This prototype stores the file name only.', image: '/images/steps/step-verify.jpg' },
];

export const howItWorks = [
  { step: '1', title: 'Register', text: 'Create an account with your mobile number and location.', image: '/images/steps/step-register.jpg' },
  { step: '2', title: 'Apply / List Crop', text: 'Submit a cultivation application or publish a buy or sell requirement.', image: '/images/steps/step-apply.jpg' },
  { step: '3', title: 'Verification', text: 'Confirm the prototype OTP and attach a registration document where it is asked.', image: '/images/steps/step-verify.jpg' },
  { step: '4', title: 'Approval / Matching', text: 'Follow government-style approval status or browse matching marketplace listings.', image: '/images/steps/step-match.jpg' },
  { step: '5', title: 'Sell / Buy', text: 'Contact a verified party and complete the trade outside this demonstration.', image: '/images/steps/step-trade.jpg' },
];

export const trustPoints = [
  { title: 'Secure & Verified', text: 'Verification badges and document upload keep buyer and seller records structured.', image: '/images/home/trust-secure.jpg' },
  { title: 'Farmer Friendly', text: 'Large type, clear labels, and big buttons are designed for mobile use in the field.', image: '/images/home/trust-friendly.jpg' },
  { title: 'Government Connected', text: 'Cultivation, insurance, mandi, and storage services sit in one services portal.', image: '/images/home/trust-connected.jpg' },
  { title: 'Fast Processing', text: 'Applications and listings are saved immediately in this prototype for review.', image: '/images/home/trust-fast.jpg' },
];

export const faqs = [
  { q: 'Is this an official government website?', a: 'No. AgriPortal is a government-style agriculture services portal prototype. It is not the Government of India website and it does not submit data to a government server.' },
  { q: 'How does OTP verification work?', a: 'OTP is simulated. Choose Send OTP, then enter 123456 and press Verify. No SMS is sent.' },
  { q: 'Which file types can I upload?', a: 'PDF, JPG, and PNG files up to 5 MB. The prototype keeps the file name and size on this device.' },
  { q: 'How do I try the dashboards?', a: 'On the login page choose Farmer, Seller, or Buyer. Use mobile 9876543210 and password demo123, or register a new account.' },
  { q: 'Can I change the language?', a: 'Yes. Open Language from the menu and choose English, తెలుగు, or हिन्दी. Missing phrases stay in English until a translation is added.' },
];
