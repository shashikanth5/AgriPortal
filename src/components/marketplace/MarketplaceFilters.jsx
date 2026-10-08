import { Search } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import { crops } from '../../data/crops';
import { getDistricts, getMandals, locationData } from '../../data/locations';

export default function MarketplaceFilters({ filters, onChange }) {
  const districts = getDistricts(filters.state);
  const mandals = getMandals(filters.state, filters.district);

  function update(partial) {
    const next = { ...filters, ...partial };
    if (partial.state !== undefined) {
      next.district = '';
      next.mandal = '';
    }
    if (partial.district !== undefined) next.mandal = '';
    onChange(next);
  }

  return (
    <div className="filter-panel">
      <Input
        label="Search"
        icon={Search}
        placeholder="Search crop, seller, or place"
        value={filters.search}
        onChange={(event) => update({ search: event.target.value })}
      />
      <div className="filter-grid">
        <Select label="Crop" value={filters.crop} options={crops.map((crop) => ({ value: crop.id, label: crop.name }))} onChange={(event) => update({ crop: event.target.value })} />
        <Select label="State" value={filters.state} options={locationData.map((item) => item.name)} onChange={(event) => update({ state: event.target.value })} />
        <Select label="District" value={filters.district} options={districts.map((item) => item.name)} onChange={(event) => update({ district: event.target.value })} />
        <Select label="Mandal" value={filters.mandal} options={mandals.map((item) => item.name)} onChange={(event) => update({ mandal: event.target.value })} />
        <Input label="Minimum quantity" inputMode="decimal" value={filters.quantity} onChange={(event) => update({ quantity: event.target.value })} />
        <Input label="Maximum price / quintal" inputMode="decimal" value={filters.maxPrice} onChange={(event) => update({ maxPrice: event.target.value })} />
      </div>
      <label className="check-line">
        <input type="checkbox" checked={filters.verified} onChange={(event) => update({ verified: event.target.checked })} />
        Verified only
      </label>
    </div>
  );
}
