export const MOCK_OTP = '123456';
export const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function required(value) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return 'This field is required';
  }
  return '';
}

export function validateMobile(value) {
  const missing = required(value);
  if (missing) return missing;
  if (!/^[6-9]\d{9}$/.test(String(value).trim())) {
    return 'Enter a valid 10-digit Indian mobile number';
  }
  return '';
}

export function validateEmail(value) {
  const missing = required(value);
  if (missing) return missing;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())) {
    return 'Enter a valid email address';
  }
  return '';
}

export function validateLocation(location, { requireVillage = true, requireSubDistrict = true, requirePincode = true } = {}) {
  const state = location?.stateId || location?.stateName || location?.state;
  const district = location?.districtId || location?.districtName || location?.district;
  const subDistrict = location?.subDistrictId || location?.subDistrictName || location?.mandal;
  const village = location?.villageId || location?.villageName || location?.village;
  const subDistrictError = requireSubDistrict ? required(subDistrict) : '';
  const pincodeError = requirePincode
    ? validatePincode(location?.pincode)
    : location?.pincode && !/^\d{6}$/.test(String(location.pincode))
      ? 'Enter a valid 6-digit pincode'
      : '';
  return {
    state: required(state),
    district: required(district),
    subDistrict: subDistrictError,
    mandal: subDistrictError,
    village: requireVillage ? required(village) : '',
    pincode: pincodeError,
  };
}

export function validatePincode(value) {
  const missing = required(value);
  if (missing) return missing;
  if (!/^\d{6}$/.test(String(value).trim())) {
    return 'Enter a valid 6-digit pincode';
  }
  return '';
}

export function validateOtp(value) {
  const missing = required(value);
  if (missing) return missing;
  if (!/^\d{6}$/.test(String(value).trim())) {
    return 'Enter the 6-digit OTP';
  }
  return '';
}

export function validatePassword(value) {
  const missing = required(value);
  if (missing) return missing;
  if (String(value).length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return 'Use at least one letter and one number';
  }
  return '';
}

export function validatePositive(value, label = 'Value') {
  const missing = required(value);
  if (missing) return missing;
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return `${label} must be a positive number`;
  return '';
}

export function validateFile(file, { requiredFile = true } = {}) {
  if (!file) return requiredFile ? 'This field is required' : '';
  const name = file.name?.toLowerCase() || '';
  const typeOk = ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type);
  const extOk = /\.(pdf|jpg|jpeg|png)$/.test(name);
  if (!typeOk && !extOk) return 'Upload a PDF, JPG, or PNG file';
  if (file.size > MAX_FILE_BYTES) return 'File must be 5 MB or smaller';
  return '';
}

export function verifyMockOtp(code) {
  return String(code).trim() === MOCK_OTP;
}

export function hasErrors(errors) {
  return Object.values(errors).some((value) => {
    if (!value) return false;
    if (typeof value === 'object') return hasErrors(value);
    return true;
  });
}

/** Short warning shown next to Submit when required fields are incomplete. */
export function submitWarningMessage(errors, message = 'Please fill all required fields before submitting.') {
  return hasErrors(errors) ? message : '';
}

export function fileMeta(file) {
  if (!file) return null;
  return { name: file.name, size: file.size, type: file.type || 'application/octet-stream' };
}
