import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import SubmitConfirmation from '../components/forms/SubmitConfirmation';
import { usePageMeta } from '../utils/usePageMeta';
import { hasErrors, required, submitWarningMessage, validateEmail, validateMobile } from '../utils/validation';

const emptyForm = { name: '', mobile: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState(emptyForm);
  usePageMeta('Contact Us | AgriPortal', 'Contact the AgriPortal helpline, email, and Hyderabad office.');

  function update(partial) {
    setForm((current) => ({ ...current, ...partial }));
  }

  function submit(event) {
    event.preventDefault();
    if (!confirmed) {
      setSubmitError('Please tick the confirmation checkbox before submitting.');
      return;
    }
    const next = {
      name: required(form.name),
      mobile: validateMobile(form.mobile),
      email: validateEmail(form.email),
      subject: required(form.subject),
      message: required(form.message),
    };
    setErrors(next);
    if (hasErrors(next)) {
      setSubmitError(submitWarningMessage(next));
      return;
    }
    setSubmitError('');
    setSent(true);
  }

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/fields.jpg")' }}>
      <div className="wrap contact-page">
        <header className="page-head">
          <div>
            <h1>Contact Us</h1>
            <p>Ask about crop cultivation, marketplace listings, mandis, or storage. This desk is part of the prototype.</p>
          </div>
        </header>

        <div className="contact-channels">
          <a className="contact-channel" href="tel:+919876543210">
            <span aria-hidden="true"><Phone size={20} /></span>
            <h2>Helpline</h2>
            <strong>+91 9876543210</strong>
            <p>9:00 AM to 6:00 PM</p>
          </a>
          <a className="contact-channel" href="mailto:support@agriportal.com">
            <span aria-hidden="true"><Mail size={20} /></span>
            <h2>Email</h2>
            <strong>support@agriportal.com</strong>
            <p>Replies are not sent from this prototype</p>
          </a>
          <div className="contact-channel">
            <span aria-hidden="true"><MapPin size={20} /></span>
            <h2>Office</h2>
            <strong>Hyderabad, Telangana</strong>
            <p>Agriculture Services Desk, India</p>
          </div>
        </div>

        <div className="contact-layout">
          <section className="surface-card contact-form">
            {sent ? (
              <div className="contact-success">
                <CheckCircle2 size={40} />
                <h2>Message noted</h2>
                <p>Your message stays in this browser session. No email was delivered.</p>
                <Button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setConfirmed(false);
                    setForm(emptyForm);
                    setErrors({});
                    setSubmitError('');
                  }}
                >
                  Write another message
                </Button>
              </div>
            ) : (
              <>
                <div>
                  <h2>Send a message</h2>
                  <p className="contact-note">Tell us what you need. The form checks your details before it is saved on this device.</p>
                </div>
                <form className="contact-fields" onSubmit={submit} noValidate>
                  <Input label="Name" value={form.name} error={errors.name} onChange={(event) => update({ name: event.target.value })} />
                  <Input
                    label="Mobile"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.mobile}
                    error={errors.mobile}
                    onChange={(event) => update({ mobile: event.target.value.replace(/\D/g, '').slice(0, 10) })}
                  />
                  <Input label="Email" type="email" value={form.email} error={errors.email} onChange={(event) => update({ email: event.target.value })} />
                  <Input label="Subject" value={form.subject} error={errors.subject} onChange={(event) => update({ subject: event.target.value })} />
                  <Input className="is-wide" label="Message" multiline rows={5} value={form.message} error={errors.message} onChange={(event) => update({ message: event.target.value })} />
                  <div className="is-wide submit-block">
                    <SubmitConfirmation
                      id="contact-submit-confirm"
                      confirmed={confirmed}
                      error={submitError}
                      onChange={(next) => {
                        setConfirmed(next);
                        if (next) setSubmitError('');
                      }}
                    />
                    <Button type="submit">Send message</Button>
                  </div>
                </form>
              </>
            )}
          </section>

          <aside className="contact-aside">
            <section className="map-frame">
              <iframe
                title="Hyderabad office map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=78.45%2C17.36%2C78.55%2C17.45&layer=mapnik&marker=17.385%2C78.4867"
                loading="lazy"
              />
            </section>
            <section className="surface-card contact-office">
              <h2>Visit the desk</h2>
              <p><MapPin size={16} /> Agriculture Services Desk, Hyderabad, Telangana, India</p>
              <p><Clock size={16} /> Monday to Saturday, 9:00 AM to 6:00 PM</p>
              <p><Phone size={16} /> +91 9876543210</p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
