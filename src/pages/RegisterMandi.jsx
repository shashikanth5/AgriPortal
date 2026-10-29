import { useState } from 'react';
import { BadgeCheck, Building2, Clock, Leaf, MapPin, Phone, Store } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { emptyLocation, formLocation } from '../data/locations';
import { mandiImageFor } from '../data/stateHubs';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber, dashboardPath } from '../utils/formatters';
import { hasErrors, required, validateLocation, validateMobile } from '../utils/validation';

const statusOptions = ['Open', 'Auction', 'Closed'];

function seedLocation(user) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  return { ...emptyLocation };
}

function parseCrops(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((name) => ({ name }));
}

export default function RegisterMandi() {
  const { user } = useAuth();
  const { addMandi } = usePortal();
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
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
      openingTime: '',
      status: 'Open',
      contact: '',
      regularCrops: '',
      distanceKm: '',
    },
  });
  usePageMeta('Add Mandi | AgriPortal', 'Register a market yard with opening time and crops regularly sold.');

  const detailsReady = !required(form.application.name)
    && !required(form.application.openingTime)
    && !required(form.application.status)
    && !required(form.application.contact)
    && !required(form.application.regularCrops);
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
    if (hasErrors(next)) return;
    setErrors({});
    setStep(2);
    window.scrollTo(0, 0);
  }

  function submit(event) {
    event.preventDefault();
    const next = {
      name: required(form.application.name),
      openingTime: required(form.application.openingTime),
      status: required(form.application.status),
      contact: required(form.application.contact),
      regularCrops: required(form.application.regularCrops),
      ...validateLocation(form.location),
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const number = applicationNumber('MND');
    const distance = Number(form.application.distanceKm);
    const record = addMandi({
      id: number,
      userId: user.id,
      name: form.application.name.trim(),
      image: mandiImageFor(Date.now()),
      location: form.location,
      openingTime: form.application.openingTime.trim(),
      status: form.application.status,
      contact: form.application.contact.trim(),
      distanceKm: Number.isFinite(distance) && distance > 0 ? distance : null,
      crops: parseCrops(form.application.regularCrops),
      applicantName: form.verification.applicantName.trim(),
    });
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
            { label: 'Opens', value: form.application.openingTime },
            { label: 'Status', value: form.application.status },
            { label: 'Contact', value: form.application.contact },
            { label: 'Crops regularly sold', value: form.application.regularCrops },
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
          <StepNavigation step={1} canContinue={form.verification.verified} onContinue={continueStep} />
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
            <div className="grid-2">
              <Input label="Opening Time" icon={Clock} placeholder="e.g. 6:00 AM" value={form.application.openingTime} error={errors.openingTime} onChange={(event) => patchApplication({ openingTime: event.target.value })} />
              <Select label="Status" value={form.application.status} error={errors.status} options={statusOptions} onChange={(event) => patchApplication({ status: event.target.value })} />
            </div>
            <Input label="Contact Number" icon={Phone} value={form.application.contact} error={errors.contact} onChange={(event) => patchApplication({ contact: event.target.value })} />
            <Input
              label="Crops Regularly Sold"
              icon={Leaf}
              placeholder="e.g. Paddy, Cotton, Maize"
              value={form.application.regularCrops}
              error={errors.regularCrops}
              hint="List crops sold in this market, separated by commas."
              onChange={(event) => patchApplication({ regularCrops: event.target.value })}
            />
            <Input
              label="Distance (km)"
              icon={MapPin}
              inputMode="decimal"
              placeholder="Optional"
              value={form.application.distanceKm}
              onChange={(event) => patchApplication({ distanceKm: event.target.value })}
            />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); window.scrollTo(0, 0); }} submitLabel="Submit" />
        </>
      )}
    </MultiStepForm>
  );
}
