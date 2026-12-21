import { Chevron, Icon } from './Icon.js';
import { Popover } from './Popover.js';

/** `icon`: a built-in name (check, close, plus…) or an SVG's url, as for Icon. */
export type Option = { value: string; label?: string; icon?: string };

/** A dropdown: the box shows the choice; its list opens in a popover. `icon` leads the box when the choice has none. */
/** `empty`: nothing chosen yet, and choosing is the thing to do; the box is faded until hovered, with a plus for the chevron. */
export const Selector = ({ options, value, onChange, icon, width, empty = false }: {
  options: Option[]; value: string; onChange: (value: string) => void; icon?: string; width?: number; empty?: boolean;
}) => {
  const current = options.find(o => o.value === value);
  const lead = current?.icon ?? icon;
  return (
    <Popover
      width={width}
      anchor={(open, toggle) => (
        <span className={`selection${open ? ' open' : ''}${empty ? ' empty' : ''}`} style={{ width }} onClick={toggle}>
          {lead && <Icon name={lead} />}
          <span className="selection-value">{current?.label ?? value}</span>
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
        </div>
      )}
    </Popover>
  );
};
