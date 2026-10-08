import { useState } from 'react';
import { Building2, Leaf, MapPin, Phone, Scale, Send, ShieldCheck, UserRound, Warehouse, Zap, Lock } from 'lucide-react';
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
import { fileMeta, hasErrors, required, validateFile, validateMobile, validatePincode, validatePositive } from '../utils/validation';

export default function SellCrop() {
  const { user } = useAuth();
  const { addSellListing } = usePortal();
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
    warehouse: '',
    googleLocation: '',
    price: '',
    location: user?.location?.state ? user.location : { state: '', district: '', mandal: '', village: '', pincode: '' },
  });
  usePageMeta('Crop Selling | AgriPortal', 'Register a crop for sale and connect with verified buyers.');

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
      warehouse: required(form.warehouse),
      googleLocation: required(form.googleLocation),
      price: validatePositive(form.price, 'Price'),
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
    const record = addSellListing({
      userId: user.id,
      cropId: form.crop,
      crop: crop.name,
      quantity: Number(form.quantity),
      unit: form.unit,
      price: Number(form.price),
      verified: true,
      partyName: form.company.trim(),
      contact: form.contact,
      location: form.location,
      date: new Date().toISOString(),
      warehouse: form.warehouse.trim(),
      googleLocation: form.googleLocation.trim(),
      document: fileMeta(file),
    });
    setDone(record);
  }

  if (done) {
    return (
      <FormShell title="Crop listed for sale" subtitle="Buyers can see this listing in the marketplace on this device.">
        <div className="stack">
          <p className="success-text">Listing {done.id} for {done.crop} is saved.</p>
          <Button to="/seller/dashboard">Seller dashboard</Button>
          <Button to="/marketplace" variant="outline">Open marketplace</Button>
        </div>
      </FormShell>
    );
  }

  return (
    <FormShell
      variant="banner"
      icon={<Leaf size={28} />}
      title="Crop Selling Options"
      subtitle="Register your crops and connect with buyers officially"
      badge={
        <span className="verify-badge">
          <ShieldCheck size={18} />
          <span>
            <strong>Verified Seller</strong>
            Trusted Agriculture Network
          </span>
        </span>
      }
      features={[
        { title: 'Verified Marketplace', text: 'Trusted buyers and sellers platform', icon: <ShieldCheck size={22} /> },
        { title: 'Fast Processing', text: 'Quick crop registration and approvals', icon: <Zap size={22} /> },
        { title: 'Secure Storage', text: 'Safe document and crop management', icon: <Lock size={22} /> },
      ]}
    >
      <form className="stack" onSubmit={submit} noValidate>
        <Input label="Applicant Name" icon={UserRound} value={form.applicantName} error={errors.applicantName} onChange={(event) => setForm({ ...form, applicantName: event.target.value })} />
        <Input label="Contact Number" icon={Phone} inputMode="numeric" maxLength={10} value={form.contact} error={errors.contact} onChange={(event) => setForm({ ...form, contact: event.target.value.replace(/\D/g, '').slice(0, 10) })} />
        <OtpField value={form.otp} onChange={(otp) => setForm({ ...form, otp })} verified={otpVerified} onVerified={setOtpVerified} error={errors.otp} />
        <Input label="Company / Firm Name" icon={Building2} value={form.company} error={errors.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
        <Select label="Select Crop Type" icon={Leaf} value={form.crop} error={errors.crop} options={crops.map((crop) => ({ value: crop.id, label: crop.name }))} onChange={(event) => setForm({ ...form, crop: event.target.value })} />
        <div className="grid-2">
          <Input label="Volume / Weight" icon={Scale} inputMode="decimal" value={form.quantity} error={errors.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
          <Select label="Unit" value={form.unit} error={errors.unit} options={quantityUnits} onChange={(event) => setForm({ ...form, unit: event.target.value })} />
        </div>
        <Input label="Expected price per quintal (₹)" inputMode="decimal" value={form.price} error={errors.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
        <FileUpload file={file} onChange={setFile} error={errors.file} />
        <Input label="Warehouse / Cold Storage Name" icon={Warehouse} value={form.warehouse} error={errors.warehouse} onChange={(event) => setForm({ ...form, warehouse: event.target.value })} />
        <Input label="Google Location" icon={MapPin} placeholder="Place name or map description" value={form.googleLocation} error={errors.googleLocation} onChange={(event) => setForm({ ...form, googleLocation: event.target.value })} />
        <LocationFields value={form.location} errors={errors} idPrefix="sell" onChange={(location) => setForm({ ...form, location })} />
        <Button type="submit" fullWidth icon={<Send size={18} />}>
          Submit
        </Button>
      </form>
    </FormShell>
  );
}
