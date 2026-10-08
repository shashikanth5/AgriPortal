import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  to,
  fullWidth = false,
  icon,
  className = '',
  ...props
}) {
  const classes = `btn btn-${variant} ${fullWidth ? 'btn-block' : ''} ${className}`.trim();
  const content = (
    <>
      {icon && <span className="btn-icon">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
