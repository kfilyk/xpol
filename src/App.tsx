import { Drawer } from './components/Drawer';
import { Buttons, Chips, Icons, Inputs, Lists, Sliders } from './sections/Controls';
import { Feedback, Popovers, Tooltips, Windows } from './sections/Floating';
import { Colour, Lines, Rules, Space, Type } from './sections/Foundation';
import { Drawers } from './sections/Layers';
import { Classes, Panel, Use } from './sections/Reference';

const NAV: Record<string, [id: string, label: string][]> = {
  FOUNDATION: [['rules', 'Rules'], ['colour', 'Colour'], ['type', 'Type'], ['space', 'Space & size'], ['lines', 'Lines & surfaces']],
  COMPONENTS: [
    ['icons', 'Icons'], ['buttons', 'Buttons'], ['inputs', 'Inputs'], ['sliders', 'Sliders'], ['lists', 'Lists & rows'],
    ['chips', 'Chips & tags'], ['drawers', 'Drawers & thumbs'], ['panel', 'Panel'],
  ],
  FLOATING: [['tooltips', 'Tooltips'], ['popovers', 'Popovers'], ['windows', 'Windows'], ['notices', 'Notices & progress']],
  REFERENCE: [['classes', 'Class list'], ['use', 'Use it elsewhere']],
};

const App = () => (
  <>
    <div className="toolbar">
      <div className="toolbar-left"><span className="app-name">XPOL</span><span className="muted small">style guide · v0.2</span></div>
      <div className="toolbar-right" style={{ paddingRight: 8, gap: 8 }}><span className="small muted">extracted from Mosaic</span></div>
    </div>

    <nav className="sidebar sg-nav">
      {Object.entries(NAV).map(([title, links]) => (
        <Drawer key={title} title={title}>{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</Drawer>
      ))}
    </nav>

    <main className="sg-main">
      <header className="sg-hero">
        <h1>XPOL</h1>
        <p className="sg-p">A black-field, hairline, monospace interface style. Named for crossed polars: the field is black, and colour appears only where there is something to see.</p>
        <p className="sg-p small">The style is one file, <code>xpol.css</code>, and needs no build step. This page is a small React app around it; the parts that need behaviour are in <code>src/components</code>, to copy along with it.</p>
      </header>
      <Rules /><Colour /><Type /><Space /><Lines />
      <Icons /><Buttons /><Inputs /><Sliders /><Lists /><Chips /><Drawers /><Panel />
      <Tooltips /><Popovers /><Windows /><Feedback />
      <Classes /><Use />
    </main>
  </>
);

export default App;
