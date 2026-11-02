import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, ChevronDown, Hash, Leaf, MapPin, Plus, Ruler, Shield, Sprout, Trash2 } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import SearchSelect from '../components/common/SearchSelect';
import Modal from '../components/common/Modal';
import CropCard from '../components/crops/CropCard';
import Button from '../components/common/Button';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { crops, formatCropName, getSurveyNumberOptions, insuranceOptions, getCrop } from '../data/crops';
import { emptyLocation, formLocation } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber, createId } from '../utils/formatters';
import { hasErrors, required, validateLocation, validateMobile, validatePositive } from '../utils/validation';

function seedLocation(user, portalLocation) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  if (portalLocation?.stateId || portalLocation?.state) return formLocation(portalLocation);
  return { ...emptyLocation };
}

export default function ApplyCrop() {
  const { user } = useAuth();
  const { addApplication, applications = [], location } = usePortal();
  const [params] = useSearchParams();
  const preset = getCrop(params.get('crop'));
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [cropPickerOpen, setCropPickerOpen] = useState(false);
  const [surveys, setSurveys] = useState(() => [{ id: createId('sv'), value: '' }]);
  const [form, setForm] = useState({
    verification: {
      applicantName: user ? `${user.firstName} ${user.lastName}` : '',
      mobile: user?.mobile || '',
      otp: '',
      verified: false,
    },
    location: seedLocation(user, location),
    application: {
      crop: preset?.id || '',
      acres: '',
      insurance: '',
    },
  });

  usePageMeta('Apply for Crop Cultivation | AgriPortal', 'Submit a crop cultivation application with survey numbers, acres, and insurance.');

  const cropName = useMemo(
    () => formatCropName(getCrop(form.application.crop), form.location),
    [form.application.crop, form.location],
  );
  const surveyOptions = useMemo(
    () => getSurveyNumberOptions(applications.flatMap((item) => item.surveyNumbers || [])),
    [applications],
  );
  const locationErrors = validateLocation(form.location);
  const surveyError = surveys.some((item) => !item.value.trim())
    ? 'Select every survey number or remove the empty row'
    : surveys.some((item, index) => surveys.findIndex((row) => row.value === item.value) !== index)
      ? 'Each survey number can be selected only once'
      : '';
  const ready = form.verification.verified
    && !hasErrors(locationErrors)
    && !required(form.application.crop)
    && !validatePositive(form.application.acres, 'Acres')
    && !required(form.application.insurance)
    && !surveyError;

  function patchVerification(partial) {
    setForm((current) => ({ ...current, verification: { ...current.verification, ...partial } }));
  }

  function continueStep() {
    const next = {
      applicantName: required(form.verification.applicantName),
      mobile: validateMobile(form.verification.mobile),
      otp: form.verification.verified ? '' : 'Verify OTP before continuing',
    };
    setShowErrors(true);
    setErrors(next);
    if (hasErrors(next)) return;
    setErrors({});
    setStep(2);
    window.scrollTo(0, 0);
  }

  function submit(event) {
    event.preventDefault();
    const next = {
      ...validateLocation(form.location),
      crop: required(form.application.crop),
      acres: validatePositive(form.application.acres, 'Acres'),
      insurance: required(form.application.insurance),
      surveys: surveyError,
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const number = applicationNumber('AGR');
    const record = addApplication({
      id: number,
      userId: user.id,
      applicantName: form.verification.applicantName.trim(),
      contact: form.verification.mobile,
      location: form.location,
      cropId: form.application.crop,
      cropName,
      acres: Number(form.application.acres),
      insurance: form.application.insurance,
      surveyNumbers: surveys.map((item) => item.value.trim()),
    });
    setDone(record);
  }

  if (done) {
    return (
      <SuccessScreen
        image="/images/services/service-cultivation.jpg"
        number={done.id}
        viewTo={`/farmer/applications/${done.id}`}
        dashboardTo="/farmer/dashboard"
      />
    );
  }

  const summary = (
    <ApplicationSummary
      status={ready ? 'Ready to Submit' : 'Details incomplete'}
      sections={[
        {
          icon: BadgeCheck,
          title: 'Verification',
          rows: [
            { label: 'Applicant', value: form.verification.applicantName },
            { label: 'Mobile', value: form.verification.verified ? 'Verified' : 'Not verified' },
          ],
        },
        { icon: MapPin, title: 'Location', rows: locationSummaryRows(form.location) },
        {
          icon: Sprout,
          title: 'Crop Details',
          rows: [
            { label: 'Crop', value: cropName },
            { label: 'Survey Numbers', value: surveys.map((item) => item.value.trim()).filter(Boolean).join(', ') },
          ],
        },
        { icon: Ruler, title: 'Cultivation Area', rows: [{ label: 'Acres', value: form.application.acres ? `${form.application.acres} Acres` : '' }] },
        { icon: Shield, title: 'Insurance', rows: [{ label: 'Option', value: form.application.insurance }] },
      ]}
    />
  );

  return (
    <MultiStepForm
      step={step}
      image="/images/services/service-cultivation.jpg"
      title="Crop Cultivation Application"
      subtitle="Apply to cultivate your selected crop"
      onSubmit={step === 2 ? submit : (event) => event.preventDefault()}
      summary={summary}
    >
      {step === 1 ? (
        <>
          <VerificationStep
            applicantName={form.verification.applicantName}
            mobile={form.verification.mobile}
            otp={form.verification.otp}
            verified={form.verification.verified}
            errors={errors}
            showErrors={showErrors}
            onChange={patchVerification}
            onVerified={(verified) => patchVerification({ verified })}
          />
          <StepNavigation step={1} canContinue={form.verification.verified} onContinue={continueStep} />
        </>
      ) : (
        <>
          <LocationDetailsStep
            value={form.location}
            errors={errors}
            idPrefix="apply"
            onChange={(next) => setForm((current) => ({ ...current, location: next }))}
          >
            <h3 className="section-label"><Leaf size={18} /> Crop Details</h3>
            <div className={`field ${errors.crop ? 'has-error' : ''}`}>
              <label className="field-label" htmlFor="apply-crop-picker">Select Crop</label>
              <button
                type="button"
                id="apply-crop-picker"
                className={`control has-icon has-suffix crop-picker-trigger ${errors.crop ? 'is-invalid' : ''}`}
                aria-haspopup="dialog"
                aria-expanded={cropPickerOpen}
                aria-invalid={errors.crop ? 'true' : undefined}
                onClick={() => setCropPickerOpen(true)}
              >
                <span className="control-icon" aria-hidden="true"><Leaf size={18} /></span>
                <span className={cropName ? '' : 'is-placeholder'}>{cropName || 'Select Crop'}</span>
                <span className="control-suffix" aria-hidden="true"><ChevronDown size={18} /></span>
              </button>
              {errors.crop && <p className="field-error">{errors.crop}</p>}
            </div>
            <Modal open={cropPickerOpen} title="Select Crop" onClose={() => setCropPickerOpen(false)}>
              <div className="crop-picker-list">
                {crops.map((crop) => (
                  <CropCard
                    key={crop.id}
                    crop={crop}
                    showAction={false}
                    selected={form.application.crop === crop.id}
                    onSelect={(next) => {
                      setForm((current) => ({
                        ...current,
                        application: { ...current.application, crop: next.id },
                      }));
                      setErrors((current) => ({ ...current, crop: '' }));
                      setCropPickerOpen(false);
                    }}
                  />
                ))}
              </div>
            </Modal>
            <h3 className="section-label"><Hash size={18} /> Survey Numbers</h3>
            <div className="stack">
              {surveys.map((survey, index) => {
                const taken = new Set(surveys.filter((item) => item.id !== survey.id).map((item) => item.value).filter(Boolean));
                const options = surveyOptions.filter((option) => option.id === survey.value || !taken.has(option.id));
                return (
                  <div className="survey-row" key={survey.id}>
                    <Hash size={18} aria-hidden="true" />
                    <SearchSelect
                      id={`survey-${survey.id}`}
                      label={`Survey Number ${index + 1}`}
                      placeholder="Search or select survey number"
                      value={survey.value}
                      selectedLabel={survey.value}
                      options={options}
                      autoComplete="off"
                      emptyText="No matching survey numbers"
                      noOptionsText="No survey numbers available"
                      hint={index === 0 ? 'Type to search, then select from the list' : ''}
                      error={showErrors && !survey.value.trim() ? 'Select a survey number' : ''}
                      onChange={(item) => setSurveys((current) => current.map((row) => (row.id === survey.id ? { ...row, value: item?.id || '' } : row)))}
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
                );
              })}
              {errors.surveys && <p className="field-error">{errors.surveys}</p>}
              <button type="button" className="add-row" onClick={() => setSurveys((current) => [...current, { id: createId('sv'), value: '' }])}>
                <Plus size={18} /> Add Survey Number
              </button>
            </div>
            <h3 className="section-label"><Ruler size={18} /> Cultivation Area</h3>
            <Input
              label="Enter Acres"
              placeholder="Enter Acres"
              inputMode="decimal"
              suffix="Acres"
              value={form.application.acres}
              error={errors.acres}
              onChange={(event) => setForm((current) => ({ ...current, application: { ...current.application, acres: event.target.value } }))}
            />
            <h3 className="section-label"><Shield size={18} /> Crop Insurance</h3>
            <Select
              label="Select Insurance Option"
              icon={Shield}
              placeholder="Select Insurance Option"
              value={form.application.insurance}
              error={errors.insurance}
              options={insuranceOptions}
              onChange={(event) => setForm((current) => ({ ...current, application: { ...current.application, insurance: event.target.value } }))}
            />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); window.scrollTo(0, 0); }} submitLabel="Submit Application" />
        </>
      )}
    </MultiStepForm>
  );
}
