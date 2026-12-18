export function Button({
  children,
  onClick,
  variant = 'secondary',
  disabled = false,
  ariaLabel,
  className = '',
  type = 'button',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`btn btn--${variant} ${className}`}
    >
      {children}
    </button>
  );
}