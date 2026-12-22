// The rules and tokens.
import type { CSSProperties, ReactNode } from 'react';
import { Item } from './Item';
import { RULES } from './rules';
import { Drawer } from '../components/Drawer';
import { Icon } from '../components/Icon';
import { Selector } from '../components/Selector';
import { useTooltip } from '../components/Tooltip';

const Box = ({ className = '', style, children }: { className?: string; style?: CSSProperties; children?: ReactNode }) =>
    <div className={className} style={{ width: 48, height: 24, display: 'grid', placeItems: 'center', ...style }}>{children}</div>;

const PIXELS = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4" shape-rendering="crispEdges"><rect width="4" height="4" fill="%232C4F70"/><rect x="1" y="1" width="2" height="2" fill="%23D8C9A0"/><rect x="3" width="1" height="1" fill="%238A5A2B"/></svg>';

/** Each rule shown working, by its number in xpol.css. */
const SHOWN: Record<number, (tip: ReturnType<typeof useTooltip>) => ReactNode> = Object.fromEntries(Object.entries({
    1: <div className="row gap-3"><Box className="edge-dim" /><div className="sg-onchecker" style={{ padding: '6px 6px 6px 24px' }}><Box className="glass">chrome</Box></div></div>,
    2: <div className="row gap-3" style={{ alignItems: 'center' }}><button className="btn">Button</button><input className="inputbox" defaultValue="input" style={{ width: 64 }} /><span className="check on" /></div>,
    3: <div className="row gap-3"><Box className="edge-dim">rest</Box><Box className="edge">hover</Box><Box className="edge-hi">active</Box></div>,
    4: <div className="row gap-3" style={{ alignItems: 'baseline' }}><span>Quartz</span><b>Quartz</b><span className="muted">Quartz</span><span className="small muted">10px</span></div>,
    5: <div className="row" style={{ alignItems: 'flex-end', gap: 8 }}>{[2, 4, 8].map(g => <div key={g} className="row" style={{ gap: g }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 20, background: 'var(--fill-3)' }} />)}</div>)}</div>,
    6: <div className="row gap-3">{['--fill-1', '--fill-2', '--fill-3'].map(f => <Box key={f} style={{ background: `var(${f})` }} />)}</div>,
    7: <div className="row gap-3" style={{ alignItems: 'center' }}><button>hover me</button><div className="option-list-item">hover me</div></div>,
    8: <div className="row gap-3" style={{ alignItems: 'center' }}><span className="tag">0.52</span><Box style={{ outline: '2px solid var(--blue)', outlineOffset: -2 }} /><div style={{ width: 24, height: 3, background: 'var(--red)' }} /><span>TS-027<span className="unsaved" /></span><span style={{ color: 'var(--danger)' }}>Delete</span></div>,
    9: <div className="sg-demo image" style={{ outline: 'none', padding: '8px 12px' }}><span className="text-outline">250 µm</span></div>,
    10: <div className="row gap-3"><img src={PIXELS} width={24} height={24} style={{ imageRendering: 'pixelated' }} alt="" /><Box className="checker" /><Box className="hatch" /></div>,
    11: <div style={{ width: 160 }}><Drawer title="CANVAS" count={2} startClosed /></div>,
    12: <div className="row gap-3"><Selector options={[{ value: 'µm' }, { value: 'mm' }]} value="µm" onChange={() => {}} /><Selector empty options={[{ value: 'Granite' }]} value="" placeholder="No scope" onChange={() => {}} /></div>,
    14: <div className="row gap-3">{['check', 'cog', 'folder', 'user'].map(i => <Icon key={i} name={i} />)}</div>,
    16: <span><span className="muted">ANGLE </span>--</span>,
    17: <span>2026-12-17 16:57</span>,
}).map(([n, shown]) => [n, () => shown]));
SHOWN[15] = tip => <div className="btn edge" {...tip(<b>UNDO</b>)}>hover me</div>;

export const Rules = () => {
    const tip = useTooltip();
    return (
        <section className="sg-section" id="rules">
            <h2 className="sg-h">Rules</h2>
            <div className="sg-demo rules">
                {RULES.map(r => (
                    <Item key={r.n} cap={<><i>{String(r.n).padStart(2, '0')}</i>{r.name}</>}>{SHOWN[r.n]?.(tip)}</Item>
                ))}
            </div>
        </section>
    );
};

export const Colour = () => (
    <section className="sg-section" id="colour">
        <h2 className="sg-h">Colour</h2>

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
            <div className="sg-sw"><div style={{ background: 'var(--pending)' }}></div><div>--pending<small>#F0C030 · not yet saved</small></div></div>
            <div className="sg-sw"><div style={{ background: 'var(--danger)' }}></div><div>--danger<small>#FF5555 · destructive</small></div></div>
        </div>
    </section>
);

export const Type = () => (
    <section className="sg-section" id="type">
        <h2 className="sg-h">Type</h2>
        <div className="sg-demo">
            <Item><span className="display">Mosaic</span></Item>
            <Item><span style={{ fontSize: '22px' }} className="wide">SIGN IN</span></Item>
            <Item>Quartz 42.7% of area</Item>
            <Item><span className="bold">LAYER 3</span></Item>
            <Item><span className="muted">µm / px</span></Item>
            <Item><span style={{ fontSize: '11px' }} className="light">Plagioclase</span></Item>
            <Item><span className="small">CANVAS</span></Item>
            <Item><span className="note">Drop an image here</span></Item>
            <Item><span className="wide small">Continue</span></Item>
            <Item><span className="error">Wrong password</span></Item>
        </div>
        <div className="sg-demo image">
            <span className="text-outline">250 µm</span>
            <span className="text-outline-soft">250 µm</span>
            <span>250 µm</span>
        </div>
    </section>
);

const SPACES: [token: string, px: number][] = [['--s-1', 2], ['--s-2', 4], ['--s-3', 8], ['--s-4', 16], ['--s-5', 24], ['--s-6', 32]];
const HEIGHTS: [token: string, px: number, use: string][] = [
    ['--h-sm', 16, 'list row'], ['--h', 20, 'every other row and control; drawer header'], ['--h-md', 24, 'list header, window title bar; chip, ruler'],
    ['--h-lg', 32, 'toolbar'], ['--h-xl', 34, 'large input'],
];
const SWATCH = { width: 96, height: 48 };

export const Space = () => (
    <section className="sg-section" id="space">
        <h2 className="sg-h">Space &amp; size</h2>
        <div className="sg-demo">
            {SPACES.map(([t, px]) => <Item key={t}><div className="sg-bar" style={{ width: px }} /></Item>)}
        </div>
        <h3 className="sg-sub">Heights</h3>
        <div className="sg-demo">
            {HEIGHTS.map(([t, px]) => <Item key={t}><div className="sg-hbox" style={{ height: px }}>{px}</div></Item>)}
        </div>
    </section>
);

export const Lines = () => (
    <section className="sg-section" id="lines">
        <h2 className="sg-h">Lines &amp; surfaces</h2>
        <div className="sg-demo">
            <Item><div className="edge-dim" style={SWATCH} /></Item>
            <Item><div className="edge" style={SWATCH} /></Item>
            <Item><div className="edge-hi" style={SWATCH} /></Item>
            <Item><div style={{ ...SWATCH, outline: '2px solid var(--blue)', outlineOffset: -2 }} /></Item>
            <Item><div className="edge-dashed" style={SWATCH} /></Item>
        </div>
        <h3 className="sg-sub">Glass and patterns</h3>
        <div className="sg-demo">
            <Item><div className="sg-demo image" style={{ outline: 'none', padding: 8 }}><Box className="glass edge" style={{ width: 120, height: 32 }}>.glass</Box></div></Item>
            <Item><div className="checker" style={SWATCH} /></Item>
            <Item><div className="hatch edge-dim" style={SWATCH} /></Item>
        </div>
    </section>
);
