import React from 'react';

const Button = ({
  children,
  onClick,
  variant = 'number',
  ariaLabel,
  className = '',
  disabled = false,
}) => {
  return (
    <button
      type="button"
      className={`calc-btn calc-btn--${variant} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;