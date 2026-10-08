import { Check } from 'lucide-react';

export default function FormStepIndicator({ steps, current }) {
  return (
    <ol className="step-indicator" aria-label="Form progress">
      {steps.map((step, index) => {
        const done = current > step.id;
        const active = current === step.id;
        const state = done ? 'is-done' : active ? 'is-current' : 'is-upcoming';
        return (
          <li key={step.id} className={`step-item ${state}`}>
            {index > 0 && <span className={`step-line ${current >= step.id ? 'is-complete' : ''}`} aria-hidden="true" />}
            <span className="step-chip" aria-hidden="true">
              {done ? <Check size={16} /> : step.id}
            </span>
            <span>
              {done ? step.doneLabel || step.label : step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
