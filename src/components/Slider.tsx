import type { CSSProperties } from 'react';

interface SliderProps {
  /** Without one: a horizontal slider. With one: a vertical bar for a value from
   *  0 to 1, as tall as its flex-row parent. OPACITY fades from a checkerboard to
   *  white; WEIGHT (a share of a blend) fills white up to the handle. */
  type?: 'OPACITY' | 'WEIGHT';
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  colour?: string;
  label?: string;
}

export const Slider = ({ type, value, onChange, min = 0, max = type ? 1 : 100, step = type ? 0.01 : 1, colour, label }: SliderProps) => {
  const input = {
    type: 'range', min, max, step, value, 'aria-label': label ?? type?.toLowerCase(),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value)),
  };

  if (!type) return (
    <div className="slider-container">
      <input className="slider" style={{ '--color': colour } as CSSProperties} {...input} />
      <span className="slider-value">{value}</span>
    </div>
  );

  const percent = Math.round(value * 100);
  return (
    <div
      className={`slider-bar ${type.toLowerCase()}${percent === 0 ? ' empty' : percent === 100 ? ' full' : ''}`}
      style={{ '--value': value } as CSSProperties}
    >
      <div className="slider-bar-fill" />
      <input aria-orientation="vertical" {...input} />
      <span className="slider-bar-value">{percent}%</span>
    </div>
  );
};
