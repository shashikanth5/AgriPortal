import { ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function StepNavigation({
  step,
  canContinue = false,
  continueLabel = 'Continue to Location & Details',
  backLabel = 'Back',
  submitLabel = 'Submit Application',
  onContinue,
  onBack,
}) {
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
    <div className="step-nav">
      <Button type="button" variant="outline" icon={<ArrowLeft size={18} />} onClick={onBack}>
        {backLabel}
      </Button>
      <Button type="submit">{submitLabel}</Button>
    </div>
  );
}
