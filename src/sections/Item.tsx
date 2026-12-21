import type { PropsWithChildren, ReactNode } from 'react';

export const Section = ({ id, title, note, children }: PropsWithChildren<{ id: string; title: string; note?: string }>) => (
  <section className="sg-section" id={id}>
    <h2 className="sg-h">{title} {note && <span>{note}</span>}</h2>
    {children}
  </section>
);

/** One example, with the classes it uses under it. */
export const Item = ({ cap, children }: PropsWithChildren<{ cap: ReactNode }>) => (
  <div className="sg-item">
    {children}
    <span className="sg-cap">{cap}</span>
  </div>
);
