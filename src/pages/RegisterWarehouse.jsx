import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Building2, FileText, MapPin, Ruler, Scale, Thermometer, Warehouse } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import FileUpload from '../components/common/FileUpload';
import CropSelect from '../components/crops/CropSelect';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { storageTypes } from '../data/storage';
import { storageImageFor } from '../data/stateHubs';
import { formatCropName, OTHER_CROP_ID } from '../data/crops';
import { APPLICATION_PREFIXES } from '../data/applicationPrefixes';
import { emptyLocation, formLocation } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber, dashboardPath } from '../utils/formatters';
import { fileMeta, hasErrors, required, submitWarningMessage, validateFile, validateLocation, validateMobile, validatePositive } from '../utils/validation';

function suitableCropLabelsFromList(list = [], location = null) {
  return list
    .map((item) => {
      if (!item?.name && item?.id === OTHER_CROP_ID) return '';
      if (item.id && item.id !== OTHER_CROP_ID) return formatCropName(item.id, location) || item.name || '';
      return item.name || '';
    })
    .filter(Boolean)
    .join(', ');
}

function seedLocation(user) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  return { ...emptyLocation };
}

export default function RegisterWarehouse() {
  const { user } = useAuth();
  const { addWarehouse, updateWarehouse, warehouses = [] } = usePortal();
  const [params] = useSearchParams();
  const editId = params.get('edit');
  const [step, setStep] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [done, setDone] = useState(null);
  const [editingId, setEditingId] = useState('');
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
      squareFeet: '',
      available: '',
      temperature: '',
      googleLocation: '',
      suitableCrops: [],
    },
  });
  usePageMeta('Register Your Godown or Cold Storage | AgriPortal', 'Register a godown, warehouse, or cold storage facility.');

  useEffect(() => {
    if (!editId) return;
    const existing = warehouses.find((item) => item.id === editId);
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
        name: existing.name || '',
        type: existing.type || '',
        squareFeet: existing.squareFeet != null ? String(existing.squareFeet) : '',
        available: String(existing.available || '').replace(/[^\d.]/g, ''),
        temperature: existing.temperature || '',
        googleLocation: existing.googleLocation || '',
        suitableCrops: existing.suitableCropItems || [],
      },
    });
    setStep(2);
  }, [editId, warehouses, user]);

  const suitableCropList = (form.application.suitableCrops || []).filter((item) => item.name || (item.id && item.id !== OTHER_CROP_ID));
  const suitableCropLabels = suitableCropLabelsFromList(form.application.suitableCrops, form.location);

  const detailsReady = !required(form.application.name)
    && !required(form.application.type)
    && !required(form.application.squareFeet)
    && !validatePositive(form.application.available, 'Available capacity')
    && !required(form.application.temperature)
    && suitableCropList.length > 0
    && !required(form.application.googleLocation)
    && (editingId || !validateFile(file));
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
      type: required(form.application.type),
      squareFeet: required(form.application.squareFeet),
      available: validatePositive(form.application.available, 'Available capacity'),
      temperature: required(form.application.temperature),
      suitableCrops: suitableCropList.length ? '' : 'Select or enter at least one crop',
      googleLocation: required(form.application.googleLocation),
      file: editingId ? '' : validateFile(file),
      ...validateLocation(form.location),
    };
    setErrors(next);
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next));
      return;
    }
    setSubmitError('');
    const squareFeet = Number(form.application.squareFeet);
    const availableMt = Number(form.application.available);
    const payload = {
      userId: user.id,
      name: form.application.name.trim(),
      type: form.application.type,
      image: storageImageFor(form.application.type, Date.now()),
      location: form.location,
      capacity: `${availableMt} MT`,
      available: `${availableMt} MT`,
      squareFeet,
      temperature: form.application.temperature,
      contact: form.verification.mobile,
      googleLocation: form.application.googleLocation.trim(),
      suitableCrops: suitableCropLabels,
      suitableCropItems: form.application.suitableCrops,
      applicantName: form.verification.applicantName.trim(),
      applicationType: 'Warehouse / Cold Storage',
    };
    const record = editingId
      ? updateWarehouse(editingId, {
        ...payload,
        status: 'Updated',
        ...(file ? { document: fileMeta(file) } : {}),
      })
      : addWarehouse({
        id: applicationNumber(APPLICATION_PREFIXES.warehouse),
        ...payload,
        document: fileMeta(file),
      });
    setDone(record);
  }

  if (done) {
    return (
      <SuccessScreen
        image="/images/services/service-storage.jpg"
        title="Warehouse Registered Successfully"
        number={done.id}
        message="Your warehouse registration has been saved and is under verification."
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
            { label: 'Available space', value: form.application.squareFeet ? `${Number(form.application.squareFeet).toLocaleString('en-IN')} Sq. Ft.` : '' },
            { label: 'Available capacity', value: form.application.available ? `${form.application.available} MT` : '' },
            { label: 'Temperature', value: form.application.temperature },
            { label: 'Suitable crops', value: suitableCropLabels },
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
          <StepNavigation step={1} canContinue={form.verification.verified} onContinue={continueStep} submitError={step === 1 ? submitError : ''} />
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
              <Input
                label="Available space in square feet"
                icon={Ruler}
                inputMode="numeric"
                placeholder="e.g. 10000"
                value={form.application.squareFeet}
                error={errors.squareFeet}
                onChange={(event) => patchApplication({ squareFeet: event.target.value.replace(/[^\d]/g, '') })}
              />
              <Input
                label="Available capacity in (MT)"
                icon={Scale}
                inputMode="decimal"
                placeholder="e.g. 1200"
                value={form.application.available}
                error={errors.available}
                onChange={(event) => patchApplication({ available: event.target.value })}
              />
            </div>
            <Input
              label="Temperature"
              icon={Thermometer}
              placeholder="e.g. 2°C to 8°C or Ambient"
              value={form.application.temperature}
              error={errors.temperature}
              hint="Enter the storage temperature range manually."
              onChange={(event) => patchApplication({ temperature: event.target.value })}
            />
            <Input label="Google Location" icon={MapPin} placeholder="Place name or map description" value={form.application.googleLocation} error={errors.googleLocation} onChange={(event) => patchApplication({ googleLocation: event.target.value })} />
            <CropSelect
              id="warehouse-crops"
              label="Suitable for crop list"
              mode="multiple"
              selected={form.application.suitableCrops}
              location={form.location}
              error={errors.suitableCrops}
              hint="Search, select, or choose Other. Remove a crop by tapping its chip."
              onChange={(suitableCrops) => patchApplication({ suitableCrops })}
            />
            <FileUpload label="Warehouse Registration Document" file={file} onChange={setFile} error={errors.file} />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); setSubmitError(''); window.scrollTo(0, 0); }} submitLabel={editingId ? 'Update / Resubmit' : 'Submit'} submitError={submitError} />
        </>
      )}
    </MultiStepForm>
  );
}
