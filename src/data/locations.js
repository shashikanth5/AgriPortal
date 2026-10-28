export const emptyLocation = {
  stateId: '',
  stateCode: '',
  stateName: '',
  stateType: '',
  districtId: '',
  districtCode: '',
  districtName: '',
  subDistrictId: '',
  subDistrictCode: '',
  subDistrictName: '',
  subDistrictType: '',
  villageId: '',
  villageCode: '',
  villageName: '',
  pincode: '',
};

/** Copy a saved location into a form, but always start pincode empty. */
export function formLocation(location) {
  return { ...emptyLocation, ...(location || {}), pincode: '' };
}

export function placeName(location, level) {
  if (!location) return '';
  if (level === 'state') return location.stateName || location.state || '';
  if (level === 'district') return location.districtName || location.district || '';
  if (level === 'subDistrict') return location.subDistrictName || location.mandal || '';
  if (level === 'village') return location.villageName || location.village || '';
  return '';
}

export function samePlace(record, selected, level) {
  const wanted = placeName(selected, level).trim().toLowerCase();
  if (!wanted) return true;
  return placeName(record, level).trim().toLowerCase() === wanted;
}

export function formatLocation(location) {
  if (!location) return '';
  const parts = [
    placeName(location, 'village'),
    placeName(location, 'subDistrict'),
    placeName(location, 'district'),
    placeName(location, 'state'),
  ].filter(Boolean);
  if (placeName(location, 'state') || placeName(location, 'district') || placeName(location, 'village')) {
    parts.push('India');
  }
  return parts.join(', ');
}

export function clearedChildren(current, partial) {
  const next = { ...emptyLocation, ...current, ...partial };
  if (Object.prototype.hasOwnProperty.call(partial, 'stateId')) {
    next.districtId = '';
    next.districtCode = '';
    next.districtName = '';
    next.subDistrictId = '';
    next.subDistrictCode = '';
    next.subDistrictName = '';
    next.subDistrictType = partial.subDistrictType || '';
    next.villageId = '';
    next.villageCode = '';
    next.villageName = '';
  } else if (Object.prototype.hasOwnProperty.call(partial, 'districtId')) {
    next.subDistrictId = '';
    next.subDistrictCode = '';
    next.subDistrictName = '';
    next.villageId = '';
    next.villageCode = '';
    next.villageName = '';
  } else if (Object.prototype.hasOwnProperty.call(partial, 'subDistrictId')) {
    next.villageId = '';
    next.villageCode = '';
    next.villageName = '';
  }
  return next;
}
