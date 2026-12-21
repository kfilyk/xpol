import { useState } from 'react';
import { Chevron } from './Icon.js';
import { Popover } from './Popover.js';

/** A field you can type in, or pick from the list that opens under it. */
export const OptionInput = ({ options, value: initial, width = 112 }: { options: string[]; value: string; width?: number }) => {
  const [value, setValue] = useState(initial);
  return (
    <Popover
      width={width}
      anchor={(open, toggle) => (
        <span className="option-input" onClick={() => { if (!open) toggle(); }}>
          <input className="inputbox" style={{ width, boxSizing: 'border-box' }} value={value} onChange={e => setValue(e.target.value)} />
          <Chevron to={open ? 'up' : 'down'} />
        </span>
      )}
    >
      {close => (
        <div className="option-list">
          {options.map(o => (
            <div key={o} className={`option-list-item${o === value ? ' active' : ''}`} onClick={() => { setValue(o); close(); }}>{o}</div>
          ))}
        </div>
      )}
    </Popover>
  );
};
