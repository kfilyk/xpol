import type { PropsWithChildren, ReactNode } from 'react';

export const Section = ({ id, title, children }: PropsWithChildren<{ id: string; title: string }>) => (
  <section className="sg-section" id={id}>
    <h2 className="sg-h">{title}</h2>
    {children}
  </section>
);

/** One example, live. `cap`: a sentence beside it, for the rules only; what a class is for is in xpol.css. */
export const Item = ({ cap, children }: PropsWithChildren<{ cap?: ReactNode }>) => (
  <div className="sg-item">
    {cap && <span className="sg-cap">{cap}</span>}
    <div className="sg-ex">{children}</div>
  </div>
);
