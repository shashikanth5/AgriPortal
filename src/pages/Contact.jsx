import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';
import { hasErrors, required, validateEmail, validateMobile } from '../utils/validation';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ name: '', mobile: '', email: '', subject: '', message: '' });
  usePageMeta('Contact Us | AgriPortal', 'Contact the AgriPortal helpline, email, and Hyderabad office.');

  function submit(event) {
    event.preventDefault();
    const next = {
      name: required(form.name),
      mobile: validateMobile(form.mobile),
      email: validateEmail(form.email),
      subject: required(form.subject),
      message: required(form.message),
    };
    setErrors(next);
    if (hasErrors(next)) return;
    setSent(true);
  }

  return (
    <div className="soft-page">
      <div className="wrap contact-layout">
        <section className="surface-card stack">
          <h1>Contact Us</h1>
          {sent ? (
            <p className="success-text">Message noted in this session. No email was delivered from the prototype.</p>
          ) : (
            <form className="stack" onSubmit={submit} noValidate>
              <Input label="Name" value={form.name} error={errors.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              <Input label="Mobile" inputMode="numeric" maxLength={10} value={form.mobile} error={errors.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value.replace(/\D/g, '').slice(0, 10) })} />
              <Input label="Email" type="email" value={form.email} error={errors.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
              <Input label="Subject" value={form.subject} error={errors.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} />
              <Input label="Message" multiline rows={5} value={form.message} error={errors.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
              <Button type="submit">Send message</Button>
            </form>
          )}
        </section>
        <aside className="stack">
          <section className="surface-card stack">
            <h2>Helpline</h2>
            <p><Phone size={16} /> +91 9876543210</p>
            <p><Mail size={16} /> support@agriportal.com</p>
            <p><MapPin size={16} /> Agriculture Services Desk, Hyderabad, Telangana, India</p>
          </section>
          <section className="map-frame">
            <iframe
              title="Hyderabad office map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=78.45%2C17.36%2C78.55%2C17.45&layer=mapnik&marker=17.385%2C78.4867"
              loading="lazy"
            />
          </section>
        </aside>
      </div>
    </div>
  );
}
