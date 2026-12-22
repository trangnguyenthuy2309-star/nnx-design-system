import React from 'react';

/**
 * NNX logo lockup. Brand asset is a PNG — pass `src` pointing at the copied
 * logo file (dark for light surfaces, light for green surfaces).
 */
export function Logo({
  variant = 'dark',   // 'dark' (for light bg) | 'light' (for green bg)
  src,                // optional explicit override
  height = 48,
  alt = 'NNX Insurance',
  style = {},
  ...rest
}) {
  // Default relative paths assume assets/ sits beside the design-system root.
  const defaults = {
    dark: 'assets/logos/nnx-logo-dark-transparent.png',
    light: 'assets/logos/nnx-logo-light.png',
  };
  return (
    <img
      src={src || defaults[variant]}
      alt={alt}
      style={{ height: typeof height === 'number' ? `${height}px` : height, width: 'auto', display: 'block', ...style }}
      {...rest}
    />
  );
}
