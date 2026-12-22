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

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default 'green' */
  variant?: 'green' | 'gold' | 'deep' | 'neutral' | 'soft';
  /** @default 'md' */
  size?: 'sm' | 'md';
  children?: React.ReactNode;
}

/** Small pill label for status, category, or highlight tags. */
export function Badge(props: BadgeProps): React.JSX.Element;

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

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The big number, e.g. "60'", "24h", "100%". */
  value: React.ReactNode;
  /** Supporting label below. */
  label: React.ReactNode;
  /** @default 'green' */
  tone?: 'green' | 'gold' | 'onBrand';
  /** @default 'left' */
  align?: 'left' | 'center';
}

/** Big metric + label for tech proof points (bồi thường 60 phút, xử lý 24h…). */
export function Stat(props: StatProps): React.JSX.Element;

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
