// Tooltips, popovers and windows: all opened by what is on the page.
import { useState } from 'react';
import { Icon } from '../components/Icon';
import { Popover } from '../components/Popover';
import { Selector } from '../components/Selector';
import { useTooltip, type Side } from '../components/Tooltip';
import { Modal, Window } from '../components/Window';
import { Notice } from '../components/Notice';
import { Progress } from '../components/Progress';
import { ClassList } from './Controls';
import { Item, Section } from './Item';
import { LayerList, LayerPicture, useLayerStack } from './Layers';
import { MINERALS, Stats } from './data';

export const Tooltips = () => {
  const tip = useTooltip();
  return (
    <Section id="tooltips" title="Tooltips" note="the smallest popover: a word or two of text · hover these · never the HTML title attribute">
      <div className="sg-demo">
        <Item cap=".tooltip · what an icon does">
          <div className="row">
            <Icon name="plus" classes="button" {...tip('Add layer')} />
            <Icon name="check" classes="button" {...tip('Apply')} />
            <Icon name="grip" classes="button" {...tip('Move')} />
            <Icon name="close" classes="button" {...tip('Delete')} />
          </div>
        </Item>
        <Item cap=".top · .left · .right, or below without one">
          <div className="row gap-2">
            {(['bottom', 'top', 'left', 'right'] as Side[]).map(side => <span key={side} className="edge-dim" style={{ padding: '4px 8px' }} {...tip('Undo', side)}>{side}</span>)}
          </div>
        </Item>
        <Item cap="as it looks">
          <div className="tooltip" style={{ position: 'relative', marginTop: 8 }}>Undo</div>
        </Item>
      </div>
    </Section>
  );
};

export const Popovers = () => {
  const [visible, setVisible] = useState(true);
  const [rock, setRock] = useState('Gabbro');
  const [done, setDone] = useState('');
  const button = (label: string) => (open: boolean, toggle: () => void) =>
    <div className={`btn edge${open ? ' primary' : ''}`} onClick={toggle}>{label}</div>;
  return (
    <Section id="popovers" title="Popovers" note="click to open · Escape or a click outside closes">
      <div className="sg-demo">
        <Item cap=".popover-container › .control-row">
          <Popover width={190} anchor={button('Settings')}>
            <div style={{ padding: 4 }}>
              <div className="control-row"><span>Visible</span><span className={`check${visible ? ' on' : ''}`} onClick={() => setVisible(v => !v)} /></div>
              <div className="control-row"><span>Angle</span><input className="inputbox" defaultValue="67.5" style={{ width: 48, textAlign: 'right' }} /></div>
              <div className="control-row"><span>Rock</span><Selector editable options={[{ value: 'Granite' }, { value: 'Gabbro' }, { value: 'Schist' }]} value={rock} onChange={setRock} width={96} /></div>
            </div>
          </Popover>
        </Item>
        <Item cap=".popover-right › .option-list">
          <Popover side="right" anchor={button('Menu')}>
            {close => (
              <div className="option-list">
                {['Rename', 'Duplicate'].map(o => <div key={o} className="option-list-item" onClick={close}>{o}</div>)}
                <div className="option-list-item disabled">Merge down</div>
                <div className="option-list-item danger" onClick={close}>Delete</div>
              </div>
            )}
          </Popover>
        </Item>
        <Item cap={<>.cells › .cells-row › .cell · .cell.button<br />every control a box, split by 1px lines, like a window's title bar; 24px rows</>}>
          <LayerCells />
        </Item>
        <Item cap=".option-list.confirm › .confirm-message">
          <div className="row gap-3">
            <Popover anchor={button('Delete sample')}>
              {close => (
                <div className="option-list confirm" style={{ width: 200 }}>
                  <div className="confirm-message">Delete sample <b>TS-027</b> and its 6 layers?</div>
                  <div className="option-list-item" onClick={() => { setDone('Kept.'); close(); }}>Cancel</div>
                  <div className="option-list-item danger" onClick={() => { setDone('Deleted (not really).'); close(); }}>Delete</div>
                </div>
              )}
            </Popover>
            <span className="note">{done}</span>
          </div>
        </Item>
      </div>
    </Section>
  );
};

type WindowId = 'stats' | 'layers' | 'classes';
const TITLES: Record<WindowId, string> = { stats: 'STATS', layers: 'LAYERS', classes: 'CLASSES' };

export const Feedback = () => {
  const [shown, setShown] = useState<{ id: number; kind: 'info' | 'ok' | 'error'; text: string }[]>([]);
  const push = (kind: 'info' | 'ok' | 'error', text: string) => setShown(s => [...s, { id: Date.now(), kind, text }]);
  const [value, setValue] = useState(0.42);
  return (
    <Section id="notices" title="Notices & progress" note="click to send one to the corner · it closes itself; hover to keep it">
      <div className="sg-demo">
        <Item cap={<>.notice · .ok · .error › .notice-head · .notice-message<br />24px header: kind on the left, close on the right</>}>
          <div className="row gap-3">
            <div className="btn edge" onClick={() => push('info', 'Loadouts refreshed.')}>Info</div>
            <div className="btn edge" onClick={() => push('ok', 'Saved TS-027 and its 6 layers.')}>Done</div>
            <div className="btn edge" onClick={() => push('error', 'Upload failed: the server took longer than 300 s.')}>Error</div>
          </div>
        </Item>
        <Item cap={<>as it looks: a running job<br />.progress inside, .btn-row of actions</>}>
          <Notice title="Working 0:12" progress="busy" actions={<div className="btn danger">Cancel</div>}>Predicting TS-027 with the G-CNN...</Notice>
        </Item>
        <Item cap={<>save status, after a name: unsaved · saving · saved · failed<br />.unsaved · .saving · .saved · .error (the chevron's size and stroke)</>}>
          <div className="row gap-3">
            <span>TS-027<span className="unsaved" /></span>
            <span>TS-027<span className="unsaved saving" /></span>
            <span>TS-027<span className="unsaved saved" /></span>
            <span>TS-027<span className="unsaved error" /></span>
          </div>
        </Item>
        <Item cap={<>.progress · --value 0 to 1<br />.progress.busy: a block steps across</>}>
          <div style={{ width: 280 }} className="col gap-3">
            <div onClick={() => setValue(v => (v + 0.17) % 1)} style={{ cursor: 'pointer' }}><Progress value={value} /></div>
            <Progress />
          </div>
        </Item>
      </div>
      <div className="notices">
        {shown.map(n => <Notice key={n.id} kind={n.kind} timeout={4000} onClose={() => setShown(s => s.filter(x => x.id !== n.id))}>{n.text}</Notice>)}
      </div>
    </Section>
  );
};

const svg = (d: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><path fill="white" d="${d}"/></svg>`)}`;
const DOWNLOAD = svg('M5 0h2v6h3L6 10 2 6h3zM1 11h10v1H1z');
const SAVE = svg('M0 0h9l3 3v9H0zM2 1v3h6V1zM3 7v4h6V7z');

/** The layer controls, built from cells: everything a box, split by 1px lines. */
const LayerCells = () => {
  const [kind, setKind] = useState('basic'), [channel, setChannel] = useState('xpol');
  return (
    <div className="popover-container" style={{ width: 280 }}><div className="cells">
      <div className="cells-row">
        <Icon name={SAVE} classes="button" aria-label="Save to sample" />
        <label className="cell"><input className="inputbox plain" defaultValue="dev_red_xpol.jpg" spellCheck={false} /><span className="unsaved" /></label>
        <Icon name="close" classes="button" aria-label="Remove" />
      </div>
      <div className="cells-row">
        <Icon name={DOWNLOAD} classes="button" aria-label="Download" />
        <div className="cell">13.16 KB</div>
      </div>
      <div className="cells-row">
        <Icon name="merge" classes="button" aria-label="Merge down" />
        <div className="cell"><span className="small muted">KIND</span><Selector options={[{ value: 'basic' }, { value: 'mask' }, { value: 'seg' }]} value={kind} onChange={setKind} /></div>
        <div className="cell"><span className="small muted">CHANNEL</span><Selector options={[{ value: 'xpol' }, { value: 'ppol' }, { value: 'refl' }]} value={channel} onChange={setChannel} /></div>
      </div>
    </div></div>
  );
};

export const Windows = () => {
  // Open windows, the front one last.
  const [open, setOpen] = useState<WindowId[]>([]);
  const [importing, setImporting] = useState(false);
  const [off, setOff] = useState<string[]>([]);
  const stack = useLayerStack();
  const front = (id: WindowId) => setOpen(o => o.at(-1) === id ? o : [...o.filter(w => w !== id), id]);
  const close = (id: WindowId) => setOpen(o => o.filter(w => w !== id));
  const props = (id: WindowId) => ({ z: open.indexOf(id), onFocus: () => front(id), onClose: () => close(id) });

  return (
    <Section id="windows" title="Windows" note="drag the title · resize from the sides · click one to bring it forward">
      <div className="sg-demo">
        <Item cap={<>.window › .window-controls (a .cells-row) › .window-handle (a .cell) · .window-content<br />STATS and CLASSES share data: untick a class and its share goes.</>}>
          <div className="row gap-2">
            {(Object.keys(TITLES) as WindowId[]).map(id => (
              <div key={id} className={`btn edge${open.includes(id) ? ' primary' : ''}`} onClick={() => open.includes(id) ? close(id) : front(id)}>{TITLES[id]}</div>
            ))}
          </div>
        </Item>
        <Item cap=".backdrop › .window.static › .dialog">
          <div className="btn edge" onClick={() => setImporting(true)}>Open a dialog</div>
        </Item>
      </div>

      {open.includes('stats') && <Window title={<>STATS <span className="light small">TS-027</span></>} x={220} y={240} width={220} {...props('stats')}><Stats off={off} /></Window>}
      {open.includes('classes') && <Window title="CLASSES" x={300} y={370} width={240} {...props('classes')}><ClassList off={off} setOff={setOff} /></Window>}
      {open.includes('layers') && (
        <Window title="LAYERS" x={560} y={240} width={460} {...props('layers')}>
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: '0 0 148px', padding: '2px 0', boxSizing: 'border-box' }}><LayerList {...stack} /></div>
            <div style={{ flex: 1, minWidth: 0 }}><LayerPicture {...stack} /></div>
          </div>
        </Window>
      )}
      {importing && (
        <Modal title="IMPORT SEGMENTATION MAP" onClose={() => setImporting(false)}>
          <div className="dialog">
            <div className="dialog-note">TS-027_segmap.png</div>
            <div className="dialog-list"><ClassList off={off} setOff={setOff} /></div>
            <div className="btn-row">
              <div className="btn" onClick={() => setImporting(false)}>Keep as layer</div>
              <div className={`btn primary${off.length === MINERALS.length ? ' disabled' : ''}`} onClick={() => setImporting(false)}>
                Import {MINERALS.length - off.length} classes
              </div>
            </div>
          </div>
        </Modal>
      )}
    </Section>
  );
};
