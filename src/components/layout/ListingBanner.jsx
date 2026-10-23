export default function ListingBanner({ title, subtitle, decorate = false }) {
  return (
    <header className={`listing-banner ${decorate ? 'is-decorated' : ''}`}>
      <h1>{title}</h1>
      {subtitle ? <p>{subtitle}</p> : null}
    </header>
  );
}
