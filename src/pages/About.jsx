import { usePageMeta } from '../utils/usePageMeta';

export default function About() {
  usePageMeta('About AgriPortal | AgriPortal', 'Mission, vision, and objectives of the AgriPortal agriculture services prototype.');

  return (
    <div className="soft-page">
      <article className="wrap prose">
        <h1>About AgriPortal</h1>
        <p className="lede">
          AgriPortal is a government-style agriculture services portal prototype. It is designed to show how farmers, crop sellers, crop buyers, mandis, and storage facilities can use one digital workspace.
        </p>
        <section>
          <h2>Mission</h2>
          <p>
            Make crop cultivation requests, market information, and buyer-seller connections understandable for rural users, with large type, clear steps, and local language support.
          </p>
        </section>
        <section>
          <h2>Vision</h2>
          <p>
            A trusted agriculture services desk where a farmer can apply for cultivation, follow approval status, find a mandi or godown, and reach a verified trader without moving between unrelated websites.
          </p>
        </section>
        <section>
          <h2>Objectives</h2>
          <ul>
            <li>Digitally connect farmers with cultivation and approval workflows.</li>
            <li>Give sellers a place to register crop quantity, location, and documents.</li>
            <li>Give buyers a place to publish requirements for verified sellers.</li>
            <li>Publish mandi prices and storage availability in plain language.</li>
            <li>Keep the experience usable on a small phone as well as a desktop.</li>
          </ul>
        </section>
        <section>
          <h2>Who the portal connects</h2>
          <p>Farmers, government agriculture services, crop sellers, crop buyers, mandis, and storage facilities. Demonstration data never leaves this browser unless a future API is connected.</p>
        </section>
      </article>
    </div>
  );
}
