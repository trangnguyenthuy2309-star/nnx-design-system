import * as React from 'react';

export interface SuperGraphicProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which corner the cluster anchors to. @default 'bottom-left' */
  corner?: 'bottom-left' | 'top-right' | 'bottom-right' | 'top-left';
  /** X tint. 'light' = light-green (on dark bg), 'green' (on white), 'white'. @default 'light' */
  tone?: 'light' | 'green' | 'white';
  /** Explicit asset URL for the tinted X PNG. */
  xSrc?: string;
  /** px size of the largest X. @default 220 */
  size?: number;
  /** Opacity of the densest X (others derive from it). @default 0.9 */
  baseOpacity?: number;
}

/**
 * Mandatory NNX brand decoration: the X-mark repeated into a corner cluster.
 * Absolutely positioned — place inside a position:relative container.
 */
export function SuperGraphic(props: SuperGraphicProps): React.JSX.Element;
