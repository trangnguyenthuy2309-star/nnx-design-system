import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. 'cta' = gold (primary action), 'primary' = solid green, plus outline/ghost. @default 'cta' */
  variant?: 'cta' | 'primary' | 'outline' | 'ghost';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Pill (fully rounded) vs rounded-rect. @default true */
  pill?: boolean;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Primary interactive control for NNX. Gold CTA for the single most important
 * action; solid green for brand actions; outline/ghost for secondary.
 * @startingPoint section="Core" subtitle="Gold CTA & green action buttons" viewport="700x200"
 */
export function Button(props: ButtonProps): React.JSX.Element;
