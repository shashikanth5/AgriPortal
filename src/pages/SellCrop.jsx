import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Building2, FileText, Leaf, MapPin, Scale, Warehouse } from 'lucide-react';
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
import { OTHER_CROP_ID, quantityUnits, resolveCropLabel } from '../data/crops';
import { APPLICATION_PREFIXES } from '../data/applicationPrefixes';
import { emptyLocation, formLocation } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber } from '../utils/formatters';
import { fileMeta, hasErrors, required, submitWarningMessage, validateFile, validateLocation, validateMobile, validatePositive } from '../utils/validation';

function seedLocation(user) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  return { ...emptyLocation };
}

export default function SellCrop() {
  const { user } = useAuth();
  const { addSellListing, updateSellListing, sellListings = [] } = usePortal();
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
      company: '',
      crop: '',
      customCrop: '',
      quantity: '',
      unit: 'Quintals',
      warehouse: '',
      googleLocation: '',
      price: '',
      description: '',
    },
  });
  usePageMeta('Crop Seller (For Traders Only) | AgriPortal', 'Register a crop for sale and connect with verified buyers.');

  useEffect(() => {
    if (!editId) return;
    const existing = sellListings.find((item) => item.id === editId);
    if (!existing) return;
    setEditingId(existing.id);
    setForm({
      verification: {
        applicantName: existing.applicantName || user?.firstName || '',
        mobile: existing.contact || user?.mobile || '',
        otp: '',
        verified: true,
      },
      location: formLocation(existing.location),
      application: {
        company: existing.partyName || '',
        crop: existing.cropId || '',
        customCrop: existing.cropId === OTHER_CROP_ID ? (existing.crop || '') : '',
        quantity: existing.quantity != null ? String(existing.quantity) : '',
        unit: existing.unit || 'Quintals',
        warehouse: existing.warehouse || '',
        googleLocation: existing.googleLocation || '',
        price: existing.price != null ? String(existing.price) : '',
        description: existing.description || '',
      },
    });
    setStep(2);
  }, [editId, sellListings, user]);

  const cropName = useMemo(
    () => resolveCropLabel({
      cropId: form.application.crop,
      customName: form.application.customCrop,
      cropName: form.application.customCrop,
    }, form.location),
    [form.application.crop, form.application.customCrop, form.location],
  );
  const cropMissing = !form.application.crop
    || (form.application.crop === OTHER_CROP_ID && !form.application.customCrop.trim());
  const detailsReady = !required(form.application.company)
    && !cropMissing
    && !validatePositive(form.application.quantity, 'Quantity')
    && !required(form.application.unit)
    && !required(form.application.warehouse)
    && !required(form.application.googleLocation)
    && !validatePositive(form.application.price, 'Price')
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
      company: required(form.application.company),
      crop: cropMissing
        ? (form.application.crop === OTHER_CROP_ID ? 'Enter the crop name' : 'Select a crop')
        : '',
      quantity: validatePositive(form.application.quantity, 'Quantity'),
      unit: required(form.application.unit),
      warehouse: required(form.application.warehouse),
      googleLocation: required(form.application.googleLocation),
      price: validatePositive(form.application.price, 'Price'),
      file: editingId ? '' : validateFile(file),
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
      cropId: form.application.crop,
      crop: cropName,
      quantity: Number(form.application.quantity),
      unit: form.application.unit,
      price: Number(form.application.price),
      verified: true,
      partyName: form.application.company.trim(),
      applicantName: form.verification.applicantName.trim(),
      contact: form.verification.mobile,
      location: form.location,
      date: new Date().toISOString(),
      warehouse: form.application.warehouse.trim(),
      googleLocation: form.application.googleLocation.trim(),
      description: form.application.description.trim(),
      applicationType: 'Crop Selling',
    };
    const record = editingId
      ? updateSellListing(editingId, {
        ...payload,
        status: 'Updated',
        ...(file ? { document: fileMeta(file) } : {}),
      })
      : addSellListing({
        id: applicationNumber(APPLICATION_PREFIXES.selling),
        ...payload,
        document: fileMeta(file),
      });
    setDone(record);
  }

  if (done) {
    return (
      <SuccessScreen
        image="/images/services/service-selling.jpg"
        number={done.id}
        viewTo="/marketplace"
        viewLabel="View Listing"
        dashboardTo="/seller/dashboard"
      />
    );
  }

  const summary = (
    <ApplicationSummary
      title="Seller Application Summary"
      status={ready ? 'Ready to Submit' : 'Details incomplete'}
      sections={[
        {
          icon: BadgeCheck,
          title: 'Verification',
          rows: [
            { label: 'Seller Name', value: form.verification.applicantName },
            { label: 'Seller', value: form.verification.verified ? 'Verified' : 'Not verified' },
          ],
        },
        { icon: Building2, title: 'Company', rows: [{ label: 'Firm', value: form.application.company }] },
        {
          icon: Leaf,
          title: 'Crop',
          rows: [
            { label: 'Crop', value: cropName },
            { label: 'Quantity', value: form.application.quantity ? `${form.application.quantity} ${form.application.unit}` : '' },
            { label: 'Price', value: form.application.price ? `₹${form.application.price} / quintal` : '' },
          ],
        },
        { icon: Warehouse, title: 'Warehouse', rows: [{ label: 'Storage', value: form.application.warehouse }, { label: 'Google Location', value: form.application.googleLocation }] },
        { icon: FileText, title: 'Description', rows: [{ label: 'Details', value: form.application.description }] },
        { icon: MapPin, title: 'Location', rows: locationSummaryRows(form.location) },
        { icon: FileText, title: 'Document', rows: [{ label: 'Registration', value: file?.name || '' }] },
      ]}
    />
  );

  return (
    <MultiStepForm
      step={step}
      image="/images/services/service-selling.jpg"
      title="Crop Seller (For Traders Only)"
      subtitle="Register your crop and connect with buyers"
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
            title="Location & Selling Details"
            value={form.location}
            errors={errors}
            idPrefix="sell"
            onChange={(next) => setForm((current) => ({ ...current, location: next }))}
          >
            <h3 className="section-label"><Scale size={18} /> Selling Details</h3>
            <Input label="Company / Firm Name" icon={Building2} value={form.application.company} error={errors.company} onChange={(event) => patchApplication({ company: event.target.value })} />
            <CropSelect
              id="sell-crop"
              label="Select Crop"
              value={form.application.crop}
              customName={form.application.customCrop}
              location={form.location}
              error={errors.crop}
              onChange={({ id }) => patchApplication({
                crop: id,
                customCrop: id === OTHER_CROP_ID ? form.application.customCrop : '',
              })}
              onCustomNameChange={(customCrop) => patchApplication({ customCrop })}
            />
            <div className="grid-2">
              <Input label="Volume / Weight" icon={Scale} inputMode="decimal" value={form.application.quantity} error={errors.quantity} onChange={(event) => patchApplication({ quantity: event.target.value })} />
              <Select label="Unit" value={form.application.unit} error={errors.unit} options={quantityUnits} onChange={(event) => patchApplication({ unit: event.target.value })} />
            </div>
            <Input label="Expected price per quintal (₹)" inputMode="decimal" value={form.application.price} error={errors.price} onChange={(event) => patchApplication({ price: event.target.value })} />
            <Input label="Warehouse (Where you stored your crop)/ Cold storage" icon={Warehouse} value={form.application.warehouse} error={errors.warehouse} onChange={(event) => patchApplication({ warehouse: event.target.value })} />
            <Input label="Google Location" icon={MapPin} placeholder="Place name or map description" value={form.application.googleLocation} error={errors.googleLocation} onChange={(event) => patchApplication({ googleLocation: event.target.value })} />
            <Input
              label="Description"
              multiline
              rows={3}
              placeholder="Describe packing, storage, or quality"
              value={form.application.description}
              hint="Example: The crop is packed in 75 kg bags and stored in cold storage."
              onChange={(event) => patchApplication({ description: event.target.value })}
            />
            <FileUpload label="Company Registration Document" file={file} onChange={setFile} error={errors.file} />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); setSubmitError(''); window.scrollTo(0, 0); }} submitLabel={editingId ? 'Update / Resubmit' : 'Submit'} submitError={submitError} />
        </>
      )}
    </MultiStepForm>
  );
}
