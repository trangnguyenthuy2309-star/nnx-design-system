import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  /** Error message — turns border/text red and overrides helper. */
  error?: string;
  leadingIcon?: React.ReactNode;
  containerStyle?: React.CSSProperties;
}

/** Text field with label, helper/error text, green focus ring. */
export function Input(props: InputProps): React.JSX.Element;
