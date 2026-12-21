// The rules and tokens: nothing here is interactive.

export const Rules = () => (
    <section className="sg-section" id="rules">
        <h2 className="sg-h">Rules <span>ten habits that make a screen look like it belongs</span></h2>
        <div className="sg-rules">
            <div><b><i>01</i>Black field</b>The page is #000000. Chrome floating over content is 75% black with an 8px blur. Nothing is grey-filled.</div>
            <div><b><i>02</i>Square</b>border-radius is always 0. Buttons, inputs, thumbs, scrollbars, slider handles.</div>
            <div><b><i>03</i>Hairlines, drawn inside</b>Edges are 1px <code>outline</code> with <code>outline-offset: -1px</code>, so a line never changes a size. Dim → white on hover → 2px when active.</div>
            <div><b><i>04</i>One typeface, one size</b>IBM Plex Mono 12px, tracked -0.5px. Secondary text is 10px. Hierarchy is brightness and weight, not size.</div>
            <div><b><i>05</i>2 / 4 / 8</b>All spacing is 2, 4 or 8px. Controls are 20px tall, bars 32px.</div>
            <div><b><i>06</i>White at low alpha</b>The only fill is white: 10% for a field, 20% for hover, 40% for a line.</div>
            <div><b><i>07</i>Instant</b>No transitions. Hover either lifts opacity 50% → 100% or inverts to white with black text.</div>
            <div><b><i>08</i>Colour is information</b>Green: a live, editable value. Blue: selection and focus. Red: the thing being dragged. Pink-red: destructive.</div>
            <div><b><i>09</i>Hard text outline</b>Text over imagery gets a 1px black outline on four sides, never a soft shadow.</div>
            <div><b><i>10</i>Pixels stay pixels</b>Images render pixelated. Disabled things get a checkerboard or a hatch, not a grey wash.</div>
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
