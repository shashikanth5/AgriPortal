import { Search } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import LocationSelector from '../layout/LocationSelector';
import { crops } from '../../data/crops';
import { emptyLocation } from '../../data/locations';
import { useCropName } from '../../hooks/useCropName';

export default function MarketplaceFilters({ filters, onChange }) {
  const formatName = useCropName();
  function update(partial) {
    onChange({ ...filters, ...partial });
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
      <LocationSelector
        mode="filter"
        required={false}
        showPincode={false}
        showVillage={false}
        idPrefix="market"
        value={filters.location || emptyLocation}
        onChange={(location) => update({ location })}
      />
      <div className="filter-grid">
        <Select label="Crop" value={filters.crop} options={crops.map((crop) => ({ value: crop.id, label: formatName(crop) }))} onChange={(event) => update({ crop: event.target.value })} />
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
