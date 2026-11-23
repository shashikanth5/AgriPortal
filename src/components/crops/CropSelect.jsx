import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { crops, formatCropName, OTHER_CROP_ID } from '../../data/crops';

/**
 * Searchable crop picker with optional "Other" free-text entry.
 * mode="single"  → value: cropId string, customName: string, onChange({ id, name, isCustom })
 * mode="multiple" → value: [{ id, name }], onChange(nextArray)
 */
export default function CropSelect({
  id,
  label = 'Select Crop',
  mode = 'single',
  value = '',
  customName = '',
  selected = [],
  location = null,
  onChange,
  onCustomNameChange,
  error = '',
  hint = '',
  placeholder = 'Type or select a crop',
  allowOther = true,
  required = false,
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const listId = `${fieldId}-list`;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const customId = `${fieldId}-custom`;
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const options = useMemo(() => {
    const base = crops.map((crop) => ({
      id: crop.id,
      name: crop.name,
      label: formatCropName(crop, location),
      isCustom: false,
    }));
    if (allowOther) {
      base.push({
        id: OTHER_CROP_ID,
        name: 'Other',
        label: 'Other / Enter Crop Name',
        isCustom: true,
      });
    }
    return base;
  }, [location, allowOther]);

  const isMultiple = mode === 'multiple';
  const selectedIds = isMultiple
    ? new Set((selected || []).map((item) => item.id))
    : new Set(value ? [value] : []);

  const displayLabel = useMemo(() => {
    if (isMultiple) return '';
    if (value === OTHER_CROP_ID) return customName || 'Other / Enter Crop Name';
    const match = options.find((option) => option.id === value);
    return match?.label || '';
  }, [isMultiple, value, customName, options]);

  const needle = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    const available = isMultiple
      ? options.filter((option) => option.id === OTHER_CROP_ID || !selectedIds.has(option.id))
      : options;
    if (!needle) return available;
    return available.filter((option) => option.label.toLowerCase().includes(needle) || option.name.toLowerCase().includes(needle));
  }, [isMultiple, options, selectedIds, needle]);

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
    if (isMultiple) {
      if (option.id === OTHER_CROP_ID) {
        setOpen(false);
        setQuery('');
        onChange?.([...(selected || []), { id: OTHER_CROP_ID, name: '' }]);
        return;
      }
      if (selectedIds.has(option.id)) return;
      onChange?.([...(selected || []), { id: option.id, name: option.name }]);
      setQuery('');
      setOpen(false);
      return;
    }
    onChange?.({ id: option.id, name: option.name, isCustom: option.isCustom });
    if (!option.isCustom) onCustomNameChange?.('');
    setQuery('');
    setOpen(false);
  }

  function clearSingle() {
    onChange?.({ id: '', name: '', isCustom: false });
    onCustomNameChange?.('');
    setQuery('');
    setOpen(false);
  }

  function removeSelected(itemId, index) {
    if (!isMultiple) return;
    onChange?.((selected || []).filter((item, itemIndex) => !(item.id === itemId && itemIndex === index)));
  }

  function onKeyDown(event) {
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

  const showOtherInput = (!isMultiple && value === OTHER_CROP_ID)
    || (isMultiple && (selected || []).some((item) => item.id === OTHER_CROP_ID && !item.name));

  const pendingOtherIndex = isMultiple
    ? (selected || []).findIndex((item) => item.id === OTHER_CROP_ID && !item.name)
    : -1;

  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;
  const activeId = filtered[activeIndex] ? `${fieldId}-opt-${filtered[activeIndex].id}` : undefined;

  return (
    <div className={`field crop-select ${error ? 'has-error' : ''}`} ref={rootRef}>
      {label && (
        <label htmlFor={fieldId} className="field-label">
          {label}
        </label>
      )}

      {isMultiple && (selected || []).filter((item) => item.name || item.id !== OTHER_CROP_ID).length > 0 && (
        <div className="crop-select-chips" aria-label="Selected crops">
          {(selected || []).map((item, index) => {
            if (item.id === OTHER_CROP_ID && !item.name) return null;
            const text = item.id === OTHER_CROP_ID
              ? item.name
              : formatCropName(item.id, location) || item.name;
            return (
              <button
                key={`${item.id}-${index}`}
                type="button"
                className="crop-select-chip is-selected"
                onClick={() => removeSelected(item.id, index)}
                aria-label={`Remove ${text}`}
              >
                <span>{text}</span>
                <X size={14} aria-hidden="true" />
              </button>
            );
          })}
        </div>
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
          autoComplete="off"
          inputMode="search"
          placeholder={placeholder}
          value={open || isMultiple ? query : displayLabel}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
        {!isMultiple && value ? (
          <button
            type="button"
            className="search-select-clear"
            aria-label={`Clear ${label}`}
            onClick={clearSingle}
          >
            <X size={16} />
          </button>
        ) : (
          <ChevronDown size={18} className="select-chevron" aria-hidden="true" />
        )}
        {open && (
          <ul id={listId} className="search-select-menu" role="listbox" aria-label={label}>
            {filtered.length === 0 ? (
              <li className="search-select-empty" role="presentation">No matches</li>
            ) : (
              filtered.map((option, index) => (
                <li key={option.id} role="presentation">
                  <button
                    type="button"
                    id={`${fieldId}-opt-${option.id}`}
                    role="option"
                    aria-selected={selectedIds.has(option.id)}
                    className={`search-select-option ${index === activeIndex ? 'is-active' : ''} ${selectedIds.has(option.id) ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => choose(option)}
                  >
                    {option.label}
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      {showOtherInput && (
        <div className="crop-select-other">
          <label htmlFor={customId} className="field-label">Enter crop name</label>
          <input
            id={customId}
            className="control"
            value={isMultiple ? '' : customName}
            placeholder="Type the crop name"
            onChange={(event) => {
              const next = event.target.value;
              if (isMultiple && pendingOtherIndex >= 0) {
                const copy = [...(selected || [])];
                copy[pendingOtherIndex] = { id: OTHER_CROP_ID, name: next };
                onChange?.(copy);
              } else {
                onCustomNameChange?.(next);
              }
            }}
            onBlur={(event) => {
              if (!isMultiple || pendingOtherIndex < 0) return;
              const next = event.target.value.trim();
              if (!next) {
                removeSelected(OTHER_CROP_ID, pendingOtherIndex);
                return;
              }
              const copy = [...(selected || [])];
              const duplicate = copy.some((item, index) => index !== pendingOtherIndex && item.name.toLowerCase() === next.toLowerCase());
              if (duplicate) {
                removeSelected(OTHER_CROP_ID, pendingOtherIndex);
                return;
              }
              copy[pendingOtherIndex] = { id: OTHER_CROP_ID, name: next };
              onChange?.(copy);
            }}
          />
          {!isMultiple && customName.trim() && (
            <p className="crop-select-entered">Selected: <strong>{customName.trim()}</strong></p>
          )}
        </div>
      )}

      {hint && <p id={hintId} className="field-hint">{hint}</p>}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
