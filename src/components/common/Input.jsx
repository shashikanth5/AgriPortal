import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Input({
  label,
  error,
  hint,
  icon: Icon,
  suffix,
  multiline = false,
  className = '',
  id,
  type = 'text',
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;
  const controlProps = {
    id: fieldId,
    className: `control ${Icon ? 'has-icon' : ''} ${suffix || isPassword ? 'has-suffix' : ''}`,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    ...props,
  };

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
        {multiline ? (
          <textarea {...controlProps} />
        ) : (
          <input {...controlProps} type={isPassword && visible ? 'text' : type} />
        )}
        {suffix && <span className="control-suffix">{suffix}</span>}
        {isPassword && (
          <button
            type="button"
            className="control-suffix control-action"
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
