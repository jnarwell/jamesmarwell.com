const KEYS = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down',
  Space: 'jump', KeyZ: 'jump', ArrowUp: 'jump', KeyW: 'jump', KeyX: 'hook', KeyJ: 'hook',
  ShiftLeft: 'boost', ShiftRight: 'boost', KeyL: 'boost', KeyC: 'item', KeyK: 'item',
};
const PAD = { 0: 'jump', 1: 'item', 2: 'hook', 3: 'item', 5: 'boost', 7: 'boost', 12: 'jump', 13: 'down', 14: 'left', 15: 'right' };

export function makeInput(touchRoot) {
  let held = new Set(), touched = new Map();
  const typing = e => e.target instanceof HTMLInputElement;
  addEventListener('keydown', e => { if (KEYS[e.code] && !typing(e) && !e.metaKey && !e.ctrlKey) { held = new Set(held).add(e.code); e.preventDefault(); } });
  addEventListener('keyup', e => { held = new Set([...held].filter(k => k !== e.code)); });
  addEventListener('blur', () => { held = new Set(); touched = new Map(); });

  // Sliding a thumb from one button to the next works, so buttons are found by position.
  const onTouch = e => {
    e.preventDefault();
    touched = new Map([...e.touches].map(t => [t.identifier, document.elementFromPoint(t.clientX, t.clientY)?.closest('[data-key]')?.dataset.key]));
    for (const b of touchRoot.querySelectorAll('[data-key]')) b.classList.toggle('on', [...touched.values()].includes(b.dataset.key));
  };
  for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) touchRoot.addEventListener(type, onTouch, { passive: false });

  return () => {
    const on = new Set([...[...held].map(k => KEYS[k]), ...touched.values()]);
    for (const pad of navigator.getGamepads?.() ?? []) {
      if (!pad) continue;
      pad.buttons.forEach((b, i) => { if (b.pressed && PAD[i]) on.add(PAD[i]); });
      if (pad.axes[0] < -0.4) on.add('left'); if (pad.axes[0] > 0.4) on.add('right'); if (pad.axes[1] > 0.6) on.add('down');
    }
    return { left: on.has('left'), right: on.has('right'), down: on.has('down'), jump: on.has('jump'), hook: on.has('hook'), boost: on.has('boost'), item: on.has('item') };
  };
}
