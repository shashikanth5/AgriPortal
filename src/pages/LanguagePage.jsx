import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../utils/usePageMeta';

const languages = [
  { id: 'en', label: 'English', note: 'Default language' },
  { id: 'te', label: 'తెలుగు', note: 'Telugu' },
  { id: 'hi', label: 'हिन्दी', note: 'Hindi' },
];

export default function LanguagePage() {
  const { lang, setLang, t } = useLanguage();
  usePageMeta('Select Language | AgriPortal', 'Choose English, Telugu, or Hindi for AgriPortal.');

  return (
    <div className="soft-page">
      <div className="wrap page-narrow">
        <header className="page-head">
          <div>
            <h1>{t('Select your Language')}</h1>
            <p>Navigation and common labels switch language. Pages that are not translated yet stay in English.</p>
          </div>
        </header>
        <div className="stack">
          {languages.map((item) => (
            <button key={item.id} type="button" className={`lang-option ${lang === item.id ? 'is-selected' : ''}`} onClick={() => setLang(item.id)}>
              <span>
                <strong>{item.label}</strong>
                <small>{item.note}</small>
              </span>
              {lang === item.id && <Check size={20} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
