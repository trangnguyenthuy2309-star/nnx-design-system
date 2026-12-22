import React from 'react';

/** NNX status / category pill. */
export function Badge({
  variant = 'green',   // 'green' | 'gold' | 'deep' | 'neutral' | 'soft'
  size = 'md',         // 'sm' | 'md'
  children,
  style = {},
  ...rest
}) {
  const variants = {
    green:   { background: 'var(--nnx-green)', color: '#fff' },
    gold:    { background: 'var(--nnx-gold)', color: 'var(--grey-900)' },
    deep:    { background: 'var(--nnx-green-deep)', color: '#fff' },
    soft:    { background: 'var(--green-100)', color: 'var(--nnx-green-deep)' },
    neutral: { background: 'var(--grey-100)', color: 'var(--grey-700)' },
  };
  const sizes = {
    sm: { padding: '3px 10px', fontSize: '11px' },
    md: { padding: '5px 14px', fontSize: 'var(--fs-body-sm)' },
  };
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        fontFamily: 'var(--font-brand)',
        fontWeight: 'var(--fw-bold)',
        lineHeight: 1.2,
        letterSpacing: '0.02em',
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
