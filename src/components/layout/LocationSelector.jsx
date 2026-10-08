import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { usePortal } from '../../context/PortalContext';
import { emptyLocation, getDistricts, getMandals, getVillages, locationData } from '../../data/locations';

export function LocationFields({ value = emptyLocation, onChange, errors = {}, idPrefix = 'loc' }) {
  const { t } = useLanguage();
  const districts = getDistricts(value.state);
  const mandals = getMandals(value.state, value.district);
  const villages = getVillages(value.state, value.district, value.mandal);

  function update(partial) {
    const next = { ...value, ...partial };
    if (Object.prototype.hasOwnProperty.call(partial, 'state')) {
      next.district = '';
      next.mandal = '';
      next.village = '';
    } else if (Object.prototype.hasOwnProperty.call(partial, 'district')) {
      next.mandal = '';
      next.village = '';
    } else if (Object.prototype.hasOwnProperty.call(partial, 'mandal')) {
      next.village = '';
    }
    onChange(next);
  }

  return (
    <div className="location-fields">
      <div className="grid-2">
        <Select
          id={`${idPrefix}-state`}
          label={t('State')}
          icon={MapPin}
          placeholder={t('Select Location') === 'Select Location' ? 'Select State' : t('State')}
          value={value.state}
          error={errors.state}
          options={locationData.map((item) => item.name)}
          onChange={(event) => update({ state: event.target.value })}
        />
        <Select
          id={`${idPrefix}-district`}
          label={t('District')}
          placeholder="Select District"
          value={value.district}
          error={errors.district}
          options={districts.map((item) => item.name)}
          onChange={(event) => update({ district: event.target.value })}
        />
        <Select
          id={`${idPrefix}-mandal`}
          label={t('Mandal')}
          placeholder="Select Mandal"
          value={value.mandal}
          error={errors.mandal}
          options={mandals.map((item) => item.name)}
          onChange={(event) => update({ mandal: event.target.value })}
        />
        <Select
          id={`${idPrefix}-village`}
          label={t('Village')}
          placeholder="Select Village"
          value={value.village}
          error={errors.village}
          options={villages}
          onChange={(event) => update({ village: event.target.value })}
        />
      </div>
      <Input
        id={`${idPrefix}-pincode`}
        label={t('Pincode')}
        icon={MapPin}
        inputMode="numeric"
        maxLength={6}
        placeholder="Enter Your Pincode"
        value={value.pincode}
        error={errors.pincode}
        onChange={(event) => update({ pincode: event.target.value.replace(/\D/g, '').slice(0, 6) })}
      />
    </div>
  );
}

export default function LocationSelector({ open, onClose }) {
  const { t } = useLanguage();
  const { location, setLocation } = usePortal();
  const [draft, setDraft] = useState(location);

  useEffect(() => {
    if (open) setDraft(location);
  }, [open, location]);

  return (
    <Modal open={open} title={t('Select Location')} onClose={onClose}>
      <LocationFields value={draft} onChange={setDraft} idPrefix="header-loc" />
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
