import * as React from 'react';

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
