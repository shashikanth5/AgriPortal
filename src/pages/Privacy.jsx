import { usePageMeta } from '../utils/usePageMeta';

export default function Privacy() {
  usePageMeta('Privacy Policy | AgriPortal', 'How the AgriPortal prototype stores demonstration account data.');

  return (
    <article className="soft-page wrap prose">
      <h1>Privacy Policy</h1>
      <p>AgriPortal is a prototype. Account details, applications, listings, and uploaded file names are stored in your browser’s local storage. They are not sent to AgriPortal servers because this demonstration has no backend.</p>
      <p>Passwords are kept only so the prototype login can be tested on this device. Do not use a real password. OTP codes are not generated or sent by SMS.</p>
      <p>Clear the site data in your browser to remove the demonstration records.</p>
    </article>
  );
}
