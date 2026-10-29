import { useState } from 'react';
import { BadgeCheck, Building2, FileText, Leaf, MapPin, Thermometer, Warehouse } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import FileUpload from '../components/common/FileUpload';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { availabilityOptions, storageTypes } from '../data/storage';
import { storageImageFor } from '../data/stateHubs';
import { emptyLocation, formLocation } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber, dashboardPath } from '../utils/formatters';
import { fileMeta, hasErrors, required, validateFile, validateLocation, validateMobile, validatePositive } from '../utils/validation';

function seedLocation(user) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  return { ...emptyLocation };
}

function capacityError(available, total) {
  const availableError = validatePositive(available, 'Available capacity');
  const totalError = validatePositive(total, 'Capacity');
  if (availableError || totalError) return availableError;
  if (Number(available) > Number(total)) return 'Available capacity cannot be more than total capacity';
  return '';
}

export default function RegisterWarehouse() {
  const { user } = useAuth();
  const { addWarehouse } = usePortal();
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [file, setFile] = useState(null);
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
      type: '',
      capacity: '',
      available: '',
      temperature: '',
      availability: '',
      googleLocation: '',
      suitableCrops: '',
    },
  });
  usePageMeta('Register your godowns and cold storage | AgriPortal', 'Register a godown, warehouse, or cold storage facility.');

  const detailsReady = !required(form.application.name)
    && !required(form.application.type)
    && !validatePositive(form.application.capacity, 'Capacity')
    && !capacityError(form.application.available, form.application.capacity)
    && !required(form.application.temperature)
    && !required(form.application.availability)
    && !required(form.application.googleLocation)
    && !validateFile(file);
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
      type: required(form.application.type),
      capacity: validatePositive(form.application.capacity, 'Capacity'),
      available: capacityError(form.application.available, form.application.capacity),
      temperature: required(form.application.temperature),
      availability: required(form.application.availability),
      googleLocation: required(form.application.googleLocation),
      file: validateFile(file),
      ...validateLocation(form.location),
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const number = applicationNumber('WHR');
    const record = addWarehouse({
      id: number,
      userId: user.id,
      name: form.application.name.trim(),
      type: form.application.type,
      image: storageImageFor(form.application.type, Date.now()),
      location: form.location,
      capacity: `${form.application.capacity} MT`,
      available: `${form.application.available} MT`,
      temperature: form.application.temperature.trim(),
      contact: form.verification.mobile,
      availability: form.application.availability,
      googleLocation: form.application.googleLocation.trim(),
      suitableCrops: form.application.suitableCrops.trim(),
      document: fileMeta(file),
      applicantName: form.verification.applicantName.trim(),
    });
    setDone(record);
  }

  if (done) {
    return (
      <SuccessScreen
        image="/images/services/service-storage.jpg"
        title="Warehouse Registered Successfully"
        number={done.id}
        message="Your warehouse registration has been saved and is pending verification."
        viewTo="/storage"
        viewLabel="View Warehouses"
        dashboardTo={dashboardPath()}
      />
    );
  }

  const summary = (
    <ApplicationSummary
      title="Warehouse Registration Summary"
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
          icon: Warehouse,
          title: 'Facility',
          rows: [
            { label: 'Name', value: form.application.name },
            { label: 'Type', value: form.application.type },
            { label: 'Capacity', value: form.application.capacity ? `${form.application.capacity} MT` : '' },
            { label: 'Available', value: form.application.available ? `${form.application.available} MT` : '' },
            { label: 'Status', value: form.application.availability },
            { label: 'Suitable crops', value: form.application.suitableCrops },
          ],
        },
        { icon: MapPin, title: 'Location', rows: locationSummaryRows(form.location) },
        { icon: FileText, title: 'Document', rows: [{ label: 'Registration', value: file?.name || '' }] },
      ]}
    />
  );

  return (
    <MultiStepForm
      step={step}
      image="/images/services/service-storage.jpg"
      title="Register your godowns and cold storage"
      subtitle="Register a godown, warehouse, or cold storage facility"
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
            title="Location & Warehouse Details"
            value={form.location}
            errors={errors}
            idPrefix="warehouse"
            onChange={(next) => setForm((current) => ({ ...current, location: next }))}
          >
            <h3 className="section-label"><Warehouse size={18} /> Warehouse Details</h3>
            <Input label="Warehouse Name" icon={Building2} value={form.application.name} error={errors.name} onChange={(event) => patchApplication({ name: event.target.value })} />
            <Select label="Type" icon={Warehouse} value={form.application.type} error={errors.type} options={storageTypes} onChange={(event) => patchApplication({ type: event.target.value })} />
            <div className="grid-2">
              <Input label="Total capacity (MT)" inputMode="decimal" value={form.application.capacity} error={errors.capacity} onChange={(event) => patchApplication({ capacity: event.target.value })} />
              <Input label="Available capacity (MT)" inputMode="decimal" value={form.application.available} error={errors.available} onChange={(event) => patchApplication({ available: event.target.value })} />
            </div>
            <div className="grid-2">
              <Input label="Temperature" icon={Thermometer} placeholder="2°C to 8°C or Ambient" value={form.application.temperature} error={errors.temperature} onChange={(event) => patchApplication({ temperature: event.target.value })} />
              <Select label="Availability" value={form.application.availability} error={errors.availability} options={availabilityOptions} onChange={(event) => patchApplication({ availability: event.target.value })} />
            </div>
            <Input label="Google Location" icon={MapPin} placeholder="Place name or map description" value={form.application.googleLocation} error={errors.googleLocation} onChange={(event) => patchApplication({ googleLocation: event.target.value })} />
            <Input
              label="Suitable for Which Crops"
              icon={Leaf}
              placeholder="e.g. Paddy, Cotton, Chilli"
              value={form.application.suitableCrops}
              hint="Optional. List crops this facility can store."
              onChange={(event) => patchApplication({ suitableCrops: event.target.value })}
            />
            <FileUpload label="Warehouse Registration Document" file={file} onChange={setFile} error={errors.file} />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); window.scrollTo(0, 0); }} submitLabel="Submit" />
        </>
      )}
    </MultiStepForm>
  );
}
