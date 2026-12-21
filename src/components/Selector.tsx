import { Chevron, Icon } from './Icon.js';
import { Popover } from './Popover.js';

/** `icon`: a built-in name (check, close, plus…) or an SVG's url, as for Icon. */
export type Option = { value: string; label?: string; icon?: string };

/** A dropdown: the box shows the choice; its list opens in a popover. An icon (the choice's, or `icon`) sits
 *  where the chevron goes, opposite the text; the chevron takes its place on hover and while open. */
export const Selector = ({ options, value, onChange, icon, width }: {
  options: Option[]; value: string; onChange: (value: string) => void; icon?: string; width?: number;
}) => {
  const current = options.find(o => o.value === value);
  const lead = current?.icon ?? icon;
  return (
    <Popover
      width={width}
      anchor={(open, toggle) => (
        <span className={`selection${open ? ' open' : ''}`} style={{ width }} onClick={toggle}>
          <span className="selection-value">{current?.label ?? value}</span>
          {lead && <Icon name={lead} classes="selection-icon" />}
          <Chevron to={open ? 'up' : 'down'} />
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
