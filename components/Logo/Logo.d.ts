import * as React from 'react';

export interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** 'dark' for light surfaces, 'light' for green/dark surfaces. @default 'dark' */
  variant?: 'dark' | 'light';
  /** Explicit asset URL; overrides the variant default path. */
  src?: string;
  /** Pixel height (width auto). @default 48 */
  height?: number | string;
  alt?: string;
}

/** NNX logo lockup (PNG asset). Pass `src` to point at your copied logo file. */
export function Logo(props: LogoProps): React.JSX.Element;
