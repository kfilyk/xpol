import { useRef, type InputHTMLAttributes } from 'react';

// Through the native setter, so React sees it and a controlled box's onChange fires too.
const put = (el: HTMLInputElement, v: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
};

/** A 20px field (.inputbox; classes: plain, lg). Enter keeps the text, Escape puts back what was
 *  there, Tab in an empty box takes the placeholder. Keys stay in the box, so typing never sets
 *  off the app's shortcuts. `onCommit`: on leaving it, only if the text changed.
 *  As wide as its text unless given `size`. */
export const InputBox = ({ classes = '', onCommit, onFocus, onBlur, onKeyDown, ...props }: InputHTMLAttributes<HTMLInputElement> & {
  classes?: string; onCommit?: (value: string) => void;
}) => {
  const was = useRef(String(props.value ?? props.defaultValue ?? ''));
  const text = String(props.value ?? props.defaultValue ?? props.placeholder ?? '');
  return (
    <input
      className={`inputbox ${classes}`}
      size={Math.max(1, text.length)}
      {...props}
      onFocus={e => { was.current = e.currentTarget.value; onFocus?.(e); }}
      onBlur={e => {
        const v = e.currentTarget.value;
        if (v !== was.current) { was.current = v; onCommit?.(v); }
        onBlur?.(e);
      }}
      onKeyDown={e => {
        e.stopPropagation();
        const el = e.currentTarget;
        if (e.key === 'Enter') { e.preventDefault(); el.blur(); }
        else if (e.key === 'Escape') { e.preventDefault(); put(el, was.current); el.blur(); }
        else if (e.key === 'Tab' && !el.value && props.placeholder) { e.preventDefault(); put(el, props.placeholder); }
        onKeyDown?.(e);
      }}
    />
  );
};
