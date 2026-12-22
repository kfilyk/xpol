// The sign-in panel, and how to use the stylesheet elsewhere.
import { useState } from 'react';
import { Item } from './Item';
import { BRIEF } from './rules';

export const Panel = () => (
    <section className="sg-section" id="panel">
        <h2 className="sg-h">Panel</h2>
        <div className="sg-demo">
            <Item>
                <div className="panel">
                    <h1 className="panel-title">MOSAIC</h1>
                    <input className="inputbox lg" placeholder="Email" />
                    <input className="inputbox lg" type="password" placeholder="Password" />
                    <button className="btn cta">Sign in</button>
                    <p className="error">Wrong email or password</p>
                    <p className="fineprint">Access is by invitation.</p>
                    <button className="btn hatched" style={{ marginTop: '16px' }}>Dev sign-in</button>
                </div>
            </Item>
        </div>
    </section>
);

/** The rules as text, to hand to an assistant in another project. They are read from xpol.css, so it is not printed here. */
export const Use = () => {
    const [copied, setCopied] = useState(false);
    return (
        <section className="sg-section" id="use">
            <h2 className="sg-h">Brief</h2>
            <div className="sg-demo">
                <Item><div className="btn edge" onClick={() => navigator.clipboard.writeText(BRIEF).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy the brief for an assistant'}</div></Item>
            </div>
        </section>
    );
};
