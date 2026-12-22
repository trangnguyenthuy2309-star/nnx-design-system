import React from 'react';

/**
 * NNX Super Graphic — the X-mark repeated into a corner cluster: dense at the
 * corner, sparse outward. Mandatory brand decoration. Renders an absolutely
 * positioned layer; place inside a `position:relative` container.
 */
export function SuperGraphic({
  corner = 'bottom-left',   // 'bottom-left' | 'top-right' | 'bottom-right' | 'top-left'
  tone = 'light',           // 'light' (light-green, for dark bg) | 'green' | 'white'
  xSrc,                     // explicit asset url for the tinted X png
  size = 220,               // px of the largest X
  baseOpacity = 0.9,
  style = {},
  ...rest
}) {
  const defaults = {
    light: 'assets/brand/super-graphic-x-lightgreen.png',
    green: 'assets/brand/super-graphic-x-green.png',
    white: 'assets/brand/super-graphic-x-white.png',
  };
  const url = xSrc || defaults[tone];

  // Three Xs: large/dense → small/sparse, fanning out from the corner.
  const cluster = [
    { s: 1.0, off: -0.18, op: baseOpacity },
    { s: 0.62, off: 0.42, op: baseOpacity * 0.55 },
    { s: 0.38, off: 0.92, op: baseOpacity * 0.32 },
  ];

  const vertical = corner.startsWith('top') ? 'top' : 'bottom';
  const horizontal = corner.endsWith('left') ? 'left' : 'right';

  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', [vertical]: 0, [horizontal]: 0, width: size * 2.2, height: size * 2.2,
        pointerEvents: 'none', overflow: 'hidden', ...style }}
      {...rest}
    >
      {cluster.map((c, i) => (
        <img
          key={i}
          src={url}
          alt=""
          style={{
            position: 'absolute',
            [vertical]: `${c.off * size}px`,
            [horizontal]: `${c.off * size}px`,
            width: `${c.s * size}px`,
            height: 'auto',
            opacity: c.op,
          }}
        />
      ))}
    </div>
  );
}
