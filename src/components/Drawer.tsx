import { useState, type PropsWithChildren } from 'react';
import { Chevron } from './Icon.js';

/** A group that folds when its header is clicked. */
export const Drawer = ({ title, count, startClosed = false, children }: PropsWithChildren<{ title: string; count?: number; startClosed?: boolean }>) => {
  const [closed, setClosed] = useState(startClosed);
  return (
    <div className="drawer">
      <div className="drawer-header" onClick={() => setClosed(c => !c)}>
        <span>{title}</span>
        <span>{count}<Chevron to={closed ? 'down' : 'up'} /></span>
      </div>
      {!closed && children}
    </div>
  );
};
