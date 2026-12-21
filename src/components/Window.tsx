import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Chevron, Icon } from './Icon.js';
import { useTooltip } from './Tooltip.js';

interface WindowProps {
  title: ReactNode;
  x: number;
  y: number;
  width: number;
  /** Stacking order among windows; `onFocus` asks to be in front. */
  z?: number;
  onFocus?: () => void;
  onClose: () => void;
  children: ReactNode;
}

const TOOLBAR = 32;
const MIN_WIDTH = 180;
type Edge = 'left' | 'right';

/** A floating panel: drag the title bar, resize from the sides, fold, close. */
export const Window = ({ title, x, y, width, z = 0, onFocus, onClose, children }: WindowProps) => {
  const tip = useTooltip();
  const [box, setBox] = useState({ x, y, width });
  const [folded, setFolded] = useState(false);
  const start = useRef<{ px: number; py: number; box: typeof box; edge: Edge | null } | null>(null);

  // The handle holds the pointer, so a fast drag cannot slip off it.
  const drag = (edge: Edge | null) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      start.current = { px: e.clientX, py: e.clientY, box, edge };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const s = start.current;
      if (!s) return;
      const dx = e.clientX - s.px, dy = e.clientY - s.py;
      if (s.edge === 'right') setBox({ ...s.box, width: Math.max(MIN_WIDTH, s.box.width + dx) });
      else if (s.edge === 'left') {
        const w = Math.max(MIN_WIDTH, s.box.width - dx);
        setBox({ ...s.box, width: w, x: s.box.x + s.box.width - w });
      } else setBox({
        ...s.box,
        // Some of the title bar always stays in reach.
        x: Math.max(60 - s.box.width, Math.min(s.box.x + dx, window.innerWidth - 60)),
        y: Math.max(TOOLBAR + 2, Math.min(s.box.y + dy, window.innerHeight - 24)),
      });
    },
    onPointerUp: () => { start.current = null; },
    onPointerCancel: () => { start.current = null; },
  });

  return createPortal(
    <div className="window" style={{ position: 'fixed', left: box.x, top: box.y, width: box.width, zIndex: 100 + z }} onPointerDownCapture={onFocus}>
      <div className="window-controls">
        <div className="window-handle" {...drag(null)}><span className="window-title">{title}</span></div>
        <span
          className="icon button" role="button" aria-label={folded ? 'Unfold' : 'Fold'}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setFolded(f => !f)} {...tip(folded ? 'Unfold' : 'Fold', 'top')}
        ><Chevron to={folded ? 'right' : 'down'} /></span>
        <Icon name="close" classes="button inset-6" aria-label="Close" onClick={onClose} {...tip('Close', 'top')} />
      </div>
      {!folded && <div className="window-content">{children}</div>}
      <div className="edge-handle edge-handle-left" {...drag('left')} />
      <div className="edge-handle edge-handle-right" {...drag('right')} />
    </div>,
    document.body,
  );
};

/** A window over a scrim. Escape or a click on the scrim closes it. */
export const Modal = ({ title, onClose, children }: { title: ReactNode; onClose: () => void; children: ReactNode }) => {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') closeRef.current(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  return createPortal(
    <div className="backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="window static" role="dialog" aria-modal="true">
        <div className="window-controls">
          <div className="window-handle" style={{ cursor: 'default' }}><span className="window-title">{title}</span></div>
          <Icon name="close" classes="button inset-6" aria-label="Close" onClick={onClose} />
        </div>
        <div className="window-content">{children}</div>
      </div>
    </div>,
    document.body,
  );
};
