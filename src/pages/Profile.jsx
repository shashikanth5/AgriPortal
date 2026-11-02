import { useState } from 'react';
import { Mail, Phone, UserRound } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import SubmitConfirmation from '../components/forms/SubmitConfirmation';
import LocationSelector from '../components/layout/LocationSelector';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../utils/usePageMeta';
import { emptyLocation, formLocation } from '../data/locations';
import { hasErrors, required, validateEmail, validateLocation, validateMobile } from '../utils/validation';
import { dashboardPath } from '../utils/formatters';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    location: formLocation(user?.location || emptyLocation),
  });
  usePageMeta('Edit Profile | AgriPortal', 'Update your AgriPortal profile and location.');

  function submit(event) {
    event.preventDefault();
    const next = {
      firstName: required(form.firstName),
      lastName: required(form.lastName),
      email: validateEmail(form.email),
      mobile: validateMobile(form.mobile),
      ...validateLocation(form.location),
    };
    setErrors(next);
    if (hasErrors(next) || !confirmed) return;
    updateProfile(form);
    setSaved(true);
  }

  return (
    <div className="soft-page">
      <form className="wrap page-narrow surface-card stack" onSubmit={submit} noValidate>
        <h1>Edit Profile</h1>
        <div className="grid-2">
          <Input label="First Name" icon={UserRound} value={form.firstName} error={errors.firstName} onChange={(event) => setForm({ ...form, firstName: event.target.value })} />
          <Input label="Last Name" icon={UserRound} value={form.lastName} error={errors.lastName} onChange={(event) => setForm({ ...form, lastName: event.target.value })} />
        </div>
        <Input label="Email" icon={Mail} value={form.email} error={errors.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <Input label="Mobile" icon={Phone} inputMode="numeric" maxLength={10} value={form.mobile} error={errors.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value.replace(/\D/g, '').slice(0, 10) })} />
        <LocationSelector value={form.location} errors={errors} idPrefix="profile" onChange={(location) => setForm({ ...form, location })} />
        {saved && <p className="success-text">Profile updated on this device.</p>}
        <div className="submit-block">
          <SubmitConfirmation
            id="profile-submit-confirm"
            confirmed={confirmed}
            onChange={setConfirmed}
          />
          <Button type="submit" disabled={!confirmed}>Save profile</Button>
        </div>
        <Button to={dashboardPath()} variant="outline">Back to dashboard</Button>
      </form>
    </div>
  );
}
