import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Hash, Leaf, MapPin, Phone, Plus, Shield, Sprout, Trash2, UserRound, Send } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import OtpField from '../components/common/OtpField';
import Button from '../components/common/Button';
import { LocationFields } from '../components/layout/LocationSelector';
import { crops, insuranceOptions, getCrop } from '../data/crops';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { createId } from '../utils/formatters';
import { hasErrors, required, validateMobile, validatePincode, validatePositive } from '../utils/validation';

export default function ApplyCrop() {
  const { user } = useAuth();
  const { addApplication, location } = usePortal();
  const [params] = useSearchParams();
  const preset = getCrop(params.get('crop'));
  const [otpVerified, setOtpVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [surveys, setSurveys] = useState(() => [
    { id: createId('sv'), value: '' },
    { id: createId('sv'), value: '' },
    { id: createId('sv'), value: '' },
  ]);
  const [form, setForm] = useState({
    applicantName: user ? `${user.firstName} ${user.lastName}` : '',
    contact: user?.mobile || '',
    otp: '',
    location: user?.location?.state ? user.location : location,
    crop: preset?.id || '',
    acres: '',
    insurance: '',
  });

  usePageMeta('Apply for Crop Cultivation | AgriPortal', 'Submit a crop cultivation application with survey numbers, acres, and insurance.');

  const cropName = useMemo(() => getCrop(form.crop)?.name || '', [form.crop]);

  function updateSurvey(id, value) {
    setSurveys((current) => current.map((item) => (item.id === id ? { ...item, value } : item)));
  }

  function submit(event) {
    event.preventDefault();
    const surveyError = surveys.some((item) => !item.value.trim()) ? 'Enter every survey number or remove the empty row' : '';
    const next = {
      applicantName: required(form.applicantName),
      contact: validateMobile(form.contact),
      otp: otpVerified ? '' : 'Verify OTP before submitting',
      state: required(form.location.state),
      district: required(form.location.district),
      mandal: required(form.location.mandal),
      village: required(form.location.village),
      pincode: validatePincode(form.location.pincode),
      crop: required(form.crop),
      acres: validatePositive(form.acres, 'Acres'),
      insurance: required(form.insurance),
      surveys: surveyError,
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const record = addApplication({
      userId: user.id,
      applicantName: form.applicantName.trim(),
      contact: form.contact,
      location: form.location,
      cropId: form.crop,
      cropName,
      acres: Number(form.acres),
      insurance: form.insurance,
      surveyNumbers: surveys.map((item) => item.value.trim()),
    });
    setDone(record);
  }

  if (done) {
    return (
      <FormShell title="Application submitted" subtitle="Your cultivation request is saved on this device." align="center">
        <div className="stack">
          <p className="success-text">Reference {done.id}</p>
          <p>
            {done.cropName} · {done.acres} acres · Status: Pending
          </p>
          <p className="field-hint">This is a prototype. The application was not sent to a government office.</p>
          <Button to="/farmer/dashboard">Go to farmer dashboard</Button>
          <Button to="/farmer/crops" variant="outline">View crop list</Button>
        </div>
      </FormShell>
    );
  }

  return (
    <div className="soft-page">
      <FormShell plain wide align="center" title="Apply Here To Cultivate The Crop" subtitle="">
        <div className="title-ornament" aria-hidden="true">
          <span />
          <Leaf size={16} />
          <span />
        </div>
        <form className="stack" onSubmit={submit} noValidate>
          <section>
            <h2 className="section-label">
              <UserRound size={18} /> Applicant Details
            </h2>
            <div className="grid-2">
              <Input label="Applicant Name" icon={UserRound} placeholder="Enter Applicant Name" value={form.applicantName} error={errors.applicantName} onChange={(event) => setForm({ ...form, applicantName: event.target.value })} />
              <Input label="Contact Number" icon={Phone} inputMode="numeric" maxLength={10} placeholder="Enter Mobile Number" value={form.contact} error={errors.contact} onChange={(event) => setForm({ ...form, contact: event.target.value.replace(/\D/g, '').slice(0, 10) })} />
            </div>
          </section>

          <section>
            <h2 className="section-label">
              <Shield size={18} /> OTP Verification
            </h2>
            <OtpField value={form.otp} onChange={(otp) => setForm({ ...form, otp })} verified={otpVerified} onVerified={setOtpVerified} error={errors.otp} />
          </section>

          <section>
            <h2 className="section-label">
              <MapPin size={18} /> Location Details
            </h2>
            <LocationFields value={form.location} errors={errors} idPrefix="apply" onChange={(next) => setForm({ ...form, location: next })} />
          </section>

          <section>
            <h2 className="section-label">
              <Sprout size={18} /> Crop Details
            </h2>
            <Select
              label="Select Crop"
              icon={Leaf}
              placeholder="Select Crop"
              value={form.crop}
              error={errors.crop}
              options={crops.map((crop) => ({ value: crop.id, label: crop.name }))}
              onChange={(event) => setForm({ ...form, crop: event.target.value })}
            />
          </section>

          <section>
            <h2 className="section-label">
              <Hash size={18} /> Survey Numbers
            </h2>
            <div className="stack">
              {surveys.map((survey, index) => (
                <div className="survey-row" key={survey.id}>
                  <Hash size={18} aria-hidden="true" />
                  <Input
                    label={`Survey Number ${index + 1}`}
                    placeholder={`Enter Survey Number ${index + 1}`}
                    value={survey.value}
                    onChange={(event) => updateSurvey(survey.id, event.target.value)}
                  />
                  <button
                    type="button"
                    className="icon-btn danger"
                    aria-label={`Remove survey number ${index + 1}`}
                    disabled={surveys.length === 1}
                    onClick={() => setSurveys((current) => current.filter((item) => item.id !== survey.id))}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              {errors.surveys && <p className="field-error">{errors.surveys}</p>}
              <button
                type="button"
                className="add-row"
                onClick={() => setSurveys((current) => [...current, { id: createId('sv'), value: '' }])}
              >
                <Plus size={18} /> Add More Survey Numbers
              </button>
            </div>
          </section>

          <section>
            <h2 className="section-label">
              <Sprout size={18} /> Cultivation Area
            </h2>
            <Input
              label="In How Many Acres Do You Want To Cultivate?"
              placeholder="Enter Acres"
              inputMode="decimal"
              suffix="Acres"
              value={form.acres}
              error={errors.acres}
              onChange={(event) => setForm({ ...form, acres: event.target.value })}
            />
          </section>

          <section>
            <h2 className="section-label">
              <Shield size={18} /> Crop Insurance
            </h2>
            <Select
              label="Select Insurance Option"
              icon={Shield}
              placeholder="Select Insurance Option"
              value={form.insurance}
              error={errors.insurance}
              options={insuranceOptions}
              onChange={(event) => setForm({ ...form, insurance: event.target.value })}
            />
          </section>

          <Button type="submit" fullWidth icon={<Send size={18} />}>
            SUBMIT APPLICATION
          </Button>
        </form>
      </FormShell>
    </div>
  );
}
