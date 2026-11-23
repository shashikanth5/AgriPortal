import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import { APPLICATION_MODULES } from '../data/applicationPrefixes';
import { usePageMeta } from '../utils/usePageMeta';

export default function SearchApplication() {
  usePageMeta('Search Application Number | AgriPortal', 'Choose a module to search your application number.');

  return (
    <FormShell
      title="Search Application Number"
      subtitle="Choose one module. Each application type has its own search page."
    >
      <div className="app-search-hub" role="navigation" aria-label="Application search options">
        {APPLICATION_MODULES.map((module) => (
          <Link key={module.key} to={module.searchPath}>
            <span>
              <Search size={18} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 8 }} />
              {module.title}
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </FormShell>
  );
}
