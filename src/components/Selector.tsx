import type { ReactNode } from 'react';
import { Chevron, Icon } from './Icon.js';
import { Popover } from './Popover.js';

/** `icon`: a built-in name (check, close, plus…) or an SVG's url, as for Icon. */
export type Option = { value: string; label?: string; icon?: string };
/** An action under the options, past a divider (save all, delete…). */
export type Action = { label: string; onClick: () => void; danger?: boolean };

/** A dropdown: the box shows the choice; its list opens in a popover. `icon` leads the box when the choice has none.
 *  `empty`: nothing chosen yet, and choosing is the thing to do; the box is faded until hovered, with a plus for the chevron.
 *  `editable`: the value is a field you can type in (committed on Enter or leaving it), or pick from the list.
 *  `after`: shown right after the value (a save mark). `actions`: listed under the options. */
export const Selector = ({ options, value, onChange, icon, width, empty = false, editable = false, placeholder, after, actions }: {
  options: Option[]; value: string; onChange: (value: string) => void; icon?: string; width?: number; empty?: boolean;
  editable?: boolean; placeholder?: string; after?: ReactNode; actions?: Action[];
}) => {
  const current = options.find(o => o.value === value);
  const lead = current?.icon ?? icon;
  const commit = (text: string) => { const v = text.trim(); if (v && v !== value) onChange(v); };
  return (
    <Popover
      width={width}
      anchor={(open, toggle) => (
        <span className={`selection${open ? ' open' : ''}${empty ? ' empty' : ''}`} style={{ width }} onClick={() => { if (!(editable && open)) toggle(); }}>
          {lead && <Icon name={lead} />}
          {editable
            ? <input key={value} className="inputbox" defaultValue={value} placeholder={placeholder}
                onBlur={e => commit(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }} />
            : <span className="selection-value">{current?.label ?? (value || placeholder)}</span>}
          {after}
          {empty ? <Icon name="plus" /> : <Chevron to={open ? 'up' : 'down'} />}
        </span>
      )}
    >
      {close => (
        <div className="option-list">
          {options.map(o => (
            <div key={o.value} className={`option-list-item${o.value === value ? ' active' : ''}`} onClick={() => { onChange(o.value); close(); }}>
              {o.icon && <Icon name={o.icon} />}{o.label ?? o.value}
            </div>
          ))}
          {actions?.length ? <>
            {options.length > 0 && <div className="option-list-divider" />}
            {actions.map(a => (
              <div key={a.label} className={`option-list-item${a.danger ? ' danger' : ''}`} onClick={() => { a.onClick(); close(); }}>{a.label}</div>
            ))}
          </> : null}
        </div>
      )}
    </Popover>
  );
};
