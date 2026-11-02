import { BadgeCheck } from 'lucide-react';
import Button from '../common/Button';

export default function SuccessScreen({
  title = 'Application Submitted Successfully',
  number,
  message = 'Your application has been submitted successfully and is under verification.',
  smsNote = 'Application summary details will be sent to your registered mobile number.',
  note = 'Saved on this device. This prototype does not send the application to a government office.',
  viewTo,
  viewLabel = 'View Application',
  dashboardTo,
  image = '/images/fields.jpg',
}) {
  return (
    <div className="soft-page form-scene" style={{ '--form-photo': `url("${image}")` }}>
      <div className="form-page">
        <section className="success-panel">
          <span className="success-mark" aria-hidden="true">
            <BadgeCheck size={88} strokeWidth={1.75} />
          </span>
          <h1>{title}</h1>
          {number && (
            <p className="application-number">
              Application Number
              <strong>{number}</strong>
            </p>
          )}
          <p>{message}</p>
          {smsNote && <p className="success-sms-note">{smsNote}</p>}
          <p className="field-hint">{note}</p>
          <div className="step-nav">
            {viewTo && <Button to={viewTo}>{viewLabel}</Button>}
            <Button to={dashboardTo} variant="outline">Go to Dashboard</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
