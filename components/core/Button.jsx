import React from 'react';

/**
 * NNX Button — primary actions use the gold CTA fill; brand actions use
 * solid green. Pill-shaped by brand default.
 */
export function Button({
  variant = 'cta',          // 'cta' | 'primary' | 'outline' | 'ghost'
  size = 'md',              // 'sm' | 'md' | 'lg'
  pill = true,
  fullWidth = false,
  leadingIcon = null,
  trailingIcon = null,
  disabled = false,
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '8px 16px', fontSize: 'var(--fs-body-sm)', gap: '6px' },
    md: { padding: '12px 24px', fontSize: 'var(--fs-body)', gap: '8px' },
    lg: { padding: '16px 32px', fontSize: 'var(--fs-body-lg)', gap: '10px' },
  };

  const variants = {
    cta: {
      background: 'var(--cta-bg)',
      color: 'var(--cta-text)',
      border: '2px solid transparent',
      boxShadow: 'var(--shadow-cta)',
    },
    primary: {
      background: 'var(--nnx-green)',
      color: 'var(--text-on-brand)',
      border: '2px solid transparent',
      boxShadow: 'var(--shadow-sm)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--nnx-green-deep)',
      border: '2px solid var(--nnx-green)',
      boxShadow: 'none',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--nnx-green-deep)',
      border: '2px solid transparent',
      boxShadow: 'none',
    },
  };

  return (
    <button
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: sizes[size].gap,
        padding: sizes[size].padding,
        fontSize: sizes[size].fontSize,
        fontFamily: 'var(--font-brand)',
        fontWeight: 'var(--fw-bold)',
        lineHeight: 1,
        letterSpacing: '0.01em',
        borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        width: fullWidth ? '100%' : 'auto',
        transition: 'transform var(--dur-fast) var(--ease-standard), filter var(--dur-fast) var(--ease-standard)',
        ...variants[variant],
        ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = 'brightness(1.05)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}
      {...rest}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
