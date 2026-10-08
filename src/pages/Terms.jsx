import { usePageMeta } from '../utils/usePageMeta';

export default function Terms() {
  usePageMeta('Terms & Conditions | AgriPortal', 'Terms for using the AgriPortal agriculture services prototype.');

  return (
    <article className="soft-page wrap prose">
      <h1>Terms & Conditions</h1>
      <p>AgriPortal is a design and workflow prototype for agriculture services. It is not an official Government of India website and it cannot approve crops, insure farms, or complete a trade.</p>
      <p>Prices, acreage, and contact numbers are sample data. Marketplace requests stay on this device. Uploaded documents are checked for type and size and are not transmitted.</p>
      <p>Use the portal to review the farmer, seller, and buyer journeys. Connect a real authentication and SMS provider before any public launch.</p>
    </article>
  );
}
