/**
 * Import a Local Government Directory extract into split JSON the app can load lazily.
 *
 * Source: Government of India, Ministry of Panchayati Raj, Local Government Directory
 * https://lgdirectory.gov.in/
 *
 * Expected CSV extracts (already unpacked) in data/lgd-source/csv/:
 *   states*.csv, districts*.csv, subdistricts*.csv, villages*.csv, pincode_villages*.csv
 *
 * The published sub-district file does not include a local designation column
 * (Mandal, Taluk, Tehsil, and so on). subDistrictType is the conventional name
 * of that level in each state, stored so the UI does not call every state a Mandal.
 */
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csvDir = path.join(root, 'data', 'lgd-source', 'csv');
const outDir = path.join(root, 'public', 'data', 'locations');

const SOURCE = 'Government of India Local Government Directory';
const SOURCE_URL = 'https://lgdirectory.gov.in/';
const VERSION = 'LGD-2026-10-07';
const LAST_UPDATED = '2026-10-07';

const SUBDISTRICT_TYPE = {
  28: 'Mandal',
  36: 'Mandal',
  29: 'Taluk',
  33: 'Taluk',
  32: 'Taluk',
  34: 'Taluk',
  27: 'Taluka',
  24: 'Taluka',
  30: 'Taluka',
  38: 'Taluka',
  9: 'Tehsil',
  8: 'Tehsil',
  23: 'Tehsil',
  10: 'Tehsil',
  6: 'Tehsil',
  3: 'Tehsil',
  5: 'Tehsil',
  2: 'Tehsil',
  1: 'Tehsil',
  7: 'Tehsil',
  37: 'Tehsil',
  20: 'Tehsil',
  22: 'Tehsil',
  21: 'Tehsil',
  4: 'Tehsil',
  35: 'Tehsil',
  19: 'Community Development Block',
  17: 'Community Development Block',
  18: 'Circle',
  12: 'Circle',
  13: 'Circle',
  11: 'Sub-Division',
  14: 'Sub-Division',
  16: 'Sub-Division',
  31: 'Sub-Division',
  15: 'Rural Development Block',
};

function findCsv(prefix) {
  if (!fs.existsSync(csvDir)) {
    throw new Error(`Missing ${csvDir}. Unpack the LGD CSV extracts there first.`);
  }
  const file = fs.readdirSync(csvDir).find((name) => name.toLowerCase().startsWith(prefix) && name.toLowerCase().endsWith('.csv'));
  if (!file) throw new Error(`No ${prefix} CSV in ${csvDir}`);
  return path.join(csvDir, file);
}

function normalizeName(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function parseCsvLine(line) {
  const cells = [];
  let current = '';
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (quoted) {
      if (char === '"') {
        if (line[index + 1] === '"') {
          current += '"';
          index += 1;
        } else quoted = false;
      } else current += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      cells.push(current);
      current = '';
    } else current += char;
  }
  cells.push(current);
  return cells.map((cell) => cell.replace(/^\uFEFF/, '').trim());
}

async function readRows(filePath, onRow) {
  const stream = fs.createReadStream(filePath, { encoding: 'utf8' });
  const reader = readline.createInterface({ input: stream, crlfDelay: Infinity });
  let headers = null;
  let lineNumber = 0;
  for await (const line of reader) {
    lineNumber += 1;
    if (!line.trim()) continue;
    const cells = parseCsvLine(line);
    if (!headers) {
      headers = cells.map((cell) => cell.replace(/^\uFEFF/, ''));
      continue;
    }
    const row = {};
    headers.forEach((header, index) => {
      row[header] = cells[index] ?? '';
    });
    row.__line = lineNumber;
    await onRow(row);
  }
}

async function writeJson(filePath, data) {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
  await fs.promises.writeFile(filePath, JSON.stringify(data));
}

async function writeMap(entries, concurrency = 48) {
  let cursor = 0;
  async function worker() {
    while (cursor < entries.length) {
      const current = cursor;
      cursor += 1;
      const [filePath, data] = entries[current];
      await writeJson(filePath, data);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, entries.length || 1) }, () => worker()));
}

const report = {
  source: SOURCE,
  sourceUrl: SOURCE_URL,
  version: VERSION,
  lastUpdated: LAST_UPDATED,
  totalStates: 0,
  totalDistricts: 0,
  totalSubDistricts: 0,
  totalVillages: 0,
  invalidRecords: 0,
  duplicateRecords: 0,
  invalid: { states: 0, districts: 0, subDistricts: 0, villages: 0, pincodes: 0 },
  duplicates: { states: 0, districts: 0, subDistricts: 0, villages: 0 },
  pincodeRows: 0,
  villagesWithPincode: 0,
};

async function main() {
  const states = [];
  const stateByCode = new Map();
  const seenStates = new Set();

  await readRows(findCsv('states'), (row) => {
    const code = normalizeName(row['State Code']);
    const name = normalizeName(row['State Name (In English)']);
    const kind = normalizeName(row['State or UT']);
    if (!code || !name) {
      report.invalid.states += 1;
      return;
    }
    if (seenStates.has(code)) {
      report.duplicates.states += 1;
      return;
    }
    seenStates.add(code);
    const record = {
      id: code,
      lgdCode: code,
      name,
      type: kind === 'U' ? 'UNION_TERRITORY' : 'STATE',
      subDistrictType: SUBDISTRICT_TYPE[code] || 'Sub-District',
    };
    states.push(record);
    stateByCode.set(code, record);
  });
  states.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const districtsByState = new Map();
  const districtByCode = new Map();
  const seenDistricts = new Set();

  await readRows(findCsv('districts'), (row) => {
    const code = normalizeName(row['District Code']);
    const name = normalizeName(row['District Name(In English)'] || row['District Name (In English)']);
    const stateCode = normalizeName(row['State Code']);
    if (!code || !name || !stateByCode.has(stateCode)) {
      report.invalid.districts += 1;
      return;
    }
    if (seenDistricts.has(code)) {
      report.duplicates.districts += 1;
      return;
    }
    seenDistricts.add(code);
    const record = { id: code, lgdCode: code, stateId: stateCode, name };
    districtByCode.set(code, record);
    if (!districtsByState.has(stateCode)) districtsByState.set(stateCode, []);
    districtsByState.get(stateCode).push(record);
  });
  for (const list of districtsByState.values()) list.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const subDistrictsByDistrict = new Map();
  const subDistrictByCode = new Map();
  const seenSubDistricts = new Set();

  await readRows(findCsv('subdistricts'), (row) => {
    const code = normalizeName(row['Sub-district Code']);
    const name = normalizeName(row['Sub-district Name']);
    const districtCode = normalizeName(row['District Code']);
    const stateCode = normalizeName(row['State Code']);
    const district = districtByCode.get(districtCode);
    if (!code || !name || !district || district.stateId !== stateCode) {
      report.invalid.subDistricts += 1;
      return;
    }
    if (seenSubDistricts.has(code)) {
      report.duplicates.subDistricts += 1;
      return;
    }
    seenSubDistricts.add(code);
    const record = {
      id: code,
      lgdCode: code,
      districtId: districtCode,
      stateId: stateCode,
      name,
      type: stateByCode.get(stateCode)?.subDistrictType || 'Sub-District',
    };
    subDistrictByCode.set(code, record);
    if (!subDistrictsByDistrict.has(districtCode)) subDistrictsByDistrict.set(districtCode, []);
    subDistrictsByDistrict.get(districtCode).push(record);
  });
  for (const list of subDistrictsByDistrict.values()) list.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const villagesBySubDistrict = new Map();
  const seenVillages = new Set();
  let villageRows = 0;

  await readRows(findCsv('villages'), (row) => {
    villageRows += 1;
    if (villageRows % 100000 === 0) console.log(`Read ${villageRows} village rows...`);
    const code = normalizeName(row['Village Code']);
    const name = normalizeName(row['Village Name (In English)']);
    const subCode = normalizeName(row['Sub-District Code']);
    const districtCode = normalizeName(row['District Code']);
    const stateCode = normalizeName(row['State Code']);
    const subDistrict = subDistrictByCode.get(subCode);
    const district = districtByCode.get(districtCode);
    if (!code || !name || !subDistrict || !district || subDistrict.districtId !== districtCode || district.stateId !== stateCode) {
      report.invalid.villages += 1;
      return;
    }
    if (seenVillages.has(code)) {
      report.duplicates.villages += 1;
      return;
    }
    seenVillages.add(code);
    const record = {
      id: code,
      lgdCode: code,
      name,
      category: normalizeName(row['Village Category']),
    };
    if (!villagesBySubDistrict.has(subCode)) villagesBySubDistrict.set(subCode, []);
    villagesBySubDistrict.get(subCode).push(record);
  });
  for (const list of villagesBySubDistrict.values()) list.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const pincodeByPrefix = new Map();
  await readRows(findCsv('pincode_villages'), (row) => {
    const pin = normalizeName(row.Pincode);
    const villageCode = normalizeName(row['Village Code']);
    const stateCode = normalizeName(row['State Code']);
    const districtCode = normalizeName(row['District Code']);
    const subCode = normalizeName(row['SubDistrict Code'] || row['Sub-District Code']);
    if (!/^\d{6}$/.test(pin) || !seenVillages.has(villageCode)) {
      report.invalid.pincodes += 1;
      return;
    }
    report.pincodeRows += 1;
    const prefix = pin.slice(0, 3);
    if (!pincodeByPrefix.has(prefix)) pincodeByPrefix.set(prefix, {});
    const bucket = pincodeByPrefix.get(prefix);
    if (!bucket[pin]) bucket[pin] = [];
    const already = bucket[pin].some((item) => item.villageCode === villageCode);
    if (already) return;
    const state = stateByCode.get(stateCode);
    const district = districtByCode.get(districtCode);
    const subDistrict = subDistrictByCode.get(subCode);
    bucket[pin].push({
      stateId: stateCode,
      stateCode,
      stateName: state?.name || normalizeName(row['State Name']),
      stateType: state?.type || '',
      districtId: districtCode,
      districtCode,
      districtName: district?.name || normalizeName(row['District Name']),
      subDistrictId: subCode,
      subDistrictCode: subCode,
      subDistrictName: subDistrict?.name || normalizeName(row['SubDistrict Name']),
      subDistrictType: subDistrict?.type || 'Sub-District',
      villageId: villageCode,
      villageCode,
      villageName: normalizeName(row['Village Name']),
      pincode: pin,
    });
  });

  report.totalStates = states.length;
  report.totalDistricts = districtByCode.size;
  report.totalSubDistricts = subDistrictByCode.size;
  report.totalVillages = seenVillages.size;
  report.invalidRecords = Object.values(report.invalid).reduce((sum, count) => sum + count, 0);
  report.duplicateRecords = Object.values(report.duplicates).reduce((sum, count) => sum + count, 0);
  report.villagesWithPincode = report.pincodeRows;

  await fs.promises.rm(outDir, { recursive: true, force: true });
  await fs.promises.mkdir(outDir, { recursive: true });

  const catalog = [
    ...states.map((state) => ({ level: 'state', id: state.id, name: state.name, stateId: state.id, type: state.type })),
    ...[...districtByCode.values()].map((district) => ({
      level: 'district',
      id: district.id,
      name: district.name,
      stateId: district.stateId,
      districtId: district.id,
    })),
    ...[...subDistrictByCode.values()].map((subDistrict) => ({
      level: 'subDistrict',
      id: subDistrict.id,
      name: subDistrict.name,
      type: subDistrict.type,
      stateId: subDistrict.stateId,
      districtId: subDistrict.districtId,
      subDistrictId: subDistrict.id,
    })),
  ];

  await writeJson(path.join(outDir, 'states.json'), states.map(({ subDistrictType, ...state }) => ({ ...state, subDistrictType })));
  await writeJson(path.join(outDir, 'catalog.json'), catalog);

  const districtFiles = [...districtsByState.entries()].map(([stateCode, list]) => [
    path.join(outDir, 'districts', `${stateCode}.json`),
    list,
  ]);
  for (const state of states) {
    if (!districtsByState.has(state.id)) districtFiles.push([path.join(outDir, 'districts', `${state.id}.json`), []]);
  }
  await writeMap(districtFiles);

  const subFiles = [...subDistrictsByDistrict.entries()].map(([districtCode, list]) => [
    path.join(outDir, 'subdistricts', `${districtCode}.json`),
    list,
  ]);
  for (const district of districtByCode.values()) {
    if (!subDistrictsByDistrict.has(district.id)) subFiles.push([path.join(outDir, 'subdistricts', `${district.id}.json`), []]);
  }
  await writeMap(subFiles);

  const villageFiles = [...villagesBySubDistrict.entries()].map(([subCode, list]) => [
    path.join(outDir, 'villages', `${subCode}.json`),
    list,
  ]);
  for (const subDistrict of subDistrictByCode.values()) {
    if (!villagesBySubDistrict.has(subDistrict.id)) villageFiles.push([path.join(outDir, 'villages', `${subDistrict.id}.json`), []]);
  }
  console.log(`Writing ${villageFiles.length} village files...`);
  await writeMap(villageFiles);

  const pinFiles = [...pincodeByPrefix.entries()].map(([prefix, data]) => [
    path.join(outDir, 'pincodes', `${prefix}.json`),
    data,
  ]);
  console.log(`Writing ${pinFiles.length} pincode files...`);
  await writeMap(pinFiles);

  const meta = {
    source: SOURCE,
    sourceUrl: SOURCE_URL,
    distribution: 'LGD directory extract dated 2026-10-07',
    lastUpdated: LAST_UPDATED,
    version: VERSION,
    locationDataVersion: VERSION,
    developmentDataOnly: false,
    subDistrictTypeNote: 'LGD sub-district extracts do not publish Mandal/Taluk/Tehsil as a column. type is the conventional name of that level in the parent state.',
    counts: {
      states: report.totalStates,
      districts: report.totalDistricts,
      subDistricts: report.totalSubDistricts,
      villages: report.totalVillages,
    },
  };
  await writeJson(path.join(outDir, 'meta.json'), meta);
  await writeJson(path.join(outDir, 'validation-report.json'), report);

  console.log('');
  console.log('Total States:');
  console.log(report.totalStates);
  console.log('Total Districts:');
  console.log(report.totalDistricts);
  console.log('Total Sub-Districts:');
  console.log(report.totalSubDistricts);
  console.log('Total Villages:');
  console.log(report.totalVillages);
  console.log('Invalid records:');
  console.log(report.invalidRecords);
  console.log('Duplicate records:');
  console.log(report.duplicateRecords);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
