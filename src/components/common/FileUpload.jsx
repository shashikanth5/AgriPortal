import { useId, useState } from 'react';
import { FileText, Trash2, UploadCloud } from 'lucide-react';
import { formatBytes } from '../../utils/formatters';
import { validateFile } from '../../utils/validation';

export default function FileUpload({ label, file, onChange, error, hint }) {
  const inputId = useId();
  const [dragOver, setDragOver] = useState(false);
  const [localError, setLocalError] = useState('');

  function acceptFile(next) {
    const message = validateFile(next, { requiredFile: false });
    if (message) {
      setLocalError(message);
      onChange(null);
      return;
    }
    setLocalError('');
    onChange(next);
  }

  function onDrop(event) {
    event.preventDefault();
    setDragOver(false);
    const next = event.dataTransfer.files?.[0];
    if (next) acceptFile(next);
  }

  const shownError = localError || error;

  return (
    <div className="field">
      {label && <p className="field-label">{label}</p>}
      <label
        htmlFor={inputId}
        className={`upload ${dragOver ? 'is-over' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
      >
        <span className="upload-icon" aria-hidden="true">
          <UploadCloud size={28} />
        </span>
        <span className="upload-title">Upload Company Registration Document</span>
        <span className="upload-hint">Click to browse or drag and drop file here</span>
        <span className="upload-meta">PDF, JPG, or PNG · maximum 5 MB</span>
        <input
          id={inputId}
          className="sr-only"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={(event) => {
            const next = event.target.files?.[0];
            if (next) acceptFile(next);
            event.target.value = '';
          }}
        />
      </label>
      {file && (
        <div className="upload-file">
          <FileText size={18} aria-hidden="true" />
          <div>
            <strong>{file.name}</strong>
            <span>{formatBytes(file.size)} · Ready to attach</span>
          </div>
          <button type="button" className="icon-btn danger" onClick={() => onChange(null)} aria-label="Remove file">
            <Trash2 size={18} />
          </button>
        </div>
      )}
      {hint && <p className="field-hint">{hint}</p>}
      {shownError && (
        <p className="field-error" role="alert">
          {shownError}
        </p>
      )}
    </div>
  );
}
