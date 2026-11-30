import { useEffect, useState } from 'react';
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
  submitError = '',
}) {
  const [confirmed, setConfirmed] = useState(false);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    setLocalError('');
  }, [step, submitError]);

  const displayError = submitError || localError;

  if (step === 1) {
    return (
      <div className="submit-block">
        {displayError ? (
          <p className="submit-block-error" role="alert">
            <span aria-hidden="true">⚠️</span>
            {displayError}
          </p>
        ) : null}
        <div className="step-nav">
          <Button type="button" icon={<ArrowRight size={18} />} disabled={!canContinue} onClick={onContinue}>
            {continueLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="submit-block">
      <SubmitConfirmation
        id={confirmId}
        confirmed={confirmed}
        error={displayError}
        onChange={(next) => {
          setConfirmed(next);
          if (next) setLocalError('');
        }}
      />
      <div className="step-nav">
        <Button type="button" variant="outline" icon={<ArrowLeft size={18} />} onClick={onBack}>
          {backLabel}
        </Button>
        <Button
          type="submit"
          onClick={(event) => {
            if (!confirmed) {
              event.preventDefault();
              setLocalError('Please tick the confirmation checkbox before submitting.');
            }
          }}
        >
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}
