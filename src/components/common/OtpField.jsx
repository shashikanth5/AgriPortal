import { useEffect, useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import Input from './Input';
import Button from './Button';
import { useLanguage } from '../../context/LanguageContext';
import { confirmOtp, sendOtp } from '../../services/otpService';
import { validateOtp } from '../../utils/validation';

export default function OtpField({ mobile, contact, value, onChange, verified, onVerified, error }) {
  const { t } = useLanguage();
  const [localError, setLocalError] = useState('');
  const [sent, setSent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setTimeout(() => setSecondsLeft((current) => current - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  async function requestCode() {
    if (secondsLeft > 0) return;
    const result = await sendOtp(mobile);
    setSent(true);
    if (result.ok) setSecondsLeft(30);
    setLocalError(result.ok ? '' : result.message);
  }

  async function verify() {
    const message = validateOtp(value);
    if (message) {
      setLocalError(message);
      onVerified(false);
      return;
    }
    const result = await confirmOtp(mobile, value);
    if (!result.ok) {
      setLocalError(result.message);
      onVerified(false);
      return;
    }
    setLocalError('');
    onVerified(true);
  }

  return (
    <div className="otp-block">
      <div className="otp-row">
        {contact}
        <Button type="button" variant="outline" onClick={requestCode} disabled={secondsLeft > 0}>
          {secondsLeft > 0
            ? `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`
            : t(sent ? 'Resend OTP' : 'Send OTP')}
        </Button>
      </div>
      {sent && !verified && (
        <p className="field-hint">{t('Prototype only. No SMS is sent. Use OTP 123456.')}</p>
      )}
      <div className="otp-row">
        <Input
          label="OTP"
          icon={Lock}
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter OTP"
          value={value}
          onChange={(event) => {
            onChange(event.target.value.replace(/\D/g, '').slice(0, 6));
            onVerified(false);
            setLocalError('');
          }}
          error={localError || error}
        />
        <Button type="button" variant="blue" icon={<ShieldCheck size={18} />} onClick={verify}>
          {t('Verify OTP')}
        </Button>
      </div>
      {verified && <p className="success-text">Mobile number verified successfully</p>}
    </div>
  );
}
