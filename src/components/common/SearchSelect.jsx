import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';

const RESULT_LIMIT = 40;

export default function SearchSelect({
  id,
  label,
  value = '',
  selectedLabel = '',
  options = [],
  onChange,
  placeholder = 'Search',
  disabled = false,
  loading = false,
  loadingText = 'Loading...',
  emptyText = 'No matches',
  noOptionsText = 'No options found',
  error = '',
  onRetry,
  required = false,
  hint = '',
  autoComplete = 'off',
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const listId = `${fieldId}-list`;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = options.find((option) => option.id === value);
  const displayLabel = selected?.label || selectedLabel || '';
  const needle = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    const matched = needle
      ? options.filter((option) => option.label.toLowerCase().includes(needle))
      : options;
    return matched.slice(0, RESULT_LIMIT);
  }, [needle, options]);
  const hiddenCount = (needle ? options.filter((option) => option.label.toLowerCase().includes(needle)).length : options.length) - filtered.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [needle, open]);

  useEffect(() => {
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  function choose(option) {
    onChange(option);
    setQuery('');
    setOpen(false);
  }

  function onKeyDown(event) {
    if (disabled || loading) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) => Math.min(current + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter' && open && filtered[activeIndex]) {
      event.preventDefault();
      choose(filtered[activeIndex]);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;
  const activeId = filtered[activeIndex] ? `${fieldId}-opt-${filtered[activeIndex].id}` : undefined;

  return (
    <div className={`field ${error ? 'has-error' : ''}`} ref={rootRef}>
      {label && (
        <label htmlFor={fieldId} className="field-label">
          {label}
        </label>
      )}
      <div className="control-wrap search-select">
        <input
          id={fieldId}
          className="control search-select-input"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open ? activeId : undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          disabled={disabled || loading}
          autoComplete={autoComplete}
          inputMode="search"
          placeholder={loading ? loadingText : placeholder}
          value={open ? query : displayLabel}
          onFocus={() => {
            if (!disabled && !loading) setOpen(true);
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
        {value && !disabled && !loading ? (
          <button
            type="button"
            className="search-select-clear"
            aria-label={`Clear ${label || 'selection'}`}
            onClick={() => {
              onChange(null);
              setQuery('');
              setOpen(false);
            }}
          >
            <X size={16} />
          </button>
        ) : (
          <ChevronDown size={18} className="select-chevron" aria-hidden="true" />
        )}
        {open && !disabled && !loading && (
          <ul id={listId} className="search-select-menu" role="listbox" aria-label={label}>
            {filtered.length === 0 ? (
              <li className="search-select-empty" role="presentation">
                {options.length === 0 ? noOptionsText : emptyText}
              </li>
            ) : (
              filtered.map((option, index) => (
                <li key={option.id} role="presentation">
                  <button
                    type="button"
                    id={`${fieldId}-opt-${option.id}`}
                    role="option"
                    aria-selected={option.id === value}
                    className={`search-select-option ${index === activeIndex ? 'is-active' : ''} ${option.id === value ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => choose(option)}
                  >
                    {option.label}
                  </button>
                </li>
              ))
            )}
            {hiddenCount > 0 && <li className="search-select-empty" role="presentation">Type to narrow {hiddenCount} more</li>}
          </ul>
        )}
      </div>
      {loading && <p className="field-hint">{loadingText}</p>}
      {hint && !loading && <p id={hintId} className="field-hint">{hint}</p>}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
          {onRetry && (
            <>
              {' '}
              <button type="button" className="text-link" onClick={onRetry}>Retry</button>
            </>
          )}
        </p>
      )}
    </div>
  );
}
