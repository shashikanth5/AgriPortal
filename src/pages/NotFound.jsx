import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found | AgriPortal', 'This AgriPortal page is not available.');
  return (
    <div className="soft-page wrap page-narrow center-head">
      <h1>Page not found</h1>
      <p>The link may be old. Return to the agriculture services home page.</p>
      <Button to="/">Go to Home</Button>
    </div>
  );
}
