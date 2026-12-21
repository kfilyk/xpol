import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface PopoverProps {
  /** Opens below the anchor, arrow up; or to its right, arrow left. */
  side?: 'bottom' | 'right';
  /** What opens it. Its click toggles the popover. */
  anchor: (open: boolean, toggle: () => void) => ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  width?: number;
}

/** Closes on Escape or a click outside. May be nested: a click in an inner one is not outside. */
export const Popover = ({ side = 'bottom', anchor, children, width }: PopoverProps) => {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState({ left: 0, top: 0 });
  const anchorRef = useRef<HTMLSpanElement>(null);
  const inside = useRef(false);
  const close = () => setOpen(false);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = anchorRef.current!.getBoundingClientRect();
      setAt(side === 'bottom' ? { left: (r.left + r.right) / 2, top: r.bottom + 8 } : { left: r.right + 8, top: r.top + r.height / 2 - 18 });
    };
    place();
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
    };
  }, [open, side]);

  useEffect(() => {
    if (!open) return;
    // React runs the handler below first, also for popovers opened from this one.
    const down = () => { if (!inside.current) close(); inside.current = false; };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('mousedown', down);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('mousedown', down);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <span ref={anchorRef} className="popover-anchor" style={{ display: 'inline-flex' }} onMouseDownCapture={() => { inside.current = open; }}>
      {anchor(open, () => setOpen(o => !o))}
      {open && createPortal(
        <div style={{ position: 'fixed', zIndex: 2000, ...at, ...(side === 'bottom' ? { transform: 'translateX(-50%)' } : {}) }}>
          <div className={`popover-container${side === 'right' ? ' popover-right' : ''}`} style={{ width }}>
            {typeof children === 'function' ? children(close) : children}
          </div>
        </div>,
        document.body,
      )}
    </span>
  );
};
