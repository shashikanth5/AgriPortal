import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Phone, ShieldCheck, Sprout } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../utils/usePageMeta';
import { hasErrors, validateMobile, validatePassword } from '../utils/validation';
import { dashboardPath } from '../utils/formatters';

const roles = [
  { id: 'farmer', label: 'Farmer' },
  { id: 'seller', label: 'Seller' },
  { id: 'buyer', label: 'Buyer' },
];

export default function Login() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ mobile: '', password: '', role: 'farmer' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  usePageMeta('Login | AgriPortal', 'Sign in to the AgriPortal agriculture services prototype as a farmer, seller, or buyer.');

  function submit(event) {
    event.preventDefault();
    const passwordError = !form.password
      ? 'This field is required'
      : form.password === 'demo123'
        ? ''
        : validatePassword(form.password);
    const next = {
      mobile: validateMobile(form.mobile),
      password: passwordError,
    };
    if (form.password === 'demo123') next.password = '';
    setErrors(next);
    if (hasErrors(next)) return;
    const result = login(form);
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    const redirect = params.get('redirect');
    navigate(redirect || dashboardPath(form.role));
  }

  return (
    <FormShell
      icon={<Sprout size={22} />}
      title="Login"
      subtitle="Choose a role and continue to your workspace."
      align="center"
    >
      <form className="stack" onSubmit={submit} noValidate>
        <fieldset className="role-picker">
          <legend>Continue as</legend>
          {roles.map((role) => (
            <label key={role.id} className={form.role === role.id ? 'is-selected' : ''}>
              <input
                type="radio"
                name="role"
                value={role.id}
                checked={form.role === role.id}
                onChange={() => setForm({ ...form, role: role.id })}
              />
              {t(role.label)}
            </label>
          ))}
        </fieldset>
        <Input
          label={t('Contact Number')}
          icon={Phone}
          inputMode="numeric"
          maxLength={10}
          placeholder="Enter mobile number"
          value={form.mobile}
          error={errors.mobile}
          onChange={(event) => setForm({ ...form, mobile: event.target.value.replace(/\D/g, '').slice(0, 10) })}
        />
        <Input
          label={t('Password')}
          icon={Lock}
          type="password"
          value={form.password}
          error={errors.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
        />
        {formError && <p className="field-error">{formError}</p>}
        <p className="field-hint">
          <ShieldCheck size={14} /> Prototype login. Use 9876543210 and demo123, or a registered account. Password is not sent to a server.
        </p>
        <Button type="submit" fullWidth>
          {t('Login')}
        </Button>
        <p className="center-links">
          <Link to="/forgot-password">{t('Forgot password?')}</Link>
          <span>
            New here? <Link to="/register">{t('Register')}</Link>
          </span>
        </p>
      </form>
    </FormShell>
  );
}
