import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Phone, ShieldCheck } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { hasErrors, submitWarningMessage, validateMobile, validatePassword } from '../../utils/validation';
import { dashboardPath } from '../../utils/formatters';

export default function LoginForm({ compact = false, redirectTo }) {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ mobile: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitError, setSubmitError] = useState('');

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
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next));
      return;
    }
    setSubmitError('');
    const result = login(form);
    if (!result.ok) {
      setFormError(result.message);
      setSubmitError(result.message);
      return;
    }
    const redirect = redirectTo || params.get('redirect');
    navigate(redirect || dashboardPath());
  }

  return (
    <form className={`stack login-form ${compact ? 'is-compact' : ''}`} onSubmit={submit} noValidate>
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
      {!compact && (
        <p className="field-hint">
          <ShieldCheck size={14} /> Prototype login. Use 9876543210 and demo123, or a registered account. Password is not sent to a server.
        </p>
      )}
      {submitError ? (
        <p className="submit-block-error" role="alert">
          <span aria-hidden="true">⚠️</span>
          {submitError}
        </p>
      ) : null}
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
  );
}
