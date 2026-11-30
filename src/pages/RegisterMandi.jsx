import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Building2, Clock, Leaf, MapPin, Phone, Store } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import CropSelect from '../components/crops/CropSelect';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { emptyLocation, formLocation } from '../data/locations';
import { mandiImageFor } from '../data/stateHubs';
import { formatCropName, OTHER_CROP_ID } from '../data/crops';
import { APPLICATION_PREFIXES } from '../data/applicationPrefixes';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber, dashboardPath } from '../utils/formatters';
import { hasErrors, required, submitWarningMessage, validateLocation, validateMobile } from '../utils/validation';

const hourOptions = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minuteOptions = Array.from({ length: 60 }, (_, index) => String(index).padStart(2, '0'));
const meridiemOptions = ['AM', 'PM'];

function seedLocation(user) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  return { ...emptyLocation };
}

function cropsFromSelected(list = [], location = null) {
  return list
    .map((item) => {
      if (item.id && item.id !== OTHER_CROP_ID) {
        return { name: formatCropName(item.id, location) || item.name };
      }
      return item.name ? { name: item.name } : null;
    })
    .filter(Boolean);
}

function formatOpeningTime({ hour, minute, meridiem }) {
  if (!hour || !minute || !meridiem) return '';
  return `${hour}:${minute} ${meridiem}`;
}

export default function RegisterMandi() {
  const { user } = useAuth();
  const { addMandi, updateMandi, mandis = [] } = usePortal();
  const [params] = useSearchParams();
  const editId = params.get('edit');
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [done, setDone] = useState(null);
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState({
    verification: {
      applicantName: user ? `${user.firstName} ${user.lastName}` : '',
      mobile: user?.mobile || '',
      otp: '',
      verified: false,
    },
    location: seedLocation(user),
    application: {
      name: '',
      openHour: '',
      openMinute: '',
      openMeridiem: 'AM',
      contact: '',
      regularCrops: [],
    },
  });
  usePageMeta('Add Mandi | AgriPortal', 'Register a market yard with opening time and crops regularly sold.');

  useEffect(() => {
    if (!editId) return;
    const existing = mandis.find((item) => item.id === editId);
    if (!existing) return;
    setEditingId(existing.id);
    const [hour = '', minute = '', meridiem = 'AM'] = String(existing.openingTime || '').replace(':', ' ').split(/\s+/);
    setForm({
      verification: {
        applicantName: existing.applicantName || '',
        mobile: existing.contact || user?.mobile || '',
        otp: '',
        verified: true,
      },
      location: formLocation(existing.location),
      application: {
        name: existing.name || '',
        openHour: hour,
        openMinute: minute,
        openMeridiem: meridiem || 'AM',
        contact: existing.contact || '',
        regularCrops: existing.cropItems || (existing.crops || []).map((crop) => ({ id: OTHER_CROP_ID, name: crop.name })),
      },
    });
    setStep(2);
  }, [editId, mandis, user]);

  const openingTime = formatOpeningTime({
    hour: form.application.openHour,
    minute: form.application.openMinute,
    meridiem: form.application.openMeridiem,
  });
  const cropList = cropsFromSelected(form.application.regularCrops, form.location);
  const detailsReady = !required(form.application.name)
    && !required(openingTime)
    && !required(form.application.contact)
    && cropList.length > 0;
  const ready = form.verification.verified && !hasErrors(validateLocation(form.location)) && detailsReady;

  function patchVerification(partial) {
    setForm((current) => ({ ...current, verification: { ...current.verification, ...partial } }));
  }

  function patchApplication(partial) {
    setForm((current) => ({ ...current, application: { ...current.application, ...partial } }));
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
      name: required(form.application.name),
      openingTime: required(openingTime) || (!form.application.openHour || !form.application.openMinute || !form.application.openMeridiem ? 'Select hour, minute, and AM/PM' : ''),
      contact: required(form.application.contact),
      regularCrops: cropList.length ? '' : 'Select or enter at least one crop',
      ...validateLocation(form.location),
    };
    setErrors(next);
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next));
      return;
    }
    setSubmitError('');
    const payload = {
      userId: user.id,
      name: form.application.name.trim(),
      image: mandiImageFor(Date.now()),
      location: form.location,
      openingTime,
      status: 'Open',
      contact: form.application.contact.trim(),
      crops: cropList,
      cropItems: form.application.regularCrops,
      applicantName: form.verification.applicantName.trim(),
      applicationType: 'Mandi',
    };
    const record = editingId
      ? updateMandi(editingId, { ...payload, status: 'Updated' })
      : addMandi({ id: applicationNumber(APPLICATION_PREFIXES.mandi), ...payload });
    setDone(record);
  }

  if (done) {
    return (
      <SuccessScreen
        image="/images/services/service-mandi.jpg"
        title="Mandi Added Successfully"
        number={done.id}
        message="Your mandi registration has been saved and is pending verification."
        viewTo="/mandis"
        viewLabel="View Mandis"
        dashboardTo={dashboardPath()}
      />
    );
  }

  const summary = (
    <ApplicationSummary
      title="Mandi Registration Summary"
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
        {
          icon: Store,
          title: 'Mandi',
          rows: [
            { label: 'Name', value: form.application.name },
            { label: 'Opens', value: openingTime },
            { label: 'Contact', value: form.application.contact },
            { label: 'Crops regularly sold', value: cropList.map((item) => item.name).join(', ') },
          ],
        },
        { icon: MapPin, title: 'Location', rows: locationSummaryRows(form.location) },
      ]}
    />
  );

  return (
    <MultiStepForm
      step={step}
      image="/images/services/service-mandi.jpg"
      title="Add Mandi"
      subtitle="Register a market yard and list crops regularly sold"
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
            title="Location & Mandi Details"
            value={form.location}
            errors={errors}
            idPrefix="mandi-reg"
            onChange={(next) => setForm((current) => ({ ...current, location: next }))}
          >
            <h3 className="section-label"><Store size={18} /> Mandi Details</h3>
            <Input label="Mandi Name" icon={Building2} value={form.application.name} error={errors.name} onChange={(event) => patchApplication({ name: event.target.value })} />
            <div className={`field ${errors.openingTime ? 'has-error' : ''}`}>
              <span className="field-label">
                <Clock size={16} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Opening Time
              </span>
              <div className="opening-time-grid">
                <Select
                  label="Hour"
                  placeholder="Hour"
                  value={form.application.openHour}
                  options={hourOptions}
                  onChange={(event) => patchApplication({ openHour: event.target.value })}
                />
                <Select
                  label="Minute"
                  placeholder="Min"
                  value={form.application.openMinute}
                  options={minuteOptions}
                  onChange={(event) => patchApplication({ openMinute: event.target.value })}
                />
                <Select
                  label="AM / PM"
                  placeholder="AM/PM"
                  value={form.application.openMeridiem}
                  options={meridiemOptions}
                  onChange={(event) => patchApplication({ openMeridiem: event.target.value })}
                />
              </div>
              {errors.openingTime && <p className="field-error">{errors.openingTime}</p>}
            </div>
            <Input label="Contact Number" icon={Phone} value={form.application.contact} error={errors.contact} onChange={(event) => patchApplication({ contact: event.target.value })} />
            <CropSelect
              id="mandi-crops"
              label="Crops Regularly Sold"
              mode="multiple"
              selected={form.application.regularCrops}
              location={form.location}
              error={errors.regularCrops}
              hint="Search, select, or choose Other. Remove a crop by tapping its chip."
              onChange={(regularCrops) => patchApplication({ regularCrops })}
            />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); setSubmitError(''); window.scrollTo(0, 0); }} submitLabel={editingId ? 'Update / Resubmit' : 'Submit'} submitError={submitError} />
        </>
      )}
    </MultiStepForm>
  );
}
