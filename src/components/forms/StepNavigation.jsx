import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import SubmitConfirmation from './SubmitConfirmation';

export default function StepNavigation({
  step,
  canContinue = false,
  continueLabel = 'Continue to Location & Details',
  backLabel = 'Back',
  submitLabel = 'Submit Application',
  onContinue,
  onBack,
  confirmId = 'submit-confirm',
}) {
  const [confirmed, setConfirmed] = useState(false);

  if (step === 1) {
    return (
      <div className="step-nav">
        <Button type="button" icon={<ArrowRight size={18} />} disabled={!canContinue} onClick={onContinue}>
          {continueLabel}
        </Button>
      </div>
    );
  }

  return (
    <div className="submit-block">
      <SubmitConfirmation
        id={confirmId}
        confirmed={confirmed}
        onChange={setConfirmed}
      />
      <div className="step-nav">
        <Button type="button" variant="outline" icon={<ArrowLeft size={18} />} onClick={onBack}>
          {backLabel}
        </Button>
        <Button type="submit" disabled={!confirmed}>{submitLabel}</Button>
      </div>
    </div>
  );
}
