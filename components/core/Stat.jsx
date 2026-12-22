import React from 'react';

/** NNX stat / metric highlight — big number + label. Used for tech proof points. */
export function Stat({
  value,
  label,
  tone = 'green',   // 'green' | 'gold' | 'onBrand'
  align = 'left',
  style = {},
  ...rest
}) {
  const colors = {
    green:   { num: 'var(--nnx-green-deep)', lab: 'var(--text-muted)' },
    gold:    { num: 'var(--gold-600)', lab: 'var(--text-muted)' },
    onBrand: { num: '#fff', lab: 'rgba(255,255,255,0.85)' },
  };
  return (
    <div style={{ textAlign: align, fontFamily: 'var(--font-brand)', ...style }} {...rest}>
      <div style={{ fontSize: 'var(--fs-display-lg)', fontWeight: 'var(--fw-extrabold)',
        lineHeight: 1, letterSpacing: 'var(--ls-tight)', color: colors[tone].num }}>
        {value}
      </div>
      <div style={{ fontSize: 'var(--fs-body-sm)', fontWeight: 'var(--fw-medium)',
        marginTop: '8px', color: colors[tone].lab }}>
        {label}
      </div>
    </div>
  );
}
