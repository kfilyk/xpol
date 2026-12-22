import { useEffect, useRef, type RefObject } from 'react';

const SIZE = 24;        // --ruler-size
const MIN_LABEL = 60;   // px between numbered ticks, at least

/** The numbered ticks' step, the smallest of 1, 2, 5 × 10^k that is wide enough, and the small ticks' between them. */
function steps(pxPerUnit: number) {
  const least = MIN_LABEL / pxPerUnit;
  const base = 10 ** Math.floor(Math.log10(least));
  for (const m of [1, 2, 5]) if (m * base >= least) return { major: m * base, minor: m === 2 ? base / 2 : (m * base) / 5 };
  return { major: 10 * base, minor: 2 * base };
}

/** One ruler. start, size: where the target is on screen along this axis; units: how long it is in units. */
function drawAxis(ruler: HTMLCanvasElement, vertical: boolean, start: number, size: number, units: number, pointer: number) {
  const length = vertical ? ruler.clientHeight : ruler.clientWidth;
  if (!length || !size || !units) return;

  const dpr = window.devicePixelRatio || 1;
  const w = Math.round((vertical ? SIZE : length) * dpr), h = Math.round((vertical ? length : SIZE) * dpr);
  if (ruler.width !== w || ruler.height !== h) { ruler.width = w; ruler.height = h; }
  const ctx = ruler.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const box = ruler.getBoundingClientRect();
  const origin = start - (vertical ? box.top : box.left);     // the target's zero, on the ruler
  const pxPerUnit = size / units;
  const { major, minor } = steps(pxPerUnit);
  const perMajor = Math.round(major / minor);
  const first = Math.floor(-origin / pxPerUnit / minor), last = Math.ceil((length - origin) / pxPerUnit / minor);

  ctx.strokeStyle = ctx.fillStyle = '#808080';
  ctx.font = `8px ${getComputedStyle(ruler).fontFamily}`;
  ctx.textBaseline = 'top';
  ctx.beginPath();
  for (let i = first; i <= last; i++) {
    const p = Math.round(origin + i * minor * pxPerUnit) + 0.5;
    const numbered = i % perMajor === 0;
    const tick = SIZE * (numbered ? 0.5 : 0.25);
    if (vertical) { ctx.moveTo(SIZE, p); ctx.lineTo(SIZE - tick, p); }
    else { ctx.moveTo(p, SIZE); ctx.lineTo(p, SIZE - tick); }
    if (!numbered) continue;
    const label = String(Number((i * minor).toPrecision(6)));
    if (vertical) { ctx.save(); ctx.translate(4, p - 2); ctx.rotate(-Math.PI / 2); ctx.fillText(label, 0, 0); ctx.restore(); }
    else ctx.fillText(label, p + 2, 4);
  }
  ctx.stroke();

  // The pointer.
  const c = Math.round(pointer - (vertical ? box.top : box.left)) + 0.5;
  ctx.strokeStyle = '#FFFFFF';
  ctx.beginPath();
  if (vertical) { ctx.moveTo(0, c); ctx.lineTo(SIZE, c); }
  else { ctx.moveTo(c, 0); ctx.lineTo(c, SIZE); }
  ctx.stroke();
}

interface RulersProps {
  /** What they measure, from its top left corner. They follow it as it scrolls and resizes. */
  target: RefObject<HTMLElement | null>;
  /** Its size in units. Without them, its size on screen: the rulers read in px. */
  width?: number;
  height?: number;
  /** Shown in the corner. */
  unit?: string;
}

/** Rulers along the top and left of the stage, with the unit in the corner and a
 *  white line at the pointer. Drawn outside React: a scroll or a pointer move
 *  redraws them once a frame, and renders nothing. */
export const Rulers = ({ target, width, height, unit = 'px' }: RulersProps) => {
  const top = useRef<HTMLCanvasElement>(null);
  const left = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = target.current;
    if (!el) return;
    let frame = 0, x = -1, y = -1;
    const draw = () => {
      const box = el.getBoundingClientRect();
      drawAxis(top.current!, false, box.left, box.width, width ?? box.width, x);
      drawAxis(left.current!, true, box.top, box.height, height ?? box.height, y);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; schedule(); };

    draw();
    document.fonts.ready.then(schedule);
    const resized = new ResizeObserver(schedule);
    resized.observe(el);
    window.addEventListener('scroll', schedule, { passive: true, capture: true });   // capture: a scroll inside anything
    window.addEventListener('resize', schedule);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener('scroll', schedule, { capture: true });
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pointermove', move);
    };
  }, [target, width, height]);

  return (
    <>
      <div className="ruler-corner">{unit}</div>
      <canvas ref={top} className="ruler ruler-top" />
      <canvas ref={left} className="ruler ruler-left" />
    </>
  );
};
