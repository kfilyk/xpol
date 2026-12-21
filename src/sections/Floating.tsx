// Tooltips, popovers and windows: all opened by what is on the page.
import { useState } from 'react';
import { Icon } from '../components/Icon';
import { OptionInput } from '../components/OptionInput';
import { Popover } from '../components/Popover';
import { useTooltip, type Side } from '../components/Tooltip';
import { Modal, Window } from '../components/Window';
import { ClassList } from './Controls';
import { Item, Section } from './Item';
import { LayerList, LayerPicture, useLayerStack } from './Layers';
import { MINERALS, Stats } from './data';

export const Tooltips = () => {
  const tip = useTooltip();
  return (
    <Section id="tooltips" title="Tooltips" note="the smallest popover: a word or two of text · hover these">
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
              <div className="control-row"><span>Rock</span><OptionInput options={['Granite', 'Gabbro', 'Schist']} value="Gabbro" width={96} /></div>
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
        <Item cap=".window › .window-controls › .window-handle › .window-title · .window-content">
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
      <p className="sg-p small" style={{ marginTop: 8 }}>STATS and CLASSES share data: untick a class and its share goes.</p>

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
