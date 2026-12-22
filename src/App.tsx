import { useRef } from 'react';
import { version } from '../package.json';
import { Rulers } from './components/Rulers';
import { Buttons, Chips, Icons, Inputs, Lists, Sliders } from './sections/Controls';
import { Feedback, Popovers, Tooltips, Windows } from './sections/Floating';
import { Colour, Lines, Rules, Space, Type } from './sections/Foundation';
import { Drawers } from './sections/Layers';
import { Panel, Use } from './sections/Reference';

const App = () => {
  const main = useRef<HTMLElement>(null);
  return (
  <>
    <div className="toolbar">
      <div className="toolbar-left"><span className="app-name">XPOL</span><span className="muted small">{version}</span></div>
    </div>

    <Rulers target={main} />

    <main className="sg-main" ref={main}>
      <Rules /><Colour /><Type /><Space /><Lines />
      <Icons /><Buttons /><Inputs /><Sliders /><Lists /><Chips /><Drawers /><Panel />
      <Tooltips /><Popovers /><Windows /><Feedback />
      <Use />
    </main>
  </>
  );
};

export default App;
