// The rules and tokens.
import type { CSSProperties, ReactNode } from 'react';
import { Item } from './Item';

const Box = ({ className = '', style, children }: { className?: string; style?: CSSProperties; children?: ReactNode }) =>
    <div className={className} style={{ width: 48, height: 24, display: 'grid', placeItems: 'center', ...style }}>{children}</div>;

const PIXELS = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4" shape-rendering="crispEdges"><rect width="4" height="4" fill="%232C4F70"/><rect x="1" y="1" width="2" height="2" fill="%23D8C9A0"/><rect x="3" width="1" height="1" fill="%238A5A2B"/></svg>';

export const Rules = () => (
    <section className="sg-section" id="rules">
        <h2 className="sg-h">Rules <span>ten habits that make a screen look like it belongs</span></h2>
        <div className="sg-demo rules">
            <Item cap={<><b><i>01</i>Black field</b>The page is #000000. Chrome floating over content is 75% black with an 8px blur. Nothing is grey-filled.</>}>
                <div className="row gap-3"><Box style={{ background: 'var(--bg)', outline: '1px solid var(--line-dim)' }} /><div className="sg-onchecker" style={{ padding: '6px 6px 6px 24px' }}><Box className="glass">chrome</Box></div></div>
            </Item>
            <Item cap={<><b><i>02</i>Square</b>border-radius is always 0. Buttons, inputs, thumbs, scrollbars, slider handles.</>}>
                <div className="row gap-3" style={{ alignItems: 'center' }}><button className="btn">Button</button><input className="inputbox" defaultValue="input" style={{ width: 64 }} /><span className="check on" /></div>
            </Item>
            <Item cap={<><b><i>03</i>Hairlines, drawn inside</b>Edges are 1px <code>outline</code> with <code>outline-offset: -1px</code>, so a line never changes a size. Dim → white on hover → 2px when active.</>}>
                <div className="row gap-3"><Box className="edge-dim">rest</Box><Box className="edge">hover</Box><Box className="edge-hi">active</Box></div>
            </Item>
            <Item cap={<><b><i>04</i>One typeface, one size</b>IBM Plex Mono 12px, tracked -0.5px. Secondary text is 10px. Hierarchy is brightness and weight, not size.</>}>
                <div className="row gap-3" style={{ alignItems: 'baseline' }}><span>Quartz</span><b>Quartz</b><span className="muted">Quartz</span><span className="small muted">10px</span></div>
            </Item>
            <Item cap={<><b><i>05</i>2 / 4 / 8</b>All spacing is 2, 4 or 8px. Controls are 20px tall, bars 32px.</>}>
                <div className="row" style={{ alignItems: 'flex-end', gap: 8 }}>{[2, 4, 8].map(g => <div key={g} className="row" style={{ gap: g }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 20, background: 'var(--fill-3)' }} />)}</div>)}</div>
            </Item>
            <Item cap={<><b><i>06</i>White at low alpha</b>The only fill is white: 10% for a field, 20% for hover, 40% for a line.</>}>
                <div className="row gap-3">{['--fill-1', '--fill-2', '--fill-3'].map(f => <Box key={f} style={{ background: `var(${f})` }} />)}</div>
            </Item>
            <Item cap={<><b><i>07</i>Instant</b>No transitions. Hover either lifts opacity 50% → 100% or inverts to white with black text.</>}>
                <div className="row gap-3" style={{ alignItems: 'center' }}><button>hover me</button><div className="option-list-item">hover me</div></div>
            </Item>
            <Item cap={<><b><i>08</i>Colour is information</b>Green: a live, editable value. Blue: selection and focus. Red: the thing being dragged. Pink-red: destructive.</>}>
                <div className="row gap-3" style={{ alignItems: 'center' }}><span className="tag">0.52</span><Box style={{ outline: '2px solid var(--blue)', outlineOffset: -2 }} /><div style={{ width: 24, height: 3, background: 'var(--red)' }} /><span style={{ color: 'var(--danger)' }}>Delete</span></div>
            </Item>
            <Item cap={<><b><i>09</i>Hard text outline</b>Text over imagery gets a 1px black outline on four sides, never a soft shadow.</>}>
                <div className="sg-demo image" style={{ outline: 'none', padding: '8px 12px' }}><span className="text-outline">250 µm</span></div>
            </Item>
            <Item cap={<><b><i>10</i>Pixels stay pixels</b>Images render pixelated. Disabled things get a checkerboard or a hatch, not a grey wash.</>}>
                <div className="row gap-3"><img src={PIXELS} width={24} height={24} style={{ imageRendering: 'pixelated' }} alt="" /><Box className="checker" /><Box className="hatch" /></div>
            </Item>
        </div>
    </section>
);

export const Colour = () => (
    <section className="sg-section" id="colour">
        <h2 className="sg-h">Colour <span>tokens in :root</span></h2>

        <h3 className="sg-sub">Surfaces &amp; fills</h3>
        <div className="sg-swatches">
            <div className="sg-sw"><div style={{ background: 'var(--bg)' }}></div><div>--bg<small>#000000</small></div></div>
            <div className="sg-sw"><div className="sg-onchecker"><div style={{ height: '100%', background: 'var(--glass)' }}></div></div><div>--glass<small>#000000C0 + blur 8px</small></div></div>
            <div className="sg-sw"><div className="sg-onchecker"><div style={{ height: '100%', background: 'var(--scrim)' }}></div></div><div>--scrim<small>#00000080</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--field)' }}></div><div>--field<small>#0A0A0A</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--fill-1)' }}></div><div>--fill-1<small>#FFFFFF10 · field</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--fill-2)' }}></div><div>--fill-2<small>#FFFFFF20 · hover</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--fill-3)' }}></div><div>--fill-3<small>#FFFFFF40</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--fg)' }}></div><div>--fg<small>#FFFFFF · inverted</small></div></div>
        </div>

        <h3 className="sg-sub">Lines</h3>
        <div className="sg-swatches">
            <div className="sg-sw"><div style={{ background: 'var(--line-dim)' }}></div><div>--line-dim<small>#242424 · resting edge</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--line-soft)' }}></div><div>--line-soft<small>#333333 · large input</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--line)' }}></div><div>--line<small>#FFFFFF40 · divider</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--line-mid)' }}></div><div>--line-mid<small>#FFFFFF80 · hover</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--line-hi)' }}></div><div>--line-hi<small>#FFFFFF · active</small></div></div>
        </div>

        <h3 className="sg-sub">Text</h3>
        <div className="sg-swatches">
            <div className="sg-sw"><div style={{ background: 'var(--text)' }}></div><div>--text<small>#FFFFFF</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--text-2)' }}></div><div>--text-2<small>#C0C0C0 · items, units</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--text-3)' }}></div><div>--text-3<small>#808080 · notes</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--text-4)' }}></div><div>--text-4<small>#666666 · placeholder</small></div></div>
        </div>

        <h3 className="sg-sub">Signal</h3>
        <div className="sg-swatches">
            <div className="sg-sw"><div style={{ background: 'var(--green)' }}></div><div>--green<small>#2C9F70 · editable value</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--green-hi)' }}></div><div>--green-hi<small>#4CAF50 · selected tool</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--blue)' }}></div><div>--blue<small>#2563EB · selection, focus</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--red)' }}></div><div>--red<small>#E03010 · drag handle</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--danger)' }}></div><div>--danger<small>#FF5555 · destructive</small></div></div>
        </div>
    </section>
);

export const Type = () => (
    <section className="sg-section" id="type">
        <h2 className="sg-h">Type <span>IBM Plex Mono · Geist Mono for the app name only</span></h2>
        <table className="sg-table"><tbody>
            <tr><th>Sample</th><th>Token / class</th><th>Use</th></tr>
            <tr><td><span className="display">Mosaic</span></td><td><code>.display</code> · --fs-lg 20px</td><td>App name. Geist Mono.</td></tr>
            <tr><td><span style={{ fontSize: '22px' }} className="wide">SIGN IN</span></td><td><code>.panel-title</code> · --fs-xl 22px</td><td>Title of a sign-in panel. 600, tracked 2px.</td></tr>
            <tr><td>Quartz 42.7% of area</td><td>--fs 12px</td><td>Everything. Tracked -0.5px.</td></tr>
            <tr><td><span className="bold">LAYER 3</span></td><td><code>.bold</code></td><td>Window titles, active chips.</td></tr>
            <tr><td><span className="muted">µm / px</span></td><td><code>.muted</code> · --text-2</td><td>Units, menu items at rest.</td></tr>
            <tr><td><span style={{ fontSize: '11px' }} className="light">Plagioclase</span></td><td><code>.stats</code> · --fs-sm 11px</td><td>Dense tables; labels lighter weight.</td></tr>
            <tr><td><span className="small">CANVAS</span></td><td><code>.small</code> · --fs-xs 10px</td><td>Drawer headers, counts, values on sliders.</td></tr>
            <tr><td><span className="note">Drop an image here</span></td><td><code>.note</code></td><td>Hints and empty states. 10px italic grey.</td></tr>
            <tr><td><span className="wide small">Continue</span></td><td><code>.wide</code></td><td>Uppercase calls to action. Tracked 2px.</td></tr>
            <tr><td><span className="error">Wrong password</span></td><td><code>.error</code></td><td>Error text.</td></tr>
        </tbody></table>

        <h3 className="sg-sub">Over imagery: <code>.text-outline</code> and <code>.text-outline-soft</code></h3>
        <div className="sg-demo image">
            <span className="text-outline">250 µm · .text-outline</span>
            <span className="text-outline-soft">250 µm · .text-outline-soft</span>
            <span>250 µm · none</span>
        </div>
    </section>
);

export const Space = () => (
    <section className="sg-section" id="space">
        <h2 className="sg-h">Space &amp; size <span>2 / 4 / 8, then doubles</span></h2>
        <div className="sg-demo">
            <div className="sg-item"><div className="sg-bar" style={{ width: '2px' }}></div><span className="sg-cap">--s-1 · 2</span></div>
            <div className="sg-item"><div className="sg-bar" style={{ width: '4px' }}></div><span className="sg-cap">--s-2 · 4</span></div>
            <div className="sg-item"><div className="sg-bar" style={{ width: '8px' }}></div><span className="sg-cap">--s-3 · 8</span></div>
            <div className="sg-item"><div className="sg-bar" style={{ width: '16px' }}></div><span className="sg-cap">--s-4 · 16</span></div>
            <div className="sg-item"><div className="sg-bar" style={{ width: '24px' }}></div><span className="sg-cap">--s-5 · 24</span></div>
            <div className="sg-item"><div className="sg-bar" style={{ width: '32px' }}></div><span className="sg-cap">--s-6 · 32</span></div>
        </div>
        <h3 className="sg-sub">Heights</h3>
        <div className="sg-demo" style={{ alignItems: 'flex-end' }}>
            <div className="sg-item"><div className="sg-hbox" style={{ height: '16px' }}>16</div><span className="sg-cap">--h-xs · drawer header</span></div>
            <div className="sg-item"><div className="sg-hbox" style={{ height: '18px' }}>18</div><span className="sg-cap">--h-sm · list row</span></div>
            <div className="sg-item"><div className="sg-hbox" style={{ height: '20px' }}>20</div><span className="sg-cap">--h · control, title bar</span></div>
            <div className="sg-item"><div className="sg-hbox" style={{ height: '24px' }}>24</div><span className="sg-cap">--h-md · chip, ruler</span></div>
            <div className="sg-item"><div className="sg-hbox" style={{ height: '32px' }}>32</div><span className="sg-cap">--h-lg · toolbar</span></div>
            <div className="sg-item"><div className="sg-hbox" style={{ height: '34px' }}>34</div><span className="sg-cap">--h-xl · large input</span></div>
        </div>
    </section>
);

export const Lines = () => (
    <section className="sg-section" id="lines">
        <h2 className="sg-h">Lines &amp; surfaces <span>outlines inside the box</span></h2>
        <div className="sg-demo">
            <div className="sg-item"><div className="edge-dim" style={{ width: '96px', height: '48px' }}></div><span className="sg-cap">.edge-dim · rest</span></div>
            <div className="sg-item"><div className="edge" style={{ width: '96px', height: '48px' }}></div><span className="sg-cap">.edge · chrome</span></div>
            <div className="sg-item"><div className="edge-hi" style={{ width: '96px', height: '48px' }}></div><span className="sg-cap">.edge-hi · active</span></div>
            <div className="sg-item"><div style={{ width: '96px', height: '48px', outline: '2px solid var(--blue)', outlineOffset: '-2px' }}></div><span className="sg-cap">2px --blue · selected</span></div>
            <div className="sg-item"><div className="edge-dashed" style={{ width: '96px', height: '48px' }}></div><span className="sg-cap">.edge-dashed · empty</span></div>
        </div>
        <h3 className="sg-sub">Glass and patterns</h3>
        <div className="sg-demo image">
            <div className="sg-item"><div className="glass edge" style={{ width: '120px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>.glass</div></div>
            <div className="sg-item"><div className="checker" style={{ width: '120px', height: '48px', backgroundColor: '#000' }}></div><span className="sg-cap text-outline" style={{ color: '#fff' }}>.checker</span></div>
            <div className="sg-item"><div className="hatch edge-dim" style={{ width: '120px', height: '48px', backgroundColor: '#000' }}></div><span className="sg-cap text-outline" style={{ color: '#fff' }}>.hatch</span></div>
        </div>
    </section>
);
