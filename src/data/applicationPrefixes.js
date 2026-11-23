/**
 * Configurable application-number prefixes per module.
 * Confirm Mandi / Selling values with the client before production if they must change.
 */
export const APPLICATION_PREFIXES = {
  cultivation: 'AGR',
  warehouse: 'WHR',
  mandi: 'MND',
  selling: 'SLR',
};

export const APPLICATION_MODULES = [
  {
    key: 'cultivation',
    prefix: APPLICATION_PREFIXES.cultivation,
    title: 'Search Crop Cultivation Application Number',
    heading: 'Crop Cultivation Applications',
    searchPath: '/applications/crop-cultivation',
    editPath: '/farmer/apply-crop',
    collection: 'applications',
  },
  {
    key: 'mandi',
    prefix: APPLICATION_PREFIXES.mandi,
    title: 'Search Mandi Application Number',
    heading: 'Mandi Applications',
    searchPath: '/applications/mandi',
    editPath: '/mandis/register',
    collection: 'mandis',
  },
  {
    key: 'warehouse',
    prefix: APPLICATION_PREFIXES.warehouse,
    title: 'Search Warehouse and Cold Storage Application Number',
    heading: 'Warehouse & Cold Storage Applications',
    searchPath: '/applications/warehouse',
    editPath: '/storage/register',
    collection: 'warehouses',
  },
  {
    key: 'selling',
    prefix: APPLICATION_PREFIXES.selling,
    title: 'Search Crop Selling Application Number',
    heading: 'Crop Selling Applications',
    searchPath: '/applications/crop-selling',
    editPath: '/seller/sell-crop',
    collection: 'sellListings',
  },
];

export function moduleByPrefix(applicationNumber = '') {
  const prefix = String(applicationNumber).split('-')[0]?.toUpperCase();
  return APPLICATION_MODULES.find((item) => item.prefix === prefix) || null;
}

export function moduleByKey(key) {
  return APPLICATION_MODULES.find((item) => item.key === key) || null;
}
