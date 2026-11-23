import { useEffect, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import Modal from '../common/Modal';
import SearchSelect from '../common/SearchSelect';
import { useLanguage } from '../../context/LanguageContext';
import { usePortal } from '../../context/PortalContext';
import { clearedChildren, emptyLocation, placeName } from '../../data/locations';
import {
  getDistricts,
  getLocationByPincode,
  getLocationMeta,
  getStates,
  getSubDistricts,
  getVillages,
  isDevelopmentLocationData,
  locationFromPincodeMatch,
} from '../../services/locationService';

const LOAD_ERROR = 'Unable to load locations. Please try again.';

function normalizeValue(value) {
  return {
    ...emptyLocation,
    ...value,
    stateId: value?.stateId || '',
    stateName: placeName(value, 'state'),
    districtId: value?.districtId || '',
    districtName: placeName(value, 'district'),
    subDistrictId: value?.subDistrictId || '',
    subDistrictName: placeName(value, 'subDistrict'),
    subDistrictType: value?.subDistrictType || '',
    villageId: value?.villageId || '',
    villageName: placeName(value, 'village'),
    pincode: value?.pincode || '',
  };
}

export default function LocationSelector({
  value,
  onChange,
  errors = {},
  idPrefix = 'loc',
  mode = 'form',
  required = true,
  showPincode = true,
  showVillage = true,
  showSubDistrict = true,
  showSubDistrictType = true,
  disabled = false,
  initialValue,
}) {
  const { t } = useLanguage();
  const current = normalizeValue(value || initialValue);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [subDistricts, setSubDistricts] = useState([]);
  const [villages, setVillages] = useState([]);
  const [loading, setLoading] = useState({ states: false, districts: false, subDistricts: false, villages: false, pincode: false });
  const [loadError, setLoadError] = useState({ states: '', districts: '', subDistricts: '', villages: '' });
  const [reloadKey, setReloadKey] = useState(0);
  const [developmentOnly, setDevelopmentOnly] = useState(false);
  const [pincodeMatches, setPincodeMatches] = useState([]);
  const [pincodeTyped, setPincodeTyped] = useState(false);

  function patch(partial) {
    onChange(clearedChildren(current, partial));
  }

  useEffect(() => {
    let active = true;
    setLoading((item) => ({ ...item, states: true }));
    setLoadError((item) => ({ ...item, states: '' }));
    getStates()
      .then(async (rows) => {
        if (!active) return;
        setStates(rows);
        const meta = await getLocationMeta();
        if (active) setDevelopmentOnly(Boolean(meta.developmentDataOnly) || isDevelopmentLocationData());
      })
      .catch(() => {
        if (active) setLoadError((item) => ({ ...item, states: LOAD_ERROR }));
      })
      .finally(() => {
        if (active) setLoading((item) => ({ ...item, states: false }));
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (current.stateId || !current.stateName || states.length === 0) return;
    const match = states.find((state) => state.name.toLowerCase() === current.stateName.toLowerCase());
    if (match) {
      onChange({
        ...current,
        stateId: match.id,
        stateCode: match.lgdCode,
        stateName: match.name,
        stateType: match.type,
        subDistrictType: current.subDistrictType || match.subDistrictType || '',
      });
    }
  }, [states, current.stateId, current.stateName]);

  useEffect(() => {
    if (!current.stateId) {
      setDistricts([]);
      return undefined;
    }
    let active = true;
    setLoading((item) => ({ ...item, districts: true }));
    setLoadError((item) => ({ ...item, districts: '' }));
    getDistricts(current.stateId)
      .then((rows) => {
        if (!active) return;
        setDistricts(rows);
        if (!current.districtId && current.districtName) {
          const match = rows.find((district) => district.name.toLowerCase() === current.districtName.toLowerCase());
          if (match) {
            onChange({ ...current, districtId: match.id, districtCode: match.lgdCode, districtName: match.name });
          }
        }
      })
      .catch(() => {
        if (active) setLoadError((item) => ({ ...item, districts: LOAD_ERROR }));
      })
      .finally(() => {
        if (active) setLoading((item) => ({ ...item, districts: false }));
      });
    return () => {
      active = false;
    };
  }, [current.stateId, reloadKey]);

  useEffect(() => {
    if (!showSubDistrict || !current.districtId) {
      setSubDistricts([]);
      return undefined;
    }
    let active = true;
    setLoading((item) => ({ ...item, subDistricts: true }));
    setLoadError((item) => ({ ...item, subDistricts: '' }));
    getSubDistricts(current.districtId)
      .then((rows) => {
        if (!active) return;
        setSubDistricts(rows);
        if (!current.subDistrictId && current.subDistrictName) {
          const match = rows.find((item) => item.name.toLowerCase() === current.subDistrictName.toLowerCase());
          if (match) {
            onChange({
              ...current,
              subDistrictId: match.id,
              subDistrictCode: match.lgdCode,
              subDistrictName: match.name,
              subDistrictType: match.type,
            });
          }
        }
      })
      .catch(() => {
        if (active) setLoadError((item) => ({ ...item, subDistricts: LOAD_ERROR }));
      })
      .finally(() => {
        if (active) setLoading((item) => ({ ...item, subDistricts: false }));
      });
    return () => {
      active = false;
    };
  }, [current.districtId, showSubDistrict, reloadKey]);

  useEffect(() => {
    if (!showVillage || !current.subDistrictId) {
      setVillages([]);
      return undefined;
    }
    let active = true;
    setLoading((item) => ({ ...item, villages: true }));
    setLoadError((item) => ({ ...item, villages: '' }));
    getVillages(current.subDistrictId, { stateId: current.stateId, districtId: current.districtId })
      .then((rows) => {
        if (!active) return;
        setVillages(rows);
        if (!current.villageId && current.villageName) {
          const match = rows.find((item) => item.name.toLowerCase() === current.villageName.toLowerCase());
          if (match) {
            onChange({ ...current, villageId: match.id, villageCode: match.lgdCode, villageName: match.name });
          }
        }
      })
      .catch(() => {
        if (active) setLoadError((item) => ({ ...item, villages: LOAD_ERROR }));
      })
      .finally(() => {
        if (active) setLoading((item) => ({ ...item, villages: false }));
      });
    return () => {
      active = false;
    };
  }, [current.subDistrictId, showVillage, reloadKey]);

  useEffect(() => {
    if (!showPincode || !pincodeTyped || current.pincode.length < 1) {
      setPincodeMatches([]);
      return undefined;
    }
    if (current.pincode.length !== 6) {
      setPincodeMatches([]);
      return undefined;
    }
    let active = true;
    setLoading((item) => ({ ...item, pincode: true }));
    getLocationByPincode(current.pincode)
      .then((rows) => {
        if (active) setPincodeMatches(rows.slice(0, 8));
      })
      .catch(() => {
        if (active) setPincodeMatches([]);
      })
      .finally(() => {
        if (active) setLoading((item) => ({ ...item, pincode: false }));
      });
    return () => {
      active = false;
    };
  }, [current.pincode, showPincode, pincodeTyped]);

  const subLabel = 'Mandal / Taluk / Tehsil / Sub-District';
  const typeHint = showSubDistrictType && current.subDistrictType
    ? `This state uses “${current.subDistrictType}” for this level.`
    : '';

  const selectedChips = [
    { key: 'state', label: 'State', value: placeName(current, 'state'), clear: () => patch({ stateId: '', stateCode: '', stateName: '', stateType: '', subDistrictType: '' }) },
    { key: 'district', label: 'District', value: placeName(current, 'district'), clear: () => patch({ districtId: '', districtCode: '', districtName: '' }) },
    showSubDistrict ? { key: 'subDistrict', label: 'Mandal', value: placeName(current, 'subDistrict'), clear: () => patch({ subDistrictId: '', subDistrictCode: '', subDistrictName: '', subDistrictType: states.find((state) => state.id === current.stateId)?.subDistrictType || '' }) } : null,
    showVillage ? { key: 'village', label: 'Village', value: placeName(current, 'village'), clear: () => patch({ villageId: '', villageCode: '', villageName: '' }) } : null,
    showPincode ? { key: 'pincode', label: 'Pincode', value: current.pincode, clear: () => patch({ pincode: '' }) } : null,
  ].filter(Boolean);

  return (
    <div className={`location-fields location-${mode}`}>
      {developmentOnly && (
        <p className="field-hint" role="status">DEVELOPMENT DATA ONLY. Import the Local Government Directory to load every Indian village.</p>
      )}
      <div className="location-selected-row" aria-label="Selected location">
        {selectedChips.map((chip) => (
          <span
            key={chip.key}
            className={`location-selected-chip ${chip.value ? 'is-filled' : ''}`}
          >
            <span>{chip.label}{chip.value ? `: ${chip.value}` : ''}</span>
            {chip.value && !disabled ? (
              <button type="button" aria-label={`Clear ${chip.label}`} onClick={chip.clear}>
                <X size={14} />
              </button>
            ) : null}
          </span>
        ))}
      </div>
      <div className="location-pair">
        <SearchSelect
          id={`${idPrefix}-state`}
          label={t('State')}
          required={required}
          disabled={disabled}
          loading={loading.states}
          loadingText="Loading states..."
          error={loadError.states || errors.state}
          onRetry={loadError.states ? () => setReloadKey((item) => item + 1) : undefined}
          placeholder="Select State"
          value={current.stateId}
          selectedLabel={current.stateId ? current.stateName : ''}
          options={states.map((state) => ({ ...state, label: state.name }))}
          onChange={(state) => {
            if (!state) {
              patch({
                stateId: '',
                stateCode: '',
                stateName: '',
                stateType: '',
                subDistrictType: '',
              });
              return;
            }
            patch({
              stateId: state.id,
              stateCode: state.lgdCode,
              stateName: state.name,
              stateType: state.type,
              subDistrictType: state.subDistrictType || '',
            });
          }}
        />
        <SearchSelect
          id={`${idPrefix}-district`}
          label={t('District')}
          required={required}
          disabled={disabled || !current.stateId}
          loading={loading.districts}
          loadingText="Loading districts..."
          error={loadError.districts || errors.district}
          onRetry={loadError.districts ? () => setReloadKey((item) => item + 1) : undefined}
          placeholder={current.stateId ? 'Select District' : 'Select a state first'}
          value={current.districtId}
          selectedLabel={current.districtId ? current.districtName : ''}
          options={districts.map((district) => ({ ...district, label: district.name }))}
          onChange={(district) => {
            if (!district) {
              patch({ districtId: '', districtCode: '', districtName: '' });
              return;
            }
            patch({ districtId: district.id, districtCode: district.lgdCode, districtName: district.name });
          }}
        />
      </div>
      {showSubDistrict && (
        <div className={showVillage ? 'location-pair' : ''}>
          <SearchSelect
            id={`${idPrefix}-subdistrict`}
            label={subLabel}
            required={required}
            disabled={disabled || !current.districtId}
            loading={loading.subDistricts}
            loadingText="Loading Mandals..."
            error={loadError.subDistricts || errors.subDistrict || errors.mandal}
            onRetry={loadError.subDistricts ? () => setReloadKey((item) => item + 1) : undefined}
            hint={typeHint}
            placeholder={current.districtId ? 'Select Mandal / Taluk / Tehsil' : 'Select a district first'}
            value={current.subDistrictId}
            selectedLabel={current.subDistrictId ? current.subDistrictName : ''}
            options={subDistricts.map((item) => ({ ...item, label: item.name }))}
            onChange={(item) => {
              if (!item) {
                patch({ subDistrictId: '', subDistrictCode: '', subDistrictName: '', subDistrictType: states.find((state) => state.id === current.stateId)?.subDistrictType || '' });
                return;
              }
              patch({
                subDistrictId: item.id,
                subDistrictCode: item.lgdCode,
                subDistrictName: item.name,
                subDistrictType: item.type,
              });
            }}
          />
          {showVillage && (
            <SearchSelect
              id={`${idPrefix}-village`}
              label={t('Village')}
              required={required}
              disabled={disabled || !current.subDistrictId}
              loading={loading.villages}
              loadingText="Loading villages..."
              error={loadError.villages || errors.village}
              onRetry={loadError.villages ? () => setReloadKey((item) => item + 1) : undefined}
              placeholder={current.subDistrictId ? 'Type village name...' : 'Select a sub-district first'}
              value={current.villageId}
              selectedLabel={current.villageId ? current.villageName : ''}
              options={villages.map((item) => ({ ...item, label: item.name }))}
              onChange={(item) => {
                if (!item) {
                  patch({ villageId: '', villageCode: '', villageName: '' });
                  return;
                }
                patch({ villageId: item.id, villageCode: item.lgdCode, villageName: item.name });
              }}
            />
          )}
        </div>
      )}
      {showPincode && (
        <div>
          <Input
            id={`${idPrefix}-pincode`}
            label={t('Pincode')}
            icon={MapPin}
            inputMode="numeric"
            maxLength={6}
            disabled={disabled}
            placeholder="Enter Your Pincode"
            value={current.pincode}
            error={errors.pincode}
            hint={loading.pincode ? 'Looking up pincode...' : 'Pincode is a helper. It does not replace the village you select.'}
            onChange={(event) => {
              setPincodeTyped(true);
              patch({ pincode: event.target.value.replace(/\D/g, '').slice(0, 6) });
            }}
          />
          {pincodeTyped && pincodeMatches.length > 0 && (
            <div className="pincode-suggestions" role="list" aria-label="Pincode suggestions">
              {pincodeMatches.map((match) => (
                <button
                  key={`${match.villageCode}-${match.pincode}`}
                  type="button"
                  className="pincode-suggestion"
                  onClick={() => onChange({ ...locationFromPincodeMatch(match), pincode: current.pincode })}
                >
                  {match.villageName}, {match.subDistrictName}, {match.districtName}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function LocationFields(props) {
  return <LocationSelector {...props} />;
}

export function LocationModal({ open, onClose }) {
  const { t } = useLanguage();
  const { location, setLocation } = usePortal();
  const [draft, setDraft] = useState({ ...location, pincode: '' });

  useEffect(() => {
    if (open) setDraft({ ...location, pincode: '' });
  }, [open, location]);

  return (
    <Modal open={open} title={t('Select Location')} onClose={onClose}>
      <LocationSelector key={open ? 'open' : 'closed'} value={draft} onChange={setDraft} idPrefix="header-loc" />
      <Button
        fullWidth
        onClick={() => {
          setLocation(draft);
          onClose();
        }}
      >
        {t('Save Location')}
      </Button>
    </Modal>
  );
}
