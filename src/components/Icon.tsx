import type { ComponentProps, CSSProperties } from 'react';

interface IconProps extends ComponentProps<'span'> {
  /** A built-in drawing (check, close, plus, grip, chevron, merge, cloud, cog, folder), or any SVG's url. */
  name: string;
  /** Extra classes: button, fit, inset-4, selected-tool, down... */
  classes?: string;
  colour?: string;
}

const BUILT_IN = ['check', 'close', 'plus', 'grip', 'chevron', 'merge', 'cloud', 'cog', 'folder', 'power', 'user'];

export const Icon = ({ name, classes = '', colour, style, ...props }: IconProps) => {
  const builtIn = BUILT_IN.includes(name);
  const button = classes.split(' ').includes('button');
  return (
    <span
      className={`icon ${builtIn ? `i-${name}` : ''} ${classes}`}
      style={{
        ...(builtIn ? {} : { '--icon-src': `url("${name}")` }),
        ...(colour ? { '--icon-color': colour } : {}),
        ...style,
      } as CSSProperties}
      {...(button ? {
        role: 'button', tabIndex: 0,
        onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } },
      } : {})}
      {...props}
    ><span /></span>
  );
};

/** The fold and dropdown indicator. */
export const Chevron = ({ to = 'down' }: { to?: 'up' | 'down' | 'left' | 'right' }) =>
  <span className={`icon chevron ${to === 'up' ? '' : to}`}><span /></span>;
