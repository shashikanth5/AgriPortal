import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Select({
  label,
  error,
  hint,
  icon: Icon,
  options = [],
  placeholder = 'Select',
  id,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={`field ${className}`}>
      {label && (
        <label htmlFor={fieldId} className="field-label">
          {label}
        </label>
      )}
      <div className="control-wrap">
        {Icon && (
          <span className="control-icon" aria-hidden="true">
            <Icon size={18} />
          </span>
        )}
        <select
          id={fieldId}
          className={`control select-control ${Icon ? 'has-icon' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => {
            const value = typeof option === 'string' ? option : option.value;
            const text = typeof option === 'string' ? option : option.label;
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>
        <ChevronDown size={18} className="select-chevron" aria-hidden="true" />
      </div>
      {hint && <p className="field-hint">{hint}</p>}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
