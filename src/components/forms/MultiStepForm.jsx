import FormStepIndicator from './FormStepIndicator';

const defaultSteps = [
  { id: 1, label: 'Verification', doneLabel: 'Verification' },
  { id: 2, label: 'Location & Details' },
];

export default function MultiStepForm({
  step,
  steps = defaultSteps,
  title,
  subtitle,
  image = '/images/fields.jpg',
  onSubmit,
  summary,
  children,
}) {
  return (
    <div className="soft-page form-scene" style={{ '--form-photo': `url("${image}")` }}>
      <div className="form-page">
        <header className="form-page-head">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
          <p className="step-count">Step {step} of 2</p>
          <FormStepIndicator steps={steps} current={step} />
        </header>
        <div className="form-layout">
          <form className="form-main" onSubmit={onSubmit} noValidate>
            {children}
          </form>
          {summary}
        </div>
      </div>
    </div>
  );
}
