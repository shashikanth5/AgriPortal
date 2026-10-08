import { emptyLocation } from '../data/locations';

const BASE = '/data/locations';
const LOAD_ERROR = 'Unable to load locations. Please try again.';

const cache = {
  meta: null,
  states: null,
  catalog: null,
  districts: new Map(),
  subDistricts: new Map(),
  villages: new Map(),
  pincodes: new Map(),
};

let usingDevelopmentData = false;

const developmentStates = [
  { id: '36', lgdCode: '36', name: 'Telangana', type: 'STATE', subDistrictType: 'Mandal' },
  { id: '29', lgdCode: '29', name: 'Karnataka', type: 'STATE', subDistrictType: 'Taluk' },
];

const developmentDistricts = {
  36: [{ id: 'dev-hyd', lgdCode: '', stateId: '36', name: 'Hyderabad' }],
  29: [{ id: 'dev-blr', lgdCode: '', stateId: '29', name: 'Bengaluru Urban' }],
};

const developmentSubDistricts = {
  'dev-hyd': [{ id: 'dev-amberpet', lgdCode: '', districtId: 'dev-hyd', stateId: '36', name: 'Amberpet', type: 'Mandal' }],
  'dev-blr': [{ id: 'dev-anekal', lgdCode: '', districtId: 'dev-blr', stateId: '29', name: 'Anekal', type: 'Taluk' }],
};

const developmentVillages = {
  'dev-amberpet': [{ id: 'dev-gachibowli', lgdCode: '', name: 'Gachibowli' }],
  'dev-anekal': [{ id: 'dev-anekal-v', lgdCode: '', name: 'Anekal' }],
};

function fail(message = LOAD_ERROR) {
  const error = new Error(message);
  error.code = 'LOCATION_LOAD';
  return error;
}

async function loadJson(url, { optional = false } = {}) {
  const response = await fetch(url);
  if (response.status === 404 && optional) return null;
  if (!response.ok) throw fail();
  return response.json();
}

export function isDevelopmentLocationData() {
  return usingDevelopmentData;
}

export async function getLocationMeta() {
  if (cache.meta) return cache.meta;
  try {
    cache.meta = await loadJson(`${BASE}/meta.json`);
    usingDevelopmentData = Boolean(cache.meta.developmentDataOnly);
    return cache.meta;
  } catch {
    if (!cache.states) usingDevelopmentData = true;
    cache.meta = {
      source: 'DEVELOPMENT DATA ONLY',
      sourceUrl: 'https://lgdirectory.gov.in/',
      lastUpdated: '',
      version: 'DEVELOPMENT',
      locationDataVersion: 'DEVELOPMENT',
      developmentDataOnly: true,
    };
    return cache.meta;
  }
}

export async function getStates() {
  if (cache.states) return cache.states;
  try {
    cache.states = await loadJson(`${BASE}/states.json`);
    usingDevelopmentData = false;
    return cache.states;
  } catch (error) {
    await getLocationMeta();
    if (!usingDevelopmentData) throw error;
    cache.states = developmentStates;
    return cache.states;
  }
}

export async function getDistricts(stateId) {
  if (!stateId) return [];
  if (cache.districts.has(stateId)) return cache.districts.get(stateId);
  if (usingDevelopmentData) {
    const rows = developmentDistricts[stateId] || [];
    cache.districts.set(stateId, rows);
    return rows;
  }
  const rows = await loadJson(`${BASE}/districts/${encodeURIComponent(stateId)}.json`);
  cache.districts.set(stateId, rows);
  return rows;
}

export async function getSubDistricts(districtId) {
  if (!districtId) return [];
  if (cache.subDistricts.has(districtId)) return cache.subDistricts.get(districtId);
  if (usingDevelopmentData) {
    const rows = developmentSubDistricts[districtId] || [];
    cache.subDistricts.set(districtId, rows);
    return rows;
  }
  const rows = await loadJson(`${BASE}/subdistricts/${encodeURIComponent(districtId)}.json`);
  cache.subDistricts.set(districtId, rows);
  return rows;
}

export async function getVillages(subDistrictId, parents = {}) {
  if (!subDistrictId) return [];
  if (!cache.villages.has(subDistrictId)) {
    const rows = usingDevelopmentData
      ? developmentVillages[subDistrictId] || []
      : await loadJson(`${BASE}/villages/${encodeURIComponent(subDistrictId)}.json`);
    cache.villages.set(subDistrictId, rows);
  }
  return cache.villages.get(subDistrictId).map((village) => ({
    ...village,
    stateId: parents.stateId || '',
    districtId: parents.districtId || '',
    subDistrictId,
  }));
}

export async function searchVillages(query, subDistrictId, parents = {}) {
  const villages = await getVillages(subDistrictId, parents);
  const needle = String(query || '').trim().toLowerCase();
  const matched = needle
    ? villages.filter((village) => village.name.toLowerCase().includes(needle))
    : villages;
  return matched.slice(0, 40);
}

export async function searchLocations(query) {
  const needle = String(query || '').trim().toLowerCase();
  if (needle.length < 2) return [];
  if (!cache.catalog) {
    if (usingDevelopmentData) {
      cache.catalog = developmentStates.map((state) => ({ level: 'state', id: state.id, name: state.name, stateId: state.id }));
    } else {
      cache.catalog = await loadJson(`${BASE}/catalog.json`);
    }
  }
  return cache.catalog.filter((item) => item.name.toLowerCase().includes(needle)).slice(0, 40);
}

export async function getLocationByPincode(pincode) {
  const pin = String(pincode || '').trim();
  if (!/^\d{6}$/.test(pin)) return [];
  if (usingDevelopmentData) return [];
  const prefix = pin.slice(0, 3);
  if (!cache.pincodes.has(prefix)) {
    const data = await loadJson(`${BASE}/pincodes/${prefix}.json`, { optional: true });
    cache.pincodes.set(prefix, data || {});
  }
  return cache.pincodes.get(prefix)[pin] || [];
}

export function locationFromPincodeMatch(match) {
  return {
    ...emptyLocation,
    stateId: match.stateId,
    stateCode: match.stateCode,
    stateName: match.stateName,
    stateType: match.stateType,
    districtId: match.districtId,
    districtCode: match.districtCode,
    districtName: match.districtName,
    subDistrictId: match.subDistrictId,
    subDistrictCode: match.subDistrictCode,
    subDistrictName: match.subDistrictName,
    subDistrictType: match.subDistrictType,
    villageId: match.villageId,
    villageCode: match.villageCode,
    villageName: match.villageName,
    pincode: match.pincode,
  };
}

export async function getVillage(villageId, subDistrictId) {
  const villages = await getVillages(subDistrictId);
  return villages.find((village) => village.id === villageId) || null;
}
