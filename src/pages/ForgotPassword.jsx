import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Phone } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import Input from '../components/common/Input';
import OtpField from '../components/common/OtpField';
import Button from '../components/common/Button';
import SubmitConfirmation from '../components/forms/SubmitConfirmation';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../utils/usePageMeta';
import { hasErrors, submitWarningMessage, validateMobile, validatePassword } from '../utils/validation';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [otpVerified, setOtpVerified] = useState(false);
  const [done, setDone] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ mobile: '', otp: '', password: '', confirm: '' });
  usePageMeta('Forgot Password | AgriPortal', 'Reset a prototype AgriPortal password with the simulated OTP.');

  function submit(event) {
    event.preventDefault();
    if (!confirmed) {
      setSubmitError('Please tick the confirmation checkbox before submitting.');
      return;
    }
    const next = {
      mobile: validateMobile(form.mobile),
      otp: otpVerified ? '' : 'Verify OTP before resetting the password',
      password: validatePassword(form.password),
      confirm: form.password !== form.confirm ? 'Passwords do not match' : '',
    };
    setErrors(next);
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next));
      return;
    }
    setSubmitError('');
    const result = resetPassword(form.mobile, form.password);
    if (!result.ok) {
      setFormError(result.message);
      setSubmitError(result.message);
      return;
    }
    setDone(true);
  }

  return (
    <FormShell title="Reset password" subtitle="Verify the prototype OTP, then choose a new password.">
      {done ? (
        <div className="stack">
          <p className="success-text">Password updated for this device. You can log in with the new password.</p>
          <Button to="/login">Go to login</Button>
        </div>
      ) : (
        <form className="stack" onSubmit={submit} noValidate>
          <OtpField
            mobile={form.mobile}
            value={form.otp}
            onChange={(otp) => setForm({ ...form, otp })}
            verified={otpVerified}
            onVerified={setOtpVerified}
            error={errors.otp}
            contact={(
              <Input
                label="Mobile Number"
                icon={Phone}
                inputMode="numeric"
                maxLength={10}
                value={form.mobile}
                error={errors.mobile}
                onChange={(event) => {
                  setOtpVerified(false);
                  setForm({ ...form, mobile: event.target.value.replace(/\D/g, '').slice(0, 10), otp: '' });
                }}
              />
            )}
          />
          <Input label="New password" icon={Lock} type="password" value={form.password} error={errors.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          <Input label="Confirm password" icon={Lock} type="password" value={form.confirm} error={errors.confirm} onChange={(event) => setForm({ ...form, confirm: event.target.value })} />
          {formError && <p className="field-error">{formError}</p>}
          <p className="field-hint">The demo login password cannot be changed. Register an account to try reset.</p>
          <div className="submit-block">
            <SubmitConfirmation
              id="forgot-submit-confirm"
              confirmed={confirmed}
              error={submitError}
              onChange={(next) => {
                setConfirmed(next);
                if (next) setSubmitError('');
              }}
            />
            <Button type="submit" fullWidth>
              Reset password
            </Button>
          </div>
          <p className="center-links">
            <Link to="/login">Back to login</Link>
          </p>
        </form>
      )}
    </FormShell>
  );
}
