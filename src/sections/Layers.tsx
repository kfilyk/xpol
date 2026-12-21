// The layer list: drawers, thumbnails and their sliders, working on a picture.
import { useState } from 'react';
import { Drawer } from '../components/Drawer';
import { Slider } from '../components/Slider';
import { Item, Section } from './Item';
import { Blocks, PICTURES } from './data';

/** Which example layers have changes not saved: PPOL unsaved, REF failed to save. */
const UNSAVED: Record<string, string> = { PPOL: '', REF: 'error' };

export function useLayerStack() {
  /** Each image's share of the picture, summing to 1. Alone, an image's share is its opacity. */
  const [weights, setWeights] = useState<Record<string, number>>({ XPOL: 1 });
  const [order, setOrder] = useState(PICTURES.map(p => p.name));
  const [grid, setGrid] = useState(0.5);

  const select = (name: string, add: boolean) => {
    const now = Object.keys(weights);
    const next = !add ? [name] : now.includes(name) ? now.filter(n => n !== name) : [...now, name];
    if (next.length) setWeights(Object.fromEntries(next.map(n => [n, 1 / next.length])));
  };
  const setWeight = (name: string, value: number) => {
    const others = Object.keys(weights).filter(n => n !== name);
    if (!others.length) { setWeights({ [name]: value }); return; }
    // Never quite 1, so the others keep their proportions.
    const weight = Math.min(value, 1 - 1e-6);
    const rest = others.reduce((t, n) => t + weights[n], 0);
    setWeights({
      ...Object.fromEntries(others.map(n => [n, (1 - weight) * (rest > 0 ? weights[n] / rest : 1 / others.length)])),
      [name]: weight,
    });
  };
  return { weights, select, setWeight, order, setOrder, grid, setGrid };
}
export type LayerStack = ReturnType<typeof useLayerStack>;

export const LayerList = ({ weights, select, setWeight, order, setOrder, grid, setGrid }: LayerStack) => {
  const [dragged, setDragged] = useState<string | null>(null);
  const [mark, setMark] = useState<{ name: string; after: boolean } | null>(null);
  const single = Object.keys(weights).length === 1;

  const drop = () => {
    if (dragged && mark && dragged !== mark.name) {
      const next = order.filter(n => n !== dragged);
      next.splice(next.indexOf(mark.name) + (mark.after ? 1 : 0), 0, dragged);
      setOrder(next);
    }
    setDragged(null); setMark(null);
  };

  return (
    <div className="col gap-1">
      <Drawer title="CANVAS" count={1}>
        <div className="thumb-row">
          <div className="thumb active" style={{ background: '#000' }}>
            <div className="grid-lines" style={{ aspectRatio: '3 / 2', opacity: Math.max(0.15, grid) }} />
          </div>
          <Slider type="OPACITY" value={grid} onChange={setGrid} label="Grid opacity" />
        </div>
      </Drawer>
      <Drawer title="IMAGES" count={order.length}>
        {order.map(name => (
          <div key={name} className="thumb-row">
            <div
              className={`thumb${name in weights ? ' active' : ''}${mark?.name === name && dragged !== name ? (mark.after ? ' drop-after' : ' drop-before') : ''}`}
              onClick={e => select(name, e.metaKey || e.ctrlKey)}
              draggable
              onDragStart={e => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', name); setDragged(name); }}
              onDragOver={e => {
                if (!dragged) return;
                e.preventDefault();
                const r = e.currentTarget.getBoundingClientRect();
                setMark({ name, after: e.clientY > r.top + r.height / 2 });
              }}
              onDrop={e => { e.preventDefault(); drop(); }}
              onDragEnd={() => { setDragged(null); setMark(null); }}
            >
              <Blocks colours={PICTURES.find(p => p.name === name)!.colours} />
              {name in UNSAVED && <span className={`unsaved corner ${UNSAVED[name]}`} />}
              <span className="small text-outline" style={{ position: 'absolute', left: 5, bottom: 4 }}>{name}</span>
            </div>
            <Slider
              type={single && name in weights ? 'OPACITY' : 'WEIGHT'}
              value={weights[name] ?? 0} onChange={w => setWeight(name, w)} label={`${name} share`}
            />
          </div>
        ))}
      </Drawer>
      <Drawer title="RESULTS" count={0} startClosed><div className="drawer-hint">Nothing yet</div></Drawer>
    </div>
  );
};

/** The weighted mean of the images. Each is laid over those before it with its
 *  share of the total so far, which comes to the same mean in any order. */
export const LayerPicture = ({ weights, grid }: LayerStack) => {
  let total = 0;
  const shares = Object.entries(weights);
  return (
    <div style={{ position: 'relative', aspectRatio: '3 / 2', background: '#000' }}>
      {shares.map(([name, w]) => {
        const opacity = shares.length === 1 ? w : w > 0 ? w / (total + w) : 0;
        total += w;
        return <Blocks key={name} colours={PICTURES.find(p => p.name === name)!.colours} style={{ position: 'absolute', inset: 0, height: '100%', opacity }} />;
      })}
      <div className="grid-lines" style={{ position: 'absolute', inset: 0, opacity: grid }} />
    </div>
  );
};

export const Drawers = () => {
  const stack = useLayerStack();
  return (
    <Section id="drawers" title="Drawers & thumbnails" note="a working layer list">
      <div className="sg-demo">
        <Item cap={<>.drawer › .drawer-header<br />.thumb-row › .thumb + .slider-bar<br />.thumb · .active · .selected · .drop-before · .drop-after<br />.drawer-hint</>}>
          <div className="edge" style={{ width: 148, padding: '2px 0', boxSizing: 'border-box' }}><LayerList {...stack} /></div>
        </Item>
        <Item cap={<>Click an image to show it alone. Cmd or Ctrl-click to blend several.<br />Drag a slider to change its share. Drag a thumbnail to reorder: the blend stays the same.</>}>
          <div className="edge" style={{ width: 360 }}><LayerPicture {...stack} /></div>
        </Item>
        <Item cap={<>.thumb.selected<br />selected, not in use</>}>
          <div className="thumb selected" style={{ width: 96 }}><Blocks colours={PICTURES[2].colours} /></div>
        </Item>
        <Item cap={<>.unsaved · .corner · .saving · .error<br />changes not saved: after a name, or on a thumbnail</>}>
          <div className="row gap-3">
            <span>TS-027<span className="unsaved" /></span>
            <span>TS-027<span className="unsaved saving" /></span>
            <span>TS-027<span className="unsaved error" /></span>
            {['', 'saving', 'error'].map(st => (
              <div key={st} className="thumb" style={{ width: 48 }}><Blocks colours={PICTURES[1].colours} /><span className={`unsaved corner ${st}`} /></div>
            ))}
          </div>
        </Item>
      </div>
    </Section>
  );
};
