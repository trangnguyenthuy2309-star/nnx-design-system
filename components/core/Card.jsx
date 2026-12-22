import React from 'react';

/** NNX surface card. White by default; `tone="brand"` for green hero cards. */
export function Card({
  tone = 'plain',     // 'plain' | 'soft' | 'brand' | 'deep'
  elevation = 'sm',   // 'none' | 'sm' | 'md' | 'lg'
  padding = 'lg',     // 'sm' | 'md' | 'lg'
  radius = 'lg',      // 'sm' | 'md' | 'lg' | 'xl'
  children,
  style = {},
  ...rest
}) {
  const tones = {
    plain: { background: 'var(--surface-card)', color: 'var(--text-body)', border: '1px solid var(--border-subtle)' },
    soft:  { background: 'var(--green-050)', color: 'var(--text-body)', border: '1px solid var(--green-100)' },
    brand: { background: 'var(--nnx-green)', color: 'var(--text-on-brand)', border: '1px solid transparent' },
    deep:  { background: 'var(--gradient-brand)', color: 'var(--text-on-brand)', border: '1px solid transparent' },
  };
  const pads = { sm: 'var(--space-4)', md: 'var(--space-6)', lg: 'var(--space-8)' };
  const elevs = { none: 'none', sm: 'var(--shadow-sm)', md: 'var(--shadow-md)', lg: 'var(--shadow-lg)' };
  const radii = { sm: 'var(--radius-sm)', md: 'var(--radius-md)', lg: 'var(--radius-lg)', xl: 'var(--radius-xl)' };

  return (
    <div
      style={{
        borderRadius: radii[radius],
        padding: pads[padding],
        boxShadow: elevs[elevation],
        fontFamily: 'var(--font-brand)',
        ...tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
