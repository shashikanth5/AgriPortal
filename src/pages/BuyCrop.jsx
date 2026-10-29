import { useState } from 'react';
import { BadgeCheck, Building2, FileText, Leaf, MapPin, Scale } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import SearchSelect from '../components/common/SearchSelect';
import FileUpload from '../components/common/FileUpload';
import MultiStepForm from '../components/forms/MultiStepForm';
import VerificationStep from '../components/forms/VerificationStep';
import LocationDetailsStep from '../components/forms/LocationDetailsStep';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import StepNavigation from '../components/forms/StepNavigation';
import SuccessScreen from '../components/forms/SuccessScreen';
import { crops, formatCropName, quantityUnits } from '../data/crops';
import { emptyLocation, formLocation } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { applicationNumber } from '../utils/formatters';
import { fileMeta, hasErrors, required, validateFile, validateLocation, validateMobile, validatePositive } from '../utils/validation';

function seedLocation(user) {
  if (user?.location?.stateId || user?.location?.stateName || user?.location?.state) return formLocation(user.location);
  return { ...emptyLocation };
}

export default function BuyCrop() {
  const { user } = useAuth();
  const { addBuyRequest } = usePortal();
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
      company: '',
      crop: '',
      quantity: '',
      unit: 'Quintals',
      price: '',
    },
  });
  usePageMeta('Crop Buying for Traders | AgriPortal', 'Register crop requirements and connect with verified sellers.');

  const cropName = formatCropName(crops.find((item) => item.id === form.application.crop), form.location);
  const detailsReady = !required(form.application.company)
    && !required(form.application.crop)
    && !validatePositive(form.application.quantity, 'Quantity')
    && !required(form.application.unit)
    && !validatePositive(form.application.price, 'Budget')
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
      company: required(form.application.company),
      crop: required(form.application.crop),
      quantity: validatePositive(form.application.quantity, 'Quantity'),
      unit: required(form.application.unit),
      price: validatePositive(form.application.price, 'Budget'),
      file: validateFile(file),
      ...validateLocation(form.location),
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const number = applicationNumber('BYR');
    const record = addBuyRequest({
      id: number,
      userId: user.id,
      cropId: form.application.crop,
      crop: crops.find((item) => item.id === form.application.crop)?.name || cropName,
      quantity: Number(form.application.quantity),
      unit: form.application.unit,
      price: Number(form.application.price),
      verified: true,
      partyName: form.application.company.trim(),
      firmName: form.application.company.trim(),
      contact: form.verification.mobile,
      location: form.location,
      date: new Date().toISOString(),
      document: fileMeta(file),
    });
    setDone(record);
  }

  if (done) {
    return (
      <SuccessScreen
        image="/images/services/service-buying.jpg"
        number={done.id}
        message="Your buying requirement has been submitted successfully and is pending verification."
        viewTo="/buyer/dashboard"
        dashboardTo="/buyer/dashboard"
      />
    );
  }

  const summary = (
    <ApplicationSummary
      title="Buyer Requirement Summary"
      statusLabel="Request Status"
      status={ready ? 'Ready to Submit' : 'Details incomplete'}
      sections={[
        {
          icon: BadgeCheck,
          title: 'Verification',
          rows: [
            { label: 'Buyer Name', value: form.verification.applicantName },
            { label: 'Buyer', value: form.verification.verified ? 'Verified' : 'Not verified' },
          ],
        },
        { icon: Building2, title: 'Company', rows: [{ label: 'Firm', value: form.application.company }] },
        {
          icon: Leaf,
          title: 'Requirement',
          rows: [
            { label: 'Required Crop', value: cropName },
            { label: 'Required Quantity', value: form.application.quantity ? `${form.application.quantity} ${form.application.unit}` : '' },
            { label: 'Budget', value: form.application.price ? `₹${form.application.price} / quintal` : '' },
          ],
        },
        { icon: MapPin, title: 'Location', rows: locationSummaryRows(form.location) },
        { icon: FileText, title: 'Company Document', rows: [{ label: 'Registration', value: file?.name || '' }] },
      ]}
    />
  );

  return (
    <MultiStepForm
      step={step}
      image="/images/services/service-buying.jpg"
      title="Crop Buying for Traders"
      subtitle="Register what you need and connect with sellers"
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
            title="Location & Buying Requirements"
            value={form.location}
            errors={errors}
            idPrefix="buy"
            onChange={(next) => setForm((current) => ({ ...current, location: next }))}
          >
            <h3 className="section-label"><Building2 size={18} /> Buyer Details</h3>
            <Input label="Company / Firm Name" icon={Building2} value={form.application.company} error={errors.company} onChange={(event) => patchApplication({ company: event.target.value })} />
            <SearchSelect
              id="buy-crop"
              label="Select Crop"
              placeholder="Type or select a crop"
              value={form.application.crop}
              selectedLabel={cropName}
              error={errors.crop}
              options={crops.map((crop) => ({ id: crop.id, label: formatCropName(crop, form.location) }))}
              onChange={(item) => patchApplication({ crop: item?.id || '' })}
            />
            <div className="grid-2">
              <Input label="Required Quantity" icon={Scale} inputMode="decimal" value={form.application.quantity} error={errors.quantity} onChange={(event) => patchApplication({ quantity: event.target.value })} />
              <Select label="Unit" value={form.application.unit} error={errors.unit} options={quantityUnits} onChange={(event) => patchApplication({ unit: event.target.value })} />
            </div>
            <Input label="Budget per quintal (₹)" inputMode="decimal" value={form.application.price} error={errors.price} onChange={(event) => patchApplication({ price: event.target.value })} />
            <FileUpload label="Company Registration Document" file={file} onChange={setFile} error={errors.file} />
          </LocationDetailsStep>
          <StepNavigation step={2} onBack={() => { setStep(1); window.scrollTo(0, 0); }} submitLabel="Submit" />
        </>
      )}
    </MultiStepForm>
  );
}
