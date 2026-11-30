import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Hash, Leaf, MapPin, Plus, Ruler, Shield, Sprout, Trash2 } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import SearchSelect from '../components/common/SearchSelect';
import Button from '../components/common/Button';
import CropSelect from '../components/crops/CropSelect';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { getSurveyNumberOptions, insuranceOptions, getCrop, OTHER_CROP_ID, resolveCropLabel } from '../data/crops';
import { APPLICATION_PREFIXES } from '../data/applicationPrefixes';
import { emptyLocation, formLocation } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber, createId } from '../utils/formatters';
import { hasErrors, required, submitWarningMessage, validateLocation, validateMobile, validatePositive } from '../utils/validation';

function seedLocation(user, portalLocation) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  if (portalLocation?.stateId || portalLocation?.state) return formLocation(portalLocation);
  return { ...emptyLocation };
}

export default function ApplyCrop() {
  const { user } = useAuth();
  const { addApplication, updateApplication, applications = [], location } = usePortal();
  const [params] = useSearchParams();
  const editId = params.get('edit');
  const preset = getCrop(params.get('crop'));
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [done, setDone] = useState(null);
  const [editingId, setEditingId] = useState('');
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
      customCrop: '',
      acres: '',
      insurance: '',
    },
  });

  usePageMeta('Apply for Crop Cultivation | AgriPortal', 'Submit a crop cultivation application with survey numbers, acres, and insurance.');

  useEffect(() => {
    if (!editId) return;
    const existing = applications.find((item) => item.id === editId);
    if (!existing) return;
    setEditingId(existing.id);
    setForm({
      verification: {
        applicantName: existing.applicantName || '',
        mobile: existing.contact || user?.mobile || '',
        otp: '',
        verified: true,
      },
      location: formLocation(existing.location),
      application: {
        crop: existing.cropId || '',
        customCrop: existing.cropId === OTHER_CROP_ID ? (existing.cropName || '') : (existing.customCrop || ''),
        acres: existing.acres != null ? String(existing.acres) : '',
        insurance: existing.insurance || '',
      },
    });
    setSurveys(
      (existing.surveyNumbers || []).length
        ? existing.surveyNumbers.map((value) => ({ id: createId('sv'), value }))
        : [{ id: createId('sv'), value: '' }],
    );
    setStep(2);
  }, [editId, applications, user]);

  const cropName = useMemo(
    () => resolveCropLabel({
      cropId: form.application.crop,
      customName: form.application.customCrop,
      cropName: form.application.customCrop,
    }, form.location),
    [form.application.crop, form.application.customCrop, form.location],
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
  const cropMissing = !form.application.crop
    || (form.application.crop === OTHER_CROP_ID && !form.application.customCrop.trim());
  const ready = form.verification.verified
    && !hasErrors(locationErrors)
    && !cropMissing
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
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next, 'Please fill all required fields before continuing.'));
      return;
    }
    setErrors({});
    setSubmitError('');
    setStep(2);
    window.scrollTo(0, 0);
  }

  function submit(event) {
    event.preventDefault();
    const next = {
      ...validateLocation(form.location),
      crop: cropMissing
        ? (form.application.crop === OTHER_CROP_ID ? 'Enter the crop name' : 'Select a crop')
        : '',
      acres: validatePositive(form.application.acres, 'Acres'),
      insurance: required(form.application.insurance),
      surveys: surveyError,
    };
    setErrors(next);
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next));
      return;
    }
    setSubmitError('');
    const payload = {
      userId: user.id,
      applicantName: form.verification.applicantName.trim(),
      contact: form.verification.mobile,
      location: form.location,
      cropId: form.application.crop,
      customCrop: form.application.crop === OTHER_CROP_ID ? form.application.customCrop.trim() : '',
      cropName,
      acres: Number(form.application.acres),
      insurance: form.application.insurance,
      surveyNumbers: surveys.map((item) => item.value.trim()),
      applicationType: 'Crop Cultivation',
    };
    const record = editingId
      ? updateApplication(editingId, { ...payload, status: 'Updated' })
      : addApplication({ id: applicationNumber(APPLICATION_PREFIXES.cultivation), ...payload });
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
          <StepNavigation step={1} canContinue={form.verification.verified} onContinue={continueStep} submitError={step === 1 ? submitError : ''} />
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
            <CropSelect
              id="apply-crop"
              label="Select Crop"
              value={form.application.crop}
              customName={form.application.customCrop}
              location={form.location}
              error={errors.crop}
              hint="Search, select, clear, or choose Other to enter a crop name."
              onChange={({ id }) => {
                setForm((current) => ({
                  ...current,
                  application: {
                    ...current.application,
                    crop: id,
                    customCrop: id === OTHER_CROP_ID ? current.application.customCrop : '',
                  },
                }));
                setErrors((current) => ({ ...current, crop: '' }));
              }}
              onCustomNameChange={(customCrop) => {
                setForm((current) => ({
                  ...current,
                  application: { ...current.application, customCrop },
                }));
              }}
            />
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
          <StepNavigation step={2} onBack={() => { setStep(1); setSubmitError(''); window.scrollTo(0, 0); }} submitLabel={editingId ? 'Update / Resubmit' : 'Submit Application'} submitError={submitError} />
        </>
      )}
    </MultiStepForm>
  );
}
