export function Button({ variant = 'primary', children, onClick, size = 'md', className, style, ...props }) {
  const base = {
    font: '600 15px/1 var(--font-sans)',
    padding: size === 'lg' ? '18px 28px' : size === 'sm' ? '10px 18px' : '14px 22px',
    fontSize: size === 'lg' ? 17 : size === 'sm' ? 13 : 15,
    minHeight: size === 'lg' ? 53 : size === 'sm' ? 44 : 46,  /* WCAG 2.5.5 44x44 touch target floor */
    boxSizing: 'border-box',
    border: 0,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    borderRadius: 0,
    letterSpacing: '-.005em',
    transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast), box-shadow var(--dur-fast) var(--ease-out)',
  };
  /* --btn-bg is set by the hover and press rules in colors_and_type.css */
  const variants = {
    primary: { background: 'var(--btn-bg, var(--tha-navy))', color: 'var(--tha-lime)' },
    lime: { background: 'var(--btn-bg, var(--tha-lime))', color: 'var(--tha-navy)' },
    ghost: { background: 'var(--btn-bg, transparent)', color: 'var(--tha-navy)', border: '1.5px solid var(--tha-navy)' },
    ghostLight: { background: 'var(--btn-bg, transparent)', color: 'var(--tha-paper)', border: '1.5px solid var(--tha-paper)' },
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={['tha-btn', `tha-btn--${variant}`, className].filter(Boolean).join(' ')}
      style={{ ...base, ...variants[variant], ...style }}
      {...props}
    >
      {children}
    </button>
  );
}

