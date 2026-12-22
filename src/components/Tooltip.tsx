import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PropsWithChildren, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export type Side = 'top' | 'bottom' | 'left' | 'right';
type Tip = { text: ReactNode; side: Side; anchor: DOMRect };

const TooltipContext = createContext<(tip: Tip | null) => void>(() => {});
const GAP = 8;          // room for the arrow
const MARGIN = 4;       // closest to the edge of the screen

/** Shows one tooltip at a time, for everything inside it. Put it around the app. */
export const TooltipProvider = ({ children }: PropsWithChildren) => {
  const [tip, setTip] = useState<Tip | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ left: 0, top: 0, shift: 0 });

  // Placed once its size is known. Pushed along its anchor to stay on screen,
  // with the arrow shifted back by as much.
  useLayoutEffect(() => {
    if (!tip || !ref.current) return;
    const { offsetWidth: w, offsetHeight: h } = ref.current;
    const { side, anchor: a } = tip;
    const keep = (v: number, size: number, room: number) => Math.max(MARGIN, Math.min(v, room - size - MARGIN));
    if (side === 'top' || side === 'bottom') {
      const centred = (a.left + a.right - w) / 2;
      const left = keep(centred, w, window.innerWidth);
      setAt({ left, top: side === 'top' ? a.top - h - GAP : a.bottom + GAP, shift: left - centred });
    } else {
      const centred = (a.top + a.bottom - h) / 2;
      const top = keep(centred, h, window.innerHeight);
      setAt({ left: side === 'left' ? a.left - w - GAP : a.right + GAP, top, shift: top - centred });
    }
  }, [tip]);

  // What it points at moves or changes on these, so it goes.
  useEffect(() => {
    const hide = () => setTip(null);
    window.addEventListener('scroll', hide, true);
    window.addEventListener('pointerdown', hide, true);
    return () => {
      window.removeEventListener('scroll', hide, true);
      window.removeEventListener('pointerdown', hide, true);
    };
  }, []);

  return (
    <TooltipContext.Provider value={setTip}>
      {children}
      {tip && createPortal(
        <div
          ref={ref} className={`tooltip ${tip.side}`} role="tooltip"
          style={{ position: 'fixed', left: at.left, top: at.top, '--arrow-shift': `${at.shift}px` } as CSSProperties}
        >{tip.text}</div>,
        document.body,
      )}
    </TooltipContext.Provider>
  );
};

/** const tip = useTooltip();   <Icon {...tip(<b>UNDO</b>)} />   <Icon {...tip('Undo', 'top')} />
 *  A name goes in bold capitals; anything said about it follows, plain. */
export function useTooltip() {
  const show = useContext(TooltipContext);
  return useCallback((text: ReactNode, side: Side = 'bottom') => ({
    onMouseEnter: (e: React.MouseEvent) => show({ text, side, anchor: e.currentTarget.getBoundingClientRect() }),
    onMouseLeave: () => show(null),
  }), [show]);
}
