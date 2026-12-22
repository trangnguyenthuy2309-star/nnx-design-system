import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface tone. 'brand' = solid green, 'deep' = green gradient. @default 'plain' */
  tone?: 'plain' | 'soft' | 'brand' | 'deep';
  /** @default 'sm' */
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  /** @default 'lg' */
  padding?: 'sm' | 'md' | 'lg';
  /** @default 'lg' */
  radius?: 'sm' | 'md' | 'lg' | 'xl';
  children?: React.ReactNode;
}

/**
 * Rounded surface container. White by default with soft green-tinted shadow;
 * brand/deep tones for green feature cards.
 * @startingPoint section="Core" subtitle="Rounded surface cards" viewport="700x320"
 */
export function Card(props: CardProps): React.JSX.Element;
