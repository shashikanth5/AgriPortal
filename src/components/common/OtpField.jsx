import { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import Input from './Input';
import Button from './Button';
import { useLanguage } from '../../context/LanguageContext';
import { validateOtp, verifyMockOtp } from '../../utils/validation';

export default function OtpField({ value, onChange, verified, onVerified, error }) {
  const { t } = useLanguage();
  const [localError, setLocalError] = useState('');
  const [sent, setSent] = useState(false);

  function sendOtp() {
    setSent(true);
    setLocalError('');
  }

  function verify() {
    const message = validateOtp(value);
    if (message) {
      setLocalError(message);
      onVerified(false);
      return;
    }
    if (!verifyMockOtp(value)) {
      setLocalError('Incorrect OTP. This prototype accepts 123456 only.');
      onVerified(false);
      return;
    }
    setLocalError('');
    onVerified(true);
  }

  return (
    <div className="otp-block">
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
        <Button variant="blue" icon={<ShieldCheck size={18} />} onClick={verify}>
          {t('Verify OTP')}
        </Button>
      </div>
      <div className="otp-actions">
        <button type="button" className="text-link" onClick={sendOtp}>
          {t('Send OTP')}
        </button>
        {verified && <span className="success-text">{t('OTP verified successfully')}</span>}
      </div>
      {sent && !verified && (
        <p className="field-hint">{t('Prototype only. No SMS is sent. Use OTP 123456.')}</p>
      )}
    </div>
  );
}
