// The rules, read from the list at the top of xpol.css: the one place they are written.
import css from '../../xpol.css?raw';

export const RULES = [...css.slice(0, css.indexOf('*/')).matchAll(/^ {3,4}(\d+)\. ([^.]+)\. ([^]*?)(?=\n {3,4}\d+\. |\n {3}═)/gm)]
  .map(([, n, name, text]) => ({ n: Number(n), name, text: text.replace(/\s+/g, ' ').trim() }));

/** To hand to an assistant in another project. */
export const BRIEF = 'Style this app with xpol.css. Use its classes and CSS variables; do not invent new colours, radii, shadows or font sizes.\n'
  + RULES.map(r => `- ${r.name}. ${r.text}`).join('\n');
