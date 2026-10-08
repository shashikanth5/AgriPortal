import { useState } from 'react';
import { Phone, UserRound } from 'lucide-react';
import Input from '../common/Input';
import OtpField from '../common/OtpField';

export default function VerificationStep({
  title = 'Verify Your Details',
  subtitle = 'Verify your mobile number before continuing.',
  applicantName,
  mobile,
  otp,
  verified,
  errors = {},
  onChange,
  onVerified,
  showApplicantName = true,
  showErrors = false,
  children,
  trailing,
}) {
  const [touched, setTouched] = useState({});
  const reveal = (key) => showErrors || touched[key];

  return (
    <section className="stack">
      <header className="step-copy">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      {showApplicantName && (
        <Input
          label="Applicant Name"
          icon={UserRound}
          placeholder="Enter Applicant Name"
          value={applicantName}
          error={reveal('applicantName') ? errors.applicantName : ''}
          onBlur={() => setTouched((current) => ({ ...current, applicantName: true }))}
          onChange={(event) => onChange({ applicantName: event.target.value })}
        />
      )}
      {children}
      <OtpField
        mobile={mobile}
        value={otp}
        verified={verified}
        error={errors.otp}
        onChange={(next) => onChange({ otp: next })}
        onVerified={onVerified}
        contact={(
          <Input
            label="Contact Number"
            icon={Phone}
            inputMode="numeric"
            maxLength={10}
            placeholder="Enter Mobile Number"
            value={mobile}
            error={reveal('mobile') ? (errors.mobile || errors.contact) : ''}
            onBlur={() => setTouched((current) => ({ ...current, mobile: true }))}
            onChange={(event) => onChange({
              mobile: event.target.value.replace(/\D/g, '').slice(0, 10),
              otp: '',
              verified: false,
            })}
          />
        )}
      />
      {trailing}
    </section>
  );
}
