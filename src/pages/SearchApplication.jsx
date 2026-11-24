import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, FileSearch, Search, Store, Tag, Warehouse } from 'lucide-react';
import { APPLICATION_MODULES } from '../data/applicationPrefixes';
import { usePageMeta } from '../utils/usePageMeta';

const moduleUi = {
  cultivation: {
    icon: FileSearch,
    tone: 'green',
    label: 'Search Crop Cultivation Application Numbers',
  },
  mandi: {
    icon: Store,
    tone: 'blue',
    label: 'Search Mandi Application Numbers',
  },
  warehouse: {
    icon: Warehouse,
    tone: 'orange',
    label: 'Search Godown and Cold Storage Application Numbers',
  },
  selling: {
    icon: Tag,
    tone: 'purple',
    label: 'Search Crop Selling Application Numbers',
  },
};

export default function SearchApplication() {
  usePageMeta('Search Application Number | AgriPortal', 'Choose a module to search your application number.');

  return (
    <div className="soft-page app-search-page">
      <div className="wrap page-narrow app-search-wrap">
        <div className="app-search-hero" aria-hidden="false">
          <div className="app-search-main-btn" role="heading" aria-level={1}>
            <span className="app-search-main-icon" aria-hidden="true">
              <Search size={22} />
            </span>
            <span className="app-search-main-divider" aria-hidden="true" />
            <span className="app-search-main-label">Search Application Numbers</span>
            <span className="app-search-main-chevron" aria-hidden="true">
              <ChevronDown size={22} />
            </span>
          </div>
          <p className="app-search-lede muted">
            Choose one module below. Each application type has its own search page.
          </p>
        </div>

        <nav className="app-search-options" aria-label="Application search options">
          {APPLICATION_MODULES.map((module) => {
            const ui = moduleUi[module.key] || moduleUi.cultivation;
            const Icon = ui.icon;
            return (
              <Link
                key={module.key}
                to={module.searchPath}
                className={`app-search-option tone-${ui.tone}`}
              >
                <span className="app-search-option-icon" aria-hidden="true">
                  <Icon size={26} />
                </span>
                <span className="app-search-option-divider" aria-hidden="true" />
                <span className="app-search-option-copy">
                  <strong>{ui.label}</strong>
                  <small>{module.prefix}-2026-xxxxxx</small>
                </span>
                <span className="app-search-option-go" aria-hidden="true">
                  <ChevronRight size={18} />
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
