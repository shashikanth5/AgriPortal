import { useState } from 'react';
import { faqs } from '../data/content';
import { usePageMeta } from '../utils/usePageMeta';

export default function Help() {
  const [open, setOpen] = useState(0);
  usePageMeta('Help Center | AgriPortal', 'Farmer assistance and answers about the AgriPortal prototype.');

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/home/trust-friendly.jpg")' }}>
      <div className="wrap page-narrow">
        <header className="page-head">
          <div>
            <h1>Help & Support</h1>
            <p>Helpline +91 9876543210 · support@agriportal.com · 9:00 AM to 6:00 PM</p>
          </div>
        </header>
        <div className="stack">
          {faqs.map((item, index) => (
            <section key={item.q} className="faq">
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                {item.q}
              </button>
              {open === index && <p>{item.a}</p>}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
