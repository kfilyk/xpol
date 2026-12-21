import { useEffect, useState, type PropsWithChildren, type ReactNode } from 'react';
import { Icon } from './Icon.js';
import { Progress } from './Progress.js';

export type NoticeKind = 'info' | 'ok' | 'error';
const TITLES: Record<NoticeKind, string> = { info: 'Info', ok: 'Done', error: 'Error' };

/**
 * One notice; put several in a `.notices` stack. Closes itself after `timeout` ms
 * (the clock stops while it is hovered). `progress`: 0 to 1, or 'busy'.
 * `actions`: .btn elements, shown in a row along the bottom.
 */
export const Notice = ({ kind = 'info', title, onClose, timeout, progress, actions, children }: PropsWithChildren<{
  kind?: NoticeKind; title?: ReactNode; onClose?: () => void; timeout?: number;
  progress?: number | 'busy'; actions?: ReactNode;
}>) => {
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (!timeout || !onClose || hovered) return;
    const t = setTimeout(onClose, timeout);
    return () => clearTimeout(t);
  }, [timeout, onClose, hovered]);

  return (
    <div className={`notice ${kind}`} role={kind === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="notice-head">
        <span>{title ?? TITLES[kind]}</span>
        {onClose && <Icon name="close" classes="button inset-6" aria-label="Close" onClick={onClose} />}
      </div>
      {children && <div className="notice-message">{children}</div>}
      {progress !== undefined && <Progress value={progress === 'busy' ? undefined : progress} />}
      {actions && <div className="btn-row">{actions}</div>}
    </div>
  );
};
