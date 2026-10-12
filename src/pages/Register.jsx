import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Lock, Mail, MapPin, UserRound } from 'lucide-react';
import Input from '../components/common/Input';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../utils/usePageMeta';
import { emptyLocation } from '../data/locations';
import { dashboardPath } from '../utils/formatters';
import { hasErrors, required, validateEmail, validateLocation, validateMobile, validatePassword } from '../utils/validation';

const roles = [
  { id: 'farmer', label: 'Farmer' },
  { id: 'seller', label: 'Seller' },
  { id: 'buyer', label: 'Buyer' },
];

const steps = [
  { id: 1, label: 'Verification', doneLabel: 'Verification' },
  { id: 2, label: 'Location & Details' },
];

export default function Register() {
  const { t } = useLanguage();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [formError, setFormError] = useState('');
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [form, setForm] = useState({
    verification: {
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      otp: '',
      password: '',
      confirm: '',
      verified: false,
    },
    location: { ...emptyLocation },
    application: { role: 'farmer' },
  });
  usePageMeta('Register | AgriPortal', 'Create an AgriPortal account to apply for cultivation or join the crop marketplace.');

  const account = form.verification;
  const ready = account.verified && !hasErrors(validateLocation(form.location)) && !required(form.application.role);
  const fullName = `${account.firstName} ${account.lastName}`.trim();

  function patchVerification(partial) {
    setForm((current) => ({ ...current, verification: { ...current.verification, ...partial } }));
  }

  function accountErrors() {
    return {
      firstName: required(account.firstName),
      lastName: required(account.lastName),
      email: validateEmail(account.email),
      mobile: validateMobile(account.mobile),
      otp: account.verified ? '' : 'Verify OTP before continuing',
      password: validatePassword(account.password),
      confirm: account.confirm !== account.password ? 'Passwords do not match' : required(account.confirm),
    };
  }

  function continueStep() {
    const next = accountErrors();
    setShowErrors(true);
    setErrors(next);
    if (hasErrors(next)) return;
    setErrors({});
    setStep(2);
    window.scrollTo(0, 0);
  }

  function submit(event) {
    event.preventDefault();
    const next = validateLocation(form.location);
    setErrors(next);
    if (hasErrors(next)) return;
    const result = register({
      role: form.application.role,
      firstName: account.firstName.trim(),
      lastName: account.lastName.trim(),
      email: account.email.trim(),
      mobile: account.mobile,
      password: account.password,
      location: form.location,
    });
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    setDone({ role: form.application.role });
  }

  if (done) {
    return (
      <SuccessScreen
        title="Account Created Successfully"
        image="/images/steps/step-register.jpg"
        message="Your account is ready. You can complete cultivation, buying, or selling from your dashboard."
        note="This prototype stores the account on this device only."
        viewTo="/profile"
        viewLabel="View Profile"
        dashboardTo={dashboardPath(done.role)}
      />
    );
  }

  const summary = (
    <ApplicationSummary
      title="Profile Summary"
      status={ready ? 'Ready to Submit' : 'Details incomplete'}
      sections={[
        {
          icon: BadgeCheck,
          title: 'Verification',
          rows: [
            { label: 'Name', value: fullName },
            { label: 'Email', value: account.email },
            { label: 'Mobile', value: account.verified ? 'Verified' : 'Not verified' },
          ],
        },
        { icon: MapPin, title: 'Location', rows: locationSummaryRows(form.location) },
        { icon: UserRound, title: 'User Type', rows: [{ label: 'Register as', value: t(roles.find((role) => role.id === form.application.role)?.label || '') }] },
      ]}
    />
  );

  return (
    <MultiStepForm
      step={step}
      steps={steps}
      image="/images/steps/step-register.jpg"
      title="Registration"
      subtitle="Create your account to get started"
      onSubmit={step === 2 ? submit : (event) => event.preventDefault()}
      summary={summary}
    >
      {step === 1 ? (
        <>
          <VerificationStep
            title="Account Verification"
            subtitle="Verify your mobile number before continuing."
            showApplicantName={false}
            mobile={account.mobile}
            otp={account.otp}
            verified={account.verified}
            errors={errors}
            showErrors={showErrors}
            onChange={patchVerification}
            onVerified={(verified) => patchVerification({ verified })}
            trailing={(
              <>
                <Input label={t('Create Password')} icon={Lock} type="password" value={account.password} error={showErrors ? errors.password : ''} onChange={(event) => patchVerification({ password: event.target.value })} />
                <Input label={t('Confirm Password')} icon={Lock} type="password" value={account.confirm} error={showErrors ? errors.confirm : ''} onChange={(event) => patchVerification({ confirm: event.target.value })} />
              </>
            )}
          >
            <div className="grid-2">
              <Input label={t('First Name')} icon={UserRound} value={account.firstName} error={showErrors ? errors.firstName : ''} onChange={(event) => patchVerification({ firstName: event.target.value })} />
              <Input label={t('Last Name')} icon={UserRound} value={account.lastName} error={showErrors ? errors.lastName : ''} onChange={(event) => patchVerification({ lastName: event.target.value })} />
            </div>
            <Input label={t('Email ID')} icon={Mail} type="email" value={account.email} error={showErrors ? errors.email : ''} onChange={(event) => patchVerification({ email: event.target.value })} />
          </VerificationStep>
          <StepNavigation step={1} canContinue={account.verified} onContinue={continueStep} />
          <p className="center-links">
            {t('Already have an account?')} <Link to="/login">{t('Login here')}</Link>
          </p>
        </>
      ) : (
        <>
          <LocationDetailsStep
            title="Location & Profile"
            value={form.location}
            errors={errors}
            idPrefix="register"
            onChange={(next) => setForm((current) => ({ ...current, location: next }))}
          >
            <fieldset className="role-picker">
              <legend>User Type</legend>
              {roles.map((role) => (
                <label key={role.id} className={form.application.role === role.id ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="role"
                    value={role.id}
                    checked={form.application.role === role.id}
                    onChange={() => setForm((current) => ({ ...current, application: { role: role.id } }))}
                  />
                  {t(role.label)}
                </label>
              ))}
            </fieldset>
          </LocationDetailsStep>
          {formError && <p className="field-error">{formError}</p>}
          <StepNavigation step={2} onBack={() => { setStep(1); window.scrollTo(0, 0); }} submitLabel="Create Account" />
        </>
      )}
    </MultiStepForm>
  );
}
