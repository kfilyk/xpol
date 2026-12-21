// The sign-in panel, the class list, and how to use the stylesheet elsewhere.
import { Item } from './Item';

export const Panel = () => (
    <section className="sg-section" id="panel">
        <h2 className="sg-h">Panel <span>a form alone on a page</span></h2>
        <div className="sg-demo">
            <Item cap=".panel › .panel-title · .inputbox.lg · .btn.cta · .error · .fineprint · .btn.hatched">
                <div className="panel">
                    <h1 className="panel-title">MOSAIC</h1>
                    <input className="inputbox lg" placeholder="Email" />
                    <input className="inputbox lg" type="password" placeholder="Password" />
                    <button className="btn cta">Sign in</button>
                    <p className="error">Wrong email or password</p>
                    <p className="fineprint">Access is by invitation.</p>
                    <button className="btn hatched" style={{ marginTop: '16px' }}>Dev sign-in</button>
                </div>
            </Item>
        </div>
    </section>
);

export const Classes = () => (
    <section className="sg-section" id="classes">
        <h2 className="sg-h">Class list <span>everything in xpol.css</span></h2>
        <table className="sg-table"><tbody>
            <tr><th>Class</th><th>What it is</th></tr>

            <tr className="sg-group"><td colSpan={2}>Utilities</td></tr>
            <tr><td>.hidden · .inert · .opaque</td><td>display none · no pointer events · force full opacity on self and children</td></tr>
            <tr><td>.small · .muted · .note · .error</td><td>10px · grey #C0C0C0 · 10px italic grey hint · error red</td></tr>
            <tr><td>.bold · .light · .tabular · .nowrap</td><td>weight and number alignment helpers</td></tr>
            <tr><td>.display · .wide</td><td>Geist Mono 20px app name · uppercase 600 tracked 2px</td></tr>
            <tr><td>.text-outline · .text-outline-soft</td><td>1px hard black outline for text over images (100% / 50%)</td></tr>
            <tr><td>.glass</td><td>75% black + 8px backdrop blur</td></tr>
            <tr><td>.edge · .edge-dim · .edge-hi · .edge-dashed</td><td>inside hairline: 25% white · #242424 · white · dashed empty state</td></tr>
            <tr><td>.divider-top / -bottom / -left / -right</td><td>1px 25% white border on one side</td></tr>
            <tr><td>.pixelated · .checker · .hatch</td><td>nearest-neighbour images · 12px checkerboard · fine diagonal hatch</td></tr>
            <tr><td>.row · .col · .gap-1/2/3 · .grow</td><td>flex row / column, 2 / 4 / 8px gaps, flex: 1</td></tr>

            <tr className="sg-group"><td colSpan={2}>App chrome</td></tr>
            <tr><td>.toolbar › .toolbar-left · .toolbar-right</td><td>fixed 32px solid black bar across the top</td></tr>
            <tr><td>.app-name</td><td>the product name in the toolbar</td></tr>
            <tr><td>.sidebar › .cells + .sidebar-layers</td><td>fixed solid black column under the toolbar. Rows at the top (user, scope, sample) stay, full width; .sidebar-layers under them scrolls, with a 6px green scrollbar on the left, shown only when it overflows</td></tr>
            <tr><td>.ruler</td><td>glass measuring strip, 10px text</td></tr>
            <tr><td>.selected-tool</td><td>green fill for the toolbar item that is on</td></tr>

            <tr className="sg-group"><td colSpan={2}>Icons</td></tr>
            <tr><td>.icon</td><td>masked SVG from <code>--icon-src</code>, coloured by <code>currentColor</code> or <code>--icon-color</code>; needs an inner <code>&lt;span&gt;</code></td></tr>
            <tr><td>.icon.button</td><td>20px square button: 75% → 100% with a hairline</td></tr>
            <tr><td>.icon.chevron · .right .down .left</td><td>8px chevron, the only fold / dropdown indicator</td></tr>
            <tr><td>.icon.i-check / i-close / i-plus / i-grip / i-chevron</td><td>built-in glyphs</td></tr>
            <tr><td>.icon.fit · .inset-0…8 · .grow-1/2</td><td>fill parent height · pad inward · scale outward</td></tr>
            <tr><td>.icon.disabled · .icon.shimmer</td><td>checkerboard, no interaction · stepped attention pulse</td></tr>

            <tr className="sg-group"><td colSpan={2}>Buttons</td></tr>
            <tr><td>button (bare)</td><td>dim text that brightens on hover</td></tr>
            <tr><td>.btn · .primary · .danger · .disabled</td><td>text button · white, blue on hover · red on hover · 40%</td></tr>
            <tr><td>.btn-row</td><td>buttons side by side under a top divider, sharing the width</td></tr>
            <tr><td>.btn.cta · .btn.hatched</td><td>solid white uppercase, inverts on hover · hatched secondary</td></tr>

            <tr className="sg-group"><td colSpan={2}>Inputs</td></tr>
            <tr><td>.inputbox · .inputbox.lg</td><td>20px field, 6% white · 34px form field with a real border</td></tr>
            <tr><td>.inputbox.plain</td><td>an input that reads as text: no fill or padding; grey underline on hover; field when typing</td></tr>
            <tr><td>textarea.inputbox</td><td>several 16px lines; grows with its text, 3 to 12 lines</td></tr>
            <tr><td>.search</td><td>transparent field, soft edge that goes white on focus</td></tr>
            <tr><td>.selection (Selector)</td><td>the one dropdown: the choice and a chevron; its .option-list opens in a popover. Options: icon (leads, on the left), empty (faded, a plus for the chevron), editable (type or pick), after (a mark after the value), actions (under an .option-list-divider)</td></tr>
            <tr><td>.check · .on</td><td>12px square checkbox, the size of a .swatch</td></tr>
            <tr><td>.slider-container › .slider · .slider-value</td><td>2px line, 12px square thumb (<code>--color</code>), value centred over it</td></tr>
            <tr><td>.slider-bar · .opacity .weight › .slider-bar-fill · input · .slider-bar-value</td><td>20px vertical bar, red line handle, set <code>--value</code> (0–1) · opacity and weight look the same: see-through, filling white up to the handle (<code>.empty</code> at 0%, <code>.full</code> at 100%)</td></tr>

            <tr className="sg-group"><td colSpan={2}>Lists, rows, data</td></tr>
            <tr><td>.option-list › .option-list-item · .active .disabled .danger</td><td>menu; items invert to white</td></tr>
            <tr><td>.option-list.confirm › .confirm-message</td><td>a question above two items</td></tr>
            <tr><td>.list-row · .head .off › .label .count</td><td>16px data row, 8px clear of the box on every side; hover 12% white</td></tr>
            <tr><td>.control-row</td><td>20px label-left, control-right row</td></tr>
            <tr><td>.swatch</td><td>12px square of a data colour, the size of a .check</td></tr>
            <tr><td>.chip · .active .selected</td><td>24px block of a data colour (<code>--chip-color</code>, <code>--chip-contrast</code>, <code>--chip-outline</code>)</td></tr>
            <tr><td>.tag</td><td>green click-to-edit value</td></tr>
            <tr><td>.stats › .stats-table › .stats-label · .stats-percent</td><td>11px two-column figures; 16px rows, padded like a list</td></tr>

            <tr className="sg-group"><td colSpan={2}>Drawers and thumbnails</td></tr>
            <tr><td>.drawer · .drop-active</td><td>foldable group · blue ring while a drag is over it</td></tr>
            <tr><td>.drawer-header</td><td>20px, 10px uppercase: a section label; name left, count and chevron right, the chevron where a dropdown's is; divider between drawers; sticks to the top of a scrolling list until the next one pushes it off</td></tr>
            <tr><td>.unsaved · .saving · .saved · .error</td><td>save state after a name: amber asterisk, turning blue, green check, red asterisk; the chevron's size and stroke</td></tr>
            <tr><td>.drawer-hint</td><td>empty state in a dashed inset edge</td></tr>
            <tr><td>.thumb · .active .selected</td><td>image tile, no edge of its own (cell lines separate it); hover: white edge · in use: 2px white, 1px black inside it · only selected: 2px blue; all inside the box</td></tr>
            <tr><td>.thumb-row</td><td>a .thumb with its .slider-bar down the right side, as cells: no gaps, 1px lines above and between; the thumbnail takes the rest of the width</td></tr>
            <tr><td>.drop-before · .drop-after</td><td>3px blue bar where a dragged item will land</td></tr>

            <tr className="sg-group"><td colSpan={2}>Floating surfaces</td></tr>
            <tr><td>.popover-container · .popover-right</td><td>black, white hairline, 6px arrow up (or left)</td></tr>
            <tr><td>.tooltip · .top .left .right</td><td>the smallest popover: plain text, arrow drawn in outline</td></tr>
            <tr><td>.cells › .cells-row › .cell · .cell.button</td><td>controls packed into boxes split by 1px lines, like a title bar; 24px rows, no fill (glass shows through); a control in a cell loses its own edge. Hover on anything usable: 20% lift and a white edge</td></tr>
            <tr><td>.icon.row-end</td><td>an action at a row's end, in the chevron's place and size (sign out); full-height click area</td></tr>
            <tr><td>.cells-row.heading · .cell-label</td><td>a bold section row; an 88px label column (settings: the user's, then the organization's for an admin)</td></tr>
            <tr><td>.notices › .notice · .ok .error › .notice-head · .notice-message</td><td>corner stack; black box, 24px header (kind left, close right), message 8px clear</td></tr>
            <tr><td>.progress · .busy</td><td>4px track filled to --value; busy: a block steps across</td></tr>
            <tr><td>.window · .static</td><td>draggable panel; white edge just outside at rest, onto the box's own edge on hover</td></tr>
            <tr><td>.window-controls › .window-handle</td><td>24px title bar: a .cells-row; the handle is a .cell holding the title</td></tr>
            <tr><td>.window-content</td><td>body of a window</td></tr>
            <tr><td>.backdrop</td><td>50% black scrim that centres a window</td></tr>
            <tr><td>.dialog › .dialog-note · .dialog-list</td><td>body of a modal: 280–480px column</td></tr>
            <tr><td>.panel › .panel-title · .fineprint</td><td>288px bordered form column</td></tr>
            <tr><td>.edge-handle + -top / -bottom / -left / -right</td><td>4px resize edge, invisible until hovered</td></tr>
        </tbody></table>
    </section>
);

export const Use = () => (
    <section className="sg-section" id="use">
        <h2 className="sg-h">Use it elsewhere</h2>
        <p className="sg-p">Copy <code>xpol.css</code> into the other project and link it. Fonts load from Google Fonts through the <code>@import</code> at the top of the file; replace that line with your own <code>@font-face</code> rules to self-host.</p>
    <pre className="sg-pre">{`<link rel="stylesheet" href="xpol.css">`}</pre>
        <h3 className="sg-sub">Brief for another developer or an AI assistant (click to select)</h3>
    <pre className="sg-pre">{`Style this app with xpol.css. Use its classes and CSS variables; do not invent new colours, radii, shadows or font sizes.
    - Background #000. The toolbar and sidebar are solid black; rulers and floating chrome over the picture use .glass. No grey fills: only white at 10% / 20% / 40% alpha (--fill-1/2/3).
    - border-radius is always 0.
    - Edges are 1px outlines with outline-offset: -1px (.edge-dim at rest, white on hover, 2px when active, plus a 1px black line inside it over images). Windows and popovers are the exception: white at rest, just outside the box, moving onto the box's edge on hover. Use border only for dividers.
    - IBM Plex Mono 12px, letter-spacing -0.5px. Secondary text 10px (.small). Geist Mono only for the app name (.display).
    - Spacing 2 / 4 / 8px. List rows 16px; every other row, control and drawer header 20px; list headers and window title bars 24px; toolbar 32px.
    - Headers: the text starts at 8px on the left; chevrons, icons and counts go on the opposite side, at the right edge.
    - No transitions. Hover = opacity 0.5 -> 1 (icon buttons are full white at rest; only disabled ones fade), or invert to white background with black text. Anything with an edge (icons, fields, dropdowns, cells) gets a white edge on hover.
    - One dropdown: Selector (.selection). It can be editable, carry a mark after its value and actions under its list; no separate type-or-pick input.
    - A sidebar: rows that stay at the top, full width; under them only the drawers scroll, scrollbar on the left; drawer headers stick. Drawers are cells too: thumbnail and slider rows with no gaps, 1px lines between every box, thumbnails as wide as the row allows.
    - Colour only as signal: --green editable value, --blue selection/focus, --red drag handle, --pending (amber) not yet saved, --danger destructive.
    - Text over images uses .text-outline. Images use .pixelated.
- Icons are <span class="icon" style="--icon-src:url(x.svg)"><span></span></span>.
- Never use the HTML title attribute: every tooltip is a .tooltip (useTooltip).
- Dates: year-month-day and 24-hour time, always: 2026-12-17 16:57.`}</pre>
    </section>
);
