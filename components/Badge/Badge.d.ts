import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default 'green' */
  variant?: 'green' | 'gold' | 'deep' | 'neutral' | 'soft';
  /** @default 'md' */
  size?: 'sm' | 'md';
  children?: React.ReactNode;
}

/** Small pill label for status, category, or highlight tags. */
export function Badge(props: BadgeProps): React.JSX.Element;
