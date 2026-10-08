import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Phone, ShieldCheck, Sprout, UserRound, Users } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import Input from '../components/common/Input';
import OtpField from '../components/common/OtpField';
import Button from '../components/common/Button';
import { LocationFields } from '../components/layout/LocationSelector';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../utils/usePageMeta';
import { emptyLocation } from '../data/locations';
import { dashboardPath } from '../utils/formatters';
import {
  hasErrors,
  required,
  validateEmail,
  validateMobile,
  validatePassword,
  validatePincode,
} from '../utils/validation';

const roles = [
  { id: 'farmer', label: 'Farmer' },
  { id: 'seller', label: 'Seller' },
  { id: 'buyer', label: 'Buyer' },
];

export default function Register() {
  const { t } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [otpVerified, setOtpVerified] = useState(false);
  const [formError, setFormError] = useState('');
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    role: 'farmer',
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    otp: '',
    password: '',
    confirm: '',
    location: { ...emptyLocation },
  });
  usePageMeta('Register | AgriPortal', 'Create an AgriPortal account to apply for cultivation or join the crop marketplace.');

  function submit(event) {
    event.preventDefault();
    const next = {
      firstName: required(form.firstName),
      lastName: required(form.lastName),
      email: validateEmail(form.email),
      mobile: validateMobile(form.mobile),
      otp: otpVerified ? '' : 'Verify OTP before registering',
      password: validatePassword(form.password),
      confirm: form.confirm !== form.password ? 'Passwords do not match' : required(form.confirm),
      state: required(form.location.state),
      district: required(form.location.district),
      mandal: required(form.location.mandal),
      village: required(form.location.village),
      pincode: validatePincode(form.location.pincode),
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const result = register({
      role: form.role,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      mobile: form.mobile,
      password: form.password,
      location: form.location,
    });
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    navigate(dashboardPath(form.role));
  }

  return (
    <FormShell
      align="center"
      icon={<Sprout size={26} />}
      title="Registration Process"
      subtitle="Create your account to get started"
      topAction={<span className="pill-badge">Signup / Login</span>}
      features={[
        { title: 'Secure & Verified', text: 'Applications are verified and secure', icon: <ShieldCheck size={22} /> },
        { title: 'Farmer Friendly', text: 'A simple and easy application process', icon: <Users size={22} /> },
        { title: 'Grow Better', text: 'Helping farmers grow better crops', icon: <Sprout size={22} /> },
        { title: 'Quick Processing', text: 'Fast and transparent application review', icon: <ShieldCheck size={22} /> },
      ]}
    >
      <form className="stack" onSubmit={submit} noValidate>
        <fieldset className="role-picker">
          <legend>Register as</legend>
          {roles.map((role) => (
            <label key={role.id} className={form.role === role.id ? 'is-selected' : ''}>
              <input type="radio" name="role" value={role.id} checked={form.role === role.id} onChange={() => setForm({ ...form, role: role.id })} />
              {t(role.label)}
            </label>
          ))}
        </fieldset>
        <div className="grid-2">
          <Input label={t('First Name')} icon={UserRound} value={form.firstName} error={errors.firstName} onChange={(event) => setForm({ ...form, firstName: event.target.value })} />
          <Input label={t('Last Name')} icon={UserRound} value={form.lastName} error={errors.lastName} onChange={(event) => setForm({ ...form, lastName: event.target.value })} />
        </div>
        <Input label={t('Email ID')} icon={Mail} type="email" value={form.email} error={errors.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <Input
          label={t('Contact Number')}
          icon={Phone}
          inputMode="numeric"
          maxLength={10}
          value={form.mobile}
          error={errors.mobile}
          onChange={(event) => setForm({ ...form, mobile: event.target.value.replace(/\D/g, '').slice(0, 10) })}
        />
        <OtpField value={form.otp} onChange={(otp) => setForm({ ...form, otp })} verified={otpVerified} onVerified={setOtpVerified} error={errors.otp} />
        <Input label={t('Create Password')} icon={Lock} type="password" value={form.password} error={errors.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        <Input label={t('Confirm Password')} icon={Lock} type="password" value={form.confirm} error={errors.confirm} onChange={(event) => setForm({ ...form, confirm: event.target.value })} />
        <LocationFields
          value={form.location}
          errors={errors}
          idPrefix="register"
          onChange={(location) => setForm({ ...form, location })}
        />
        {formError && <p className="field-error">{formError}</p>}
        <Button type="submit" fullWidth icon={<UserRound size={18} />}>
          {t('SIGN UP / REGISTER')}
        </Button>
        <p className="center-links">
          {t('Already have an account?')} <Link to="/login">{t('Login here')}</Link>
        </p>
      </form>
    </FormShell>
  );
}
