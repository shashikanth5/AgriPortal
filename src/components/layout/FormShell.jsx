export default function FormShell({
  variant = 'plain',
  align = 'left',
  plain = false,
  wide = false,
  icon,
  title,
  subtitle,
  badge,
  topAction,
  children,
  features,
}) {
  return (
    <div className={plain ? 'plain-form' : 'farm-page'}>
      <section className={`form-card form-${variant} align-${align} ${wide ? 'is-wide' : ''}`}>
        {variant !== 'plain' && (
          <header className="form-banner">
            <div className="form-banner-copy">
              {icon && <span className="banner-icon">{icon}</span>}
              <div>
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
              </div>
            </div>
            {badge}
          </header>
        )}
        <div className="form-body">
          {variant === 'plain' && (
            <div className="form-intro">
              <div>
                {icon && <span className="intro-icon">{icon}</span>}
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
              </div>
              {topAction}
            </div>
          )}
          {children}
        </div>
      </section>
      {features && (
        <ul className="feature-strip">
          {features.map((feature) => (
            <li key={feature.title}>
              <span>{feature.icon}</span>
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
