import type { CSSProperties } from 'react';

/** A 4px bar filled to `value` (0 to 1). Leave `value` out for busy: a block steps across. */
export const Progress = ({ value }: { value?: number }) => (
  <div
    className={`progress${value === undefined ? ' busy' : ''}`}
    style={{ '--value': value } as CSSProperties}
    role="progressbar" aria-valuemin={0} aria-valuemax={1} aria-valuenow={value}
  ><span /></div>
);
