# xpol

A black-field, hairline, monospace interface style: one stylesheet and a few
small React components (Icon, InputBox, Selector, Popover, ConfirmBox, Slider, Rulers, Window,
Modal, Drawer, Tooltip, Notice, Progress).

```
npm i @sudonyym/xpol
```

```tsx
import '@sudonyym/xpol/xpol.css';
import { Icon, Selector } from '@sudonyym/xpol';

<Selector
  value={unit}
  onChange={setUnit}
  options={[{ value: 'µm' }, { value: 'mm', icon: 'check' }]}
/>
```

`xpol.css` also works on its own, without React: the rules and every class are
described at its top. The style guide shows them all live:
https://kfilyk.github.io/xpol/ (or `npm run dev` in this repo).

Requires React 18 or later.
