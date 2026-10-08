import { useState } from 'react';
import { Building2, Globe, Leaf, MapPin, Phone, Scale, Send, ShieldCheck, ShoppingCart, Truck, UserRound } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import OtpField from '../components/common/OtpField';
import FileUpload from '../components/common/FileUpload';
import Button from '../components/common/Button';
import { LocationFields } from '../components/layout/LocationSelector';
import { crops, quantityUnits } from '../data/crops';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { emptyLocation } from '../data/locations';
import { fileMeta, hasErrors, required, validateFile, validateMobile, validatePincode, validatePositive } from '../utils/validation';

export default function BuyCrop() {
  const { user } = useAuth();
  const { addBuyRequest } = usePortal();
  const [otpVerified, setOtpVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({
    applicantName: user ? `${user.firstName} ${user.lastName}` : '',
    contact: user?.mobile || '',
    otp: '',
    company: '',
    crop: '',
    quantity: '',
    unit: 'Quintals',
    companyDisplay: '',
    price: '',
    location: user?.location?.state ? user.location : { ...emptyLocation },
  });
  usePageMeta('Crop Buying | AgriPortal', 'Register crop requirements and connect with verified sellers.');

  function submit(event) {
    event.preventDefault();
    const next = {
      applicantName: required(form.applicantName),
      contact: validateMobile(form.contact),
      otp: otpVerified ? '' : 'Verify OTP before submitting',
      company: required(form.company),
      crop: required(form.crop),
      quantity: validatePositive(form.quantity, 'Quantity'),
      unit: required(form.unit),
      price: validatePositive(form.price, 'Budget'),
      companyDisplay: required(form.companyDisplay),
      file: validateFile(file),
      state: required(form.location.state),
      district: required(form.location.district),
      mandal: required(form.location.mandal),
      village: required(form.location.village),
      pincode: validatePincode(form.location.pincode),
    };
    setErrors(next);
    if (hasErrors(next)) return;
    const crop = crops.find((item) => item.id === form.crop);
    const record = addBuyRequest({
      userId: user.id,
      cropId: form.crop,
      crop: crop.name,
      quantity: Number(form.quantity),
      unit: form.unit,
      price: Number(form.price),
      verified: true,
      partyName: form.companyDisplay.trim(),
      firmName: form.company.trim(),
      contact: form.contact,
      location: form.location,
      date: new Date().toISOString(),
      document: fileMeta(file),
    });
    setDone(record);
  }

  if (done) {
    return (
      <FormShell title="Buying requirement submitted" subtitle="Matching sellers can be reviewed from your buyer dashboard.">
        <div className="stack">
          <p className="success-text">Request {done.id} for {done.quantity} {done.unit} of {done.crop} is saved.</p>
          <Button to="/buyer/dashboard">Buyer dashboard</Button>
          <Button to="/marketplace" variant="outline">Browse sellers</Button>
        </div>
      </FormShell>
    );
  }

  return (
    <FormShell
      variant="dark"
      icon={<ShoppingCart size={28} />}
      title="Crop Buying Options"
      subtitle="Register crop requirements and connect with verified sellers"
      badge={
        <span className="verify-badge">
          <ShieldCheck size={18} />
          <span>
            <strong>Verified Buyer</strong>
            Secure Agriculture Marketplace
          </span>
        </span>
      }
      features={[
        { title: 'Nationwide Marketplace', text: 'Connect with farmers across multiple states', icon: <Globe size={22} /> },
        { title: 'Fast Delivery', text: 'Quick transportation and crop logistics', icon: <Truck size={22} /> },
        { title: 'Verified Sellers', text: 'Trusted and government verified suppliers', icon: <ShieldCheck size={22} /> },
      ]}
    >
      <form className="stack" onSubmit={submit} noValidate>
        <Input label="Applicant Name" icon={UserRound} value={form.applicantName} error={errors.applicantName} onChange={(event) => setForm({ ...form, applicantName: event.target.value })} />
        <Input label="Contact Number" icon={Phone} inputMode="numeric" maxLength={10} value={form.contact} error={errors.contact} onChange={(event) => setForm({ ...form, contact: event.target.value.replace(/\D/g, '').slice(0, 10) })} />
        <OtpField value={form.otp} onChange={(otp) => setForm({ ...form, otp })} verified={otpVerified} onVerified={setOtpVerified} error={errors.otp} />
        <Input label="Company / Firm Name" icon={Building2} value={form.company} error={errors.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
        <Select label="Select Crop Type" icon={Leaf} value={form.crop} error={errors.crop} options={crops.map((crop) => ({ value: crop.id, label: crop.name }))} onChange={(event) => setForm({ ...form, crop: event.target.value })} />
        <h2 className="section-label">How Much Quantity You Need</h2>
        <div className="grid-2">
          <Input label="Enter in Digits" icon={Scale} inputMode="decimal" value={form.quantity} error={errors.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
          <Select label="Unit" value={form.unit} options={quantityUnits} error={errors.unit} onChange={(event) => setForm({ ...form, unit: event.target.value })} />
        </div>
        <Input label="Budget per quintal (₹)" inputMode="decimal" value={form.price} error={errors.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
        <h2 className="section-label">
          <MapPin size={18} /> Select Location
        </h2>
        <LocationFields value={form.location} errors={errors} idPrefix="buy" onChange={(location) => setForm({ ...form, location })} />
        <Input label="Enter Your Company Name" icon={Building2} value={form.companyDisplay} error={errors.companyDisplay} onChange={(event) => setForm({ ...form, companyDisplay: event.target.value })} />
        <FileUpload file={file} onChange={setFile} error={errors.file} />
        <Button type="submit" fullWidth icon={<Send size={18} />}>
          SUBMIT
        </Button>
      </form>
    </FormShell>
  );
}
