import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Drawer, Icon, InputBox, Modal, Notice, Popover, Progress, Selector, Slider, TooltipProvider, useTooltip, Window } from '../src/index';

describe('Icon', () => {
  it('uses the built-in drawing by name, any other name as a url', () => {
    const { container } = render(<><Icon name="check" /><Icon name="/save.svg" /></>);
    const [built, url] = container.querySelectorAll<HTMLElement>('.icon');
    expect(built).toHaveProperty('className', expect.stringContaining('i-check'));
    expect(url.style.getPropertyValue('--icon-src')).toBe('url("/save.svg")');
  });

  it('as a button, Enter clicks it', () => {
    const onClick = vi.fn();
    render(<Icon name="close" classes="button" aria-label="Close" onClick={onClick} />);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Close' }), { key: 'Enter' });
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe('InputBox', () => {
  const edit = (input: HTMLInputElement, text: string, key: string) => {
    act(() => input.focus());
    fireEvent.change(input, { target: { value: text } });
    fireEvent.keyDown(input, { key });
  };

  it('Enter commits a change, and only a change', () => {
    const onCommit = vi.fn();
    render(<InputBox defaultValue="TS-027" onCommit={onCommit} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    edit(input, 'TS-028', 'Enter');
    edit(input, 'TS-028', 'Enter');
    expect(onCommit.mock.calls).toEqual([['TS-028']]);
  });

  // Controlled too: the parent's state has to go back, not just the box.
  it('Escape puts back what was there, and commits nothing', () => {
    const onCommit = vi.fn();
    const Box = () => { const [v, setV] = useState('12'); return <><InputBox value={v} onChange={e => setV(e.target.value)} onCommit={onCommit} /><b>{v}</b></>; };
    render(<Box />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    edit(input, '99', 'Escape');
    expect([input.value, screen.getByText(/\d+/).textContent]).toEqual(['12', '12']);
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('Tab in an empty box takes the placeholder', () => {
    render(<InputBox placeholder="Granite" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(input.value).toBe('Granite');
  });

  it("keeps its keys from the app's shortcuts", () => {
    const shortcut = vi.fn();
    render(<div onKeyDown={shortcut}><InputBox /></div>);
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'z' });
    expect(shortcut).not.toHaveBeenCalled();
  });
});

describe('Drawer', () => {
  it('folds and unfolds on its header', () => {
    render(<Drawer title="CANVAS" count={2} startClosed>body</Drawer>);
    expect(screen.queryByText('body')).toBeNull();
    fireEvent.click(screen.getByText('CANVAS'));
    expect(screen.getByText('body')).toBeTruthy();
    fireEvent.click(screen.getByText('CANVAS'));
    expect(screen.queryByText('body')).toBeNull();
  });
});

describe('Progress', () => {
  it('fills to its value, or is busy without one', () => {
    render(<><Progress value={0.4} /><Progress /></>);
    const [filled, busy] = screen.getAllByRole('progressbar');
    expect(filled.getAttribute('aria-valuenow')).toBe('0.4');
    expect(filled.style.getPropertyValue('--value')).toBe('0.4');
    expect(busy.classList.contains('busy')).toBe(true);
  });
});

describe('Slider', () => {
  it('hands back a number', () => {
    const onChange = vi.fn();
    render(<Slider horizontal value={10} onChange={onChange} min={5} max={100} step={1} unit="px" label="size" />);
    expect(screen.getByText('10px')).toBeTruthy();
    fireEvent.change(screen.getByRole('slider', { name: 'size' }), { target: { value: '42' } });
    expect(onChange).toHaveBeenCalledWith(42);
  });

  it('as a bar: 0 to 1, shown as a percent, marked empty and full at the ends', () => {
    const { container, rerender } = render(<Slider type="WEIGHT" value={0.5} onChange={() => {}} />);
    const bar = container.firstElementChild!;
    expect(screen.getByText('50%')).toBeTruthy();
    expect(screen.getByRole('slider').getAttribute('max')).toBe('1');
    rerender(<Slider type="WEIGHT" value={0} onChange={() => {}} />);
    expect(bar.className).toBe('slider-bar weight empty');
    rerender(<Slider type="WEIGHT" value={1} onChange={() => {}} />);
    expect(bar.className).toBe('slider-bar weight full');
  });
});

describe('Popover', () => {
  const pop = (inner?: boolean) => (
    <Popover anchor={(_, toggle) => <button onClick={toggle}>open</button>}>
      {close => <div>
        <button onClick={close}>done</button>
        {inner && <Popover anchor={(_, toggle) => <button onClick={toggle}>inner</button>}><span>deep</span></Popover>}
      </div>}
    </Popover>
  );

  it('toggles on its anchor and closes itself through children', () => {
    render(pop());
    fireEvent.click(screen.getByText('open'));
    fireEvent.click(screen.getByText('done'));
    expect(screen.queryByText('done')).toBeNull();
  });

  it('closes on Escape and on a click outside, not on one inside', () => {
    render(pop());
    fireEvent.click(screen.getByText('open'));
    fireEvent.mouseDown(screen.getByText('done'));
    expect(screen.getByText('done')).toBeTruthy();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText('done')).toBeNull();
    fireEvent.click(screen.getByText('open'));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('done')).toBeNull();
  });

  // Selector opens inside popovers in Mosaic, so this one matters.
  it('a click in a nested popover is not outside the outer one', () => {
    render(pop(true));
    fireEvent.click(screen.getByText('open'));
    fireEvent.click(screen.getByText('inner'));
    fireEvent.mouseDown(screen.getByText('deep'));
    expect(screen.getByText('done')).toBeTruthy();
  });
});

describe('Selector', () => {
  const options = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }];

  it('shows the choice, picks from the list and closes', () => {
    const onChange = vi.fn();
    render(<Selector options={options} value="a" onChange={onChange} />);
    fireEvent.click(screen.getByText('Alpha'));
    fireEvent.click(screen.getByText('Beta'));
    expect(onChange).toHaveBeenCalledWith('b');
    expect(screen.queryByText('Beta')).toBeNull();
  });

  it('runs an action from under the list', () => {
    const onClick = vi.fn();
    render(<Selector options={options} value="a" onChange={() => {}} actions={[{ label: 'Delete', onClick, danger: true }]} />);
    fireEvent.click(screen.getByText('Alpha'));
    fireEvent.click(screen.getByText('Delete'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  // Every click away blurs it, so only a real change may get through.
  it('editable: commits trimmed text, ignores blank or unchanged', () => {
    const onChange = vi.fn();
    render(<Selector options={options} value="a" onChange={onChange} editable />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    for (const v of ['a', '  ', ' c ']) { input.value = v; fireEvent.blur(input); }
    expect(onChange.mock.calls).toEqual([['c']]);
  });
});

describe('Notice', () => {
  it('titles itself by kind; an error is an alert', () => {
    render(<><Notice kind="ok" /><Notice kind="error">bad</Notice></>);
    expect(screen.getByText('Done')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toContain('bad');
  });

  it('closes after its timeout, holding while hovered', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Notice timeout={1000} onClose={onClose}>hi</Notice>);
    const notice = screen.getByRole('status');
    fireEvent.mouseEnter(notice);
    act(() => vi.advanceTimersByTime(2000));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseLeave(notice);
    act(() => vi.advanceTimersByTime(1000));
    expect(onClose).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });
});

describe('Tooltip', () => {
  const Tipped = () => <span {...useTooltip()('Undo')}>btn</span>;

  it('shows on hover, goes on leave or any press', () => {
    render(<TooltipProvider><Tipped /></TooltipProvider>);
    fireEvent.mouseEnter(screen.getByText('btn'));
    expect(screen.getByRole('tooltip').textContent).toBe('Undo');
    fireEvent.mouseLeave(screen.getByText('btn'));
    expect(screen.queryByRole('tooltip')).toBeNull();
    fireEvent.mouseEnter(screen.getByText('btn'));
    fireEvent.pointerDown(window);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
});

describe('Window', () => {
  HTMLElement.prototype.setPointerCapture = () => {};   // jsdom has none
  const Win = (props: { onClose?: () => void }) => {
    const [open, setOpen] = useState(true);
    return open ? <Window title="Lens" x={100} y={100} width={300} onClose={props.onClose ?? (() => setOpen(false))}>content</Window> : null;
  };
  const box = () => screen.getByText('Lens').closest<HTMLElement>('.window')!.style;
  const pull = (el: Element, dx: number, dy = 0) => {
    fireEvent.pointerDown(el, { button: 0, clientX: 0, clientY: 0, pointerId: 1 });
    fireEvent.pointerMove(el, { clientX: dx, clientY: dy, pointerId: 1 });
    fireEvent.pointerUp(el, { pointerId: 1 });
  };

  it('folds, and closes', () => {
    const onClose = vi.fn();
    render(<Win onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Fold' }));
    expect(screen.queryByText('content')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('moves by its title bar; resizing stops at the minimum width', () => {
    render(<Win />);
    pull(screen.getByText('Lens'), 50, 20);
    expect([box().left, box().top]).toEqual(['150px', '120px']);
    pull(document.querySelector('.edge-handle-left')!, 500);
    expect([box().left, box().width]).toEqual(['270px', '180px']);   // the right edge stays put
  });
});

describe('Modal', () => {
  it('closes on Escape or the scrim, not a click inside', () => {
    const onClose = vi.fn();
    render(<Modal title="Sign in" onClose={onClose}>form</Modal>);
    fireEvent.mouseDown(screen.getByText('form'));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseDown(document.querySelector('.backdrop')!);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
