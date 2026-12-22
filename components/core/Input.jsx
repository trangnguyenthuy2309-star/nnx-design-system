import React from 'react';

/** NNX text input with optional label & helper. */
export function Input({
  label,
  helper,
  error,
  leadingIcon = null,
  id,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const inputId = id || (label ? `nnx-in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--nnx-green)' : 'var(--border-strong)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-brand)', ...containerStyle }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: 'var(--fs-body-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-strong)' }}>
          {label}
        </label>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px',
        background: '#fff', border: `2px solid ${borderColor}`, borderRadius: 'var(--radius-md)',
        padding: '0 14px', transition: 'border-color var(--dur-fast) var(--ease-standard)',
        boxShadow: focus ? 'var(--ring-focus)' : 'none' }}>
        {leadingIcon}
        <input
          id={inputId}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent',
            fontFamily: 'var(--font-brand)', fontSize: 'var(--fs-body)', color: 'var(--text-strong)',
            padding: '12px 0', ...style }}
          {...rest}
        />
      </div>
      {(helper || error) && (
        <span style={{ fontSize: 'var(--fs-caption)', color: error ? 'var(--danger)' : 'var(--text-muted)' }}>
          {error || helper}
        </span>
      )}
    </div>
  );
}
