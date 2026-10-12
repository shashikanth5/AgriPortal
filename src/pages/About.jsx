import { usePageMeta } from '../utils/usePageMeta';

const objectives = [
  'Digitally connect farmers with cultivation and approval workflows.',
  'Give sellers a place to register crop quantity, location, and documents.',
  'Give buyers a place to publish requirements for verified sellers.',
  'Publish mandi prices and storage availability in plain language.',
  'Keep the experience usable on a small phone as well as a desktop.',
];

export default function About() {
  usePageMeta('About AgriPortal | AgriPortal', 'Mission, vision, and objectives of the AgriPortal agriculture services prototype.');

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/hero-farm.jpg")' }}>
      <div className="wrap about-page">
        <header className="page-head">
          <div>
            <h1>About AgriPortal</h1>
            <p className="lede">
              AgriPortal is a government-style agriculture services portal prototype. It is designed to show how farmers, crop sellers, crop buyers, mandis, and storage facilities can use one digital workspace.
            </p>
          </div>
        </header>

        <img className="about-banner" src="/images/hero-farm.jpg" alt="Green crop rows in a cultivated field" />

        <div className="about-grid">
          <article className="about-card">
            <img src="/images/about/about-mission.jpg" alt="" />
            <div>
              <h2>Mission</h2>
              <p>
                Make crop cultivation requests, market information, and buyer-seller connections understandable for rural users, with large type, clear steps, and local language support.
              </p>
            </div>
          </article>
          <article className="about-card">
            <img src="/images/about/about-vision.jpg" alt="" />
            <div>
              <h2>Vision</h2>
              <p>
                A trusted agriculture services desk where a farmer can apply for cultivation, follow approval status, find a mandi or godown, and reach a verified trader without moving between unrelated websites.
              </p>
            </div>
          </article>
        </div>

        <article className="about-card">
          <div>
            <h2>Objectives</h2>
            <ul>
              {objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="about-card is-wide">
          <img src="/images/about/about-connect.jpg" alt="Farmers and a buyer gathered around grain sacks in a field" />
          <div>
            <h2>Who the portal connects</h2>
            <p>
              Farmers, government agriculture services, crop sellers, crop buyers, mandis, and storage facilities. Demonstration data never leaves this browser unless a future API is connected.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
