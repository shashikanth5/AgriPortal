import { MOCK_OTP } from '../utils/validation';

/**
 * Mock OTP gateway. Replace sendOtp and confirmOtp with a real SMS provider
 * without changing the form components that call them.
 */
export async function sendOtp(mobile) {
  if (!/^[6-9]\d{9}$/.test(String(mobile || '').trim())) {
    return { ok: false, message: 'Enter a valid mobile number before sending OTP.' };
  }
  return {
    ok: true,
    message: 'Prototype only. No SMS is sent. Use OTP 123456.',
  };
}

export async function confirmOtp(mobile, code) {
  if (!/^[6-9]\d{9}$/.test(String(mobile || '').trim())) {
    return { ok: false, message: 'Enter a valid mobile number before verifying OTP.' };
  }
  if (String(code || '').trim() !== MOCK_OTP) {
    return { ok: false, message: 'Incorrect OTP. This prototype accepts 123456 only.' };
  }
  return { ok: true, message: 'Mobile number verified successfully' };
}
