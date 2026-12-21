import type { PropsWithChildren, ReactNode } from 'react';

export const Section = ({ id, title, note, children }: PropsWithChildren<{ id: string; title: string; note?: string }>) => (
  <section className="sg-section" id={id}>
    <h2 className="sg-h">{title} {note && <span>{note}</span>}</h2>
    {children}
  </section>
);

/** One example: its docs on the left, the live thing on the right. */
export const Item = ({ cap, children }: PropsWithChildren<{ cap: ReactNode }>) => (
  <div className="sg-item">
    <span className="sg-cap">{cap}</span>
    <div className="sg-ex">{children}</div>
  </div>
);
