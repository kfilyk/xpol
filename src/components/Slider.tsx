import type { CSSProperties, ReactNode } from 'react';

interface SliderProps {
  value: number;
  /** Without one it is a meter: it shows a value and cannot be moved. */
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Lying down, filling from the left. Otherwise upright, filling from the
   *  bottom, as tall as its flex-row parent. */
  horizontal?: boolean;
  /** Where the fill starts, when not at min: 0 on a scale from -1 to 1, to fill left or right of the middle. */
  from?: number;
  /** A line across a lying bar at a value on its scale, with a word beside it. */
  mark?: { at: number; label?: string };
  /** A word or two centred on a lying bar, over the fill. */
  name?: ReactNode;
  /** Shown after the value: 40px. Without one the bar shows how full it is, as a percent. */
  unit?: string;
  /** Writes the text itself, where the value is not what to show (a position on a scale). */
  format?: (value: number) => string;
  /** The fill; white without one. */
  colour?: string;
  /** What the bar stands for: how see-through one thing is (a checkerboard with
   *  its handle showing, and no text), or its share of a blend. */
  type?: 'OPACITY' | 'WEIGHT';
  label?: string;
}

export const Slider = ({ value, onChange, min = 0, max = 1, step = 0.01, horizontal, from, mark, name, unit, format, colour, type, label }: SliderProps) => {
  const along = (v: number) => Math.max(0, Math.min(1, (v - min) / (max - min)));
  const end = along(value), start = from === undefined ? 0 : along(from);
  const percent = Math.round(end * 100);
  const classes = ['slider-bar', type?.toLowerCase(), horizontal && 'horizontal', colour && 'coloured',
    from === undefined && (percent === 0 ? 'empty' : percent === 100 && 'full')];
  return (
    <div
      className={classes.filter(Boolean).join(' ')} role={onChange ? undefined : 'meter'} aria-label={onChange ? undefined : label}
      style={{ '--from': Math.min(start, end), '--value': Math.max(start, end), '--color': colour } as CSSProperties}
    >
      <div className="slider-bar-fill" />
      {mark && <span className={`slider-bar-mark${along(mark.at) > 0.7 ? ' before' : ''}`} style={{ '--at': along(mark.at) } as CSSProperties}>{mark.label}</span>}
      {name !== undefined && <span className="slider-bar-name">{name}</span>}
      {onChange && (
        <input
          type="range" min={min} max={max} step={step} value={value}
          aria-label={label ?? type?.toLowerCase()} aria-orientation={horizontal ? undefined : 'vertical'}
          onChange={e => onChange(Number(e.target.value))}
        />
      )}
      {type !== 'OPACITY' && <span className="slider-bar-value">{format ? format(value) : unit === undefined ? `${percent}%` : `${value}${unit}`}</span>}
    </div>
  );
};
