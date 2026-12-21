// Icons, buttons, inputs, sliders, lists and chips. Everything here works.
import { useState, type CSSProperties } from 'react';
import { Chevron, Icon } from '../components/Icon';
import { InputBox } from '../components/InputBox';
import { Selector, type Option } from '../components/Selector';
import { Slider } from '../components/Slider';
import { useTooltip } from '../components/Tooltip';
import { Item, Section } from './Item';
import { MINERALS, Stats } from './data';

export const Icons = () => {
  const tip = useTooltip();
  const [tool, setTool] = useState('plus');
  return (
    <Section id="icons" title="Icons" note=".icon — any SVG, used as a mask, coloured by currentColor">
      <div className="sg-demo">
        <Item cap=".icon · 1em, inherits colour">
          <div className="row gap-3">{['check', 'close', 'plus', 'grip'].map(n => <Icon key={n} name={n} />)}</div>
        </Item>
        <Item cap=".icon.button · 20px, hover me">
          <div className="row">{['check', 'plus', 'close', 'grip'].map(n => <Icon key={n} name={n} classes="button" {...tip(`i-${n}`, 'top')} />)}</div>
        </Item>
        <Item cap=".icon.chevron · .right .down .left">
          <div className="row gap-3" style={{ height: 20 }}><Chevron to="up" /><Chevron to="right" /><Chevron to="down" /><Chevron to="left" /></div>
        </Item>
        <Item cap="--icon-color">
          <div className="row gap-3"><Icon name="check" classes="button" colour="var(--green)" /><Icon name="close" classes="button" colour="var(--danger)" /></div>
        </Item>
        <Item cap=".selected-tool · pick one">
          <div className="row">
            {['plus', 'grip', 'check'].map(n => (
              <Icon key={n} name={n} classes={`button${tool === n ? ' selected-tool opaque' : ''}`} onClick={() => setTool(n)} />
            ))}
          </div>
        </Item>
        <Item cap=".shimmer"><Icon name="plus" classes="button shimmer" /></Item>
      </div>
      <h3 className="sg-sub">Markup</h3>
      <pre className="sg-pre">{'<span class="icon button" style="--icon-src: url(icons/save.svg)"><span></span></span>'}</pre>
    </Section>
  );
};

export const Buttons = () => (
  <Section id="buttons" title="Buttons">
    <div className="sg-demo">
      <Item cap="<button> · 50% → 100%"><div className="row gap-3"><button>Bare button</button><button>Another</button></div></Item>
      <Item cap=".btn-row › .btn · .btn.danger · .btn.primary">
        <div className="edge-dim" style={{ width: 280 }}>
          <div className="btn-row" style={{ borderTop: 'none' }}>
            <div className="btn">Keep as layer</div><div className="btn danger">Discard</div><div className="btn primary">Import</div>
          </div>
        </div>
      </Item>
      <Item cap=".btn.disabled"><div className="btn disabled">Disabled</div></Item>
      <Item cap=".btn.cta"><button className="btn cta">Continue</button></Item>
      <Item cap=".btn.hatched"><button className="btn hatched">Dev sign-in</button></Item>
    </div>
  </Section>
);

const Check = () => {
  const [on, setOn] = useState(true);
  return <span className={`check${on ? ' on' : ''}`} role="checkbox" aria-checked={on} onClick={() => setOn(!on)} />;
};

/** A Selector holding its own choice, for the examples. */
const Pick = ({ options, icon, empty, editable }: { options: Option[]; icon?: string; empty?: boolean; editable?: boolean }) => {
  const [value, setValue] = useState(options[0].value);
  return <Selector options={options} value={value} onChange={setValue} icon={icon} empty={empty && value === ''} editable={editable} />;
};

export const Inputs = () => (
  <Section id="inputs" title="Inputs">
    <div className="sg-demo">
      <Item cap={<>InputBox<br />Enter keeps, Escape puts back, Tab takes the hint</>}><InputBox placeholder="Sample name" /></Item>
      <Item cap=".inputbox · filled"><input className="inputbox" defaultValue="TS-027" style={{ width: 80 }} /></Item>
      <Item cap=".search"><input className="search" placeholder="Search labels" /></Item>
      <Item cap=".selection · pick from the list"><Pick options={[{ value: 'µm' }, { value: 'mm' }, { value: 'px' }]} /></Item>
      <Item cap=".selection.empty · nothing chosen yet: faded, a plus for the chevron"><Pick options={[{ value: '', label: 'No scope' }, { value: 'zeiss', label: 'Zeiss' }]} icon="grip" empty /></Item>
      <Item cap=".selection · icon on the box"><Pick icon="grip" options={[{ value: 'none', label: 'No scope' }, { value: 'zeiss', label: 'Zeiss' }]} /></Item>
      <Item cap=".selection · icons on the options"><Pick options={[{ value: 'add', label: 'Add', icon: 'plus' }, { value: 'done', label: 'Done', icon: 'check' }, { value: 'drop', label: 'Remove', icon: 'close' }]} /></Item>
      <Item cap=".selection · editable: type, or pick from the list"><Pick options={[{ value: 'Granite' }, { value: 'Gabbro' }, { value: 'Schist' }, { value: 'Marble' }]} editable /></Item>
      <Item cap=".check · .check.on"><div className="row gap-3" style={{ height: 20 }}><Check /><Check /></div></Item>
      <Item cap=".inputbox.lg"><input className="inputbox lg" placeholder="Email" style={{ width: 200 }} /></Item>
      <Item cap={<>.inputbox.plain<br />reads as text; dotted underline, white on hover, field when typing</>}>
        <div className="col" style={{ width: 200 }}>
          <InputBox classes="plain" defaultValue="dev_white_down.png" spellCheck={false} />
          <span className="muted">51.72KB</span>
        </div>
      </Item>
      <Item cap={<>textarea.inputbox<br />16px lines; grows with its text, 3 to 12 lines</>}>
        <textarea className="inputbox" style={{ width: 280 }} placeholder="Notes on this sample" defaultValue={'Medium-grained, equigranular.\nOlivine partly altered to serpentine along fractures.'} />
      </Item>
    </div>
  </Section>
);

export const Sliders = () => {
  const [size, setSize] = useState(40);
  const [colour, setColour] = useState(70);
  const [opacity, setOpacity] = useState(0.65);
  const [weight, setWeight] = useState(0.63);
  return (
    <Section id="sliders" title="Sliders">
      <div className="sg-demo">
        <Item cap=".slider-container › .slider + .slider-value"><Slider value={size} onChange={setSize} label="Size" /></Item>
        <Item cap="--color on .slider"><Slider value={colour} onChange={setColour} colour="var(--green)" label="Coloured" /></Item>
        <Item cap={<>.slider-bar.opacity<br />how see-through one thing is</>}>
          <div className="row" style={{ height: 96, alignItems: 'stretch' }}><Slider type="OPACITY" value={opacity} onChange={setOpacity} /></div>
        </Item>
        <Item cap={<>.slider-bar.weight<br />shares of a blend: these two add up to 100%</>}>
          <div className="row gap-3" style={{ height: 96, alignItems: 'stretch' }}>
            <Slider type="WEIGHT" value={weight} onChange={setWeight} />
            <Slider type="WEIGHT" value={1 - weight} onChange={w => setWeight(1 - w)} />
          </div>
        </Item>
      </div>
    </Section>
  );
};

/** Rows with a tick box each, and one at the top for all of them. */
export const ClassList = ({ off, setOff }: { off: string[]; setOff: (off: string[]) => void }) => (
  <>
    <div className="list-row head" onClick={() => setOff(off.length ? [] : MINERALS.map(m => m.name))}>
      <span className={`check${off.length ? '' : ' on'}`} /><span className="label">All classes</span><span className="count">{MINERALS.length - off.length}</span>
    </div>
    {MINERALS.map(m => {
      const on = !off.includes(m.name);
      return (
        <div key={m.name} className={`list-row${on ? '' : ' off'}`} onClick={() => setOff(on ? [...off, m.name] : off.filter(n => n !== m.name))}>
          <span className={`check${on ? ' on' : ''}`} /><span className="swatch" style={{ background: m.colour }} />
          <span className="label">{m.name}</span><span className="count">{m.pixels.toLocaleString('en').replace(/,/g, ' ')}</span>
        </div>
      );
    })}
  </>
);

export const Lists = () => {
  const [item, setItem] = useState('Duplicate');
  const [off, setOff] = useState<string[]>(['Hornblende']);
  return (
    <Section id="lists" title="Lists & rows">
      <div className="sg-demo">
        <Item cap=".option-list › .option-list-item · .active .disabled .danger">
          <div className="edge-hi" style={{ background: '#000' }}>
            <div className="option-list">
              {['Rename', 'Duplicate'].map(o => <div key={o} className={`option-list-item${o === item ? ' active' : ''}`} onClick={() => setItem(o)}>{o}</div>)}
              <div className="option-list-item disabled">Merge down</div>
              <div className="option-list-item danger">Delete</div>
            </div>
          </div>
        </Item>
        <Item cap=".list-row · .head .off › .check .swatch .label .count">
          <div className="edge-dim" style={{ width: 220 }}><ClassList off={off} setOff={setOff} /></div>
        </Item>
        <Item cap=".stats › .stats-table › .stats-label .stats-percent">
          <div className="edge-dim" style={{ width: 200 }}><Stats /></div>
        </Item>
      </div>
    </Section>
  );
};

/** Click to edit; Enter or leaving the field keeps the value, Escape does not. */
const Tag = ({ value: initial }: { value: string }) => {
  const [value, setValue] = useState(initial);
  const [editing, setEditing] = useState(false);
  if (!editing) return <span className="tag" onClick={() => setEditing(true)}>{value}</span>;
  return (
    <input
      className="inputbox" autoFocus defaultValue={value} style={{ width: 48 }}
      onFocus={e => e.target.select()}
      onBlur={e => { if (e.target.value.trim()) setValue(e.target.value.trim()); setEditing(false); }}
      onKeyDown={e => {
        if (e.key === 'Enter') e.currentTarget.blur();
        if (e.key === 'Escape') { e.currentTarget.value = value; e.currentTarget.blur(); }
      }}
    />
  );
};

export const Chips = () => {
  const [active, setActive] = useState('K-feldspar');
  return (
    <Section id="chips" title="Chips & tags" note="the colour comes from the data">
      <div className="sg-demo">
        <Item cap=".chip · .active · .selected — set --chip-color and --chip-contrast">
          <div className="row gap-1" style={{ alignItems: 'flex-start', height: 32 }}>
            {MINERALS.map(m => (
              <span
                key={m.name} className={`chip${active === m.name ? ' active' : ''}`} onClick={() => setActive(m.name)}
                style={{ '--chip-color': m.colour, '--chip-contrast': m.contrast } as CSSProperties}
              >{m.name}</span>
            ))}
            <span className="chip selected" style={{ '--chip-color': '#7A2E3A' } as CSSProperties}>.selected</span>
            <span className="chip">No colour</span>
          </div>
        </Item>
        <Item cap=".tag · click to edit">
          <div className="row gap-2" style={{ height: 20 }}><span className="muted">scale</span><Tag value="0.52" /><span className="muted">µm/px</span></div>
        </Item>
        <Item cap=".swatch"><div className="row gap-2">{MINERALS.map(m => <span key={m.name} className="swatch" style={{ background: m.colour }} />)}</div></Item>
      </div>
    </Section>
  );
};
