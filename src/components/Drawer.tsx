import { useState, type PropsWithChildren } from 'react';
import { Chevron } from './Icon.js';

/** A group that folds when its header is clicked. */
export const Drawer = ({ title, count, startClosed = false, children }: PropsWithChildren<{ title: string; count?: number; startClosed?: boolean }>) => {
  const [closed, setClosed] = useState(startClosed);
  return (
    <div className="drawer">
      <div className="drawer-header" onClick={() => setClosed(c => !c)}>
        <span className="drawer-title"><Chevron to={closed ? 'right' : 'down'} />{title}</span>
        {count !== undefined && <span>{count}</span>}
      </div>
      {!closed && children}
    </div>
  );
};
