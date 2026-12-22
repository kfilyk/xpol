import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ConfirmBoxProps {
  /** The question: Delete x.png for good? */
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** The confirming choice destroys something: red when hovered. */
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** A yes or no question over the whole app, in place of the browser's confirm().
 *  Enter confirms; Escape or a click outside cancels. */
export const ConfirmBox = ({ message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger, onConfirm, onCancel }: ConfirmBoxProps) => {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && e.key !== 'Enter') return;
      e.stopPropagation(); e.preventDefault();   // not for whatever is underneath
      if (e.key === 'Enter') onConfirm(); else onCancel();
    };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [onConfirm, onCancel]);
  return createPortal(
    <div className="backdrop" style={{ zIndex: 3000 }} onMouseDown={e => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="option-list confirm confirm-box" role="alertdialog" aria-modal="true">
        <div className="confirm-message">{message}</div>
        <div className="option-list-item" onClick={onCancel}>{cancelLabel}</div>
        <div className={`option-list-item${danger ? ' danger' : ''}`} onClick={onConfirm}>{confirmLabel}</div>
      </div>
    </div>,
    document.body,
  );
};
