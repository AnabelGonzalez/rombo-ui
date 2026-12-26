/**
 * Add a sliding active indicator to a row of buttons. Used by Tabs and ButtonGroup.
 * The indicator stretches toward the selected option, then catches up from behind.
 */
export function segment(el: HTMLElement, start: number, onPick: (index: number, back: boolean, first: boolean) => void) {
  const buttons = [...el.querySelectorAll<HTMLButtonElement>(':scope > button')];
  if (!buttons.length) {
    return { pick: () => {}, destroy: () => {}, get index() { return -1; } };
  }
  const isTabs = el.getAttribute('role') === 'tablist';
  const mark = document.createElement('i');
  mark.className = 'r-seg__mark is-set';
  mark.setAttribute('aria-hidden', 'true');
  el.prepend(mark);

  const safeStart = Number.isInteger(start) ? start : Math.trunc(Number(start) || 0);
  const clamped = Math.max(0, Math.min(buttons.length - 1, safeStart));
  const initial = buttons[clamped]?.disabled ? buttons.findIndex((b) => !b.disabled) : clamped;

  let at = -1;
  const place = () => {
    if (at < 0 || !buttons[at]) return;
    const box = el.getBoundingClientRect(), b = buttons[at].getBoundingClientRect();
    mark.style.setProperty('--l', (at ? b.left - box.left : 0) + 'px');
    mark.style.setProperty('--e', (at === buttons.length - 1 ? 0 : box.right - b.right) + 'px');
  };
  const pick = (n: number) => {
    if (!Number.isInteger(n) || n < 0 || n >= buttons.length || buttons[n].disabled || n === at) return;
    const back = n < at, first = at < 0;
    at = n;
    mark.classList.toggle('is-back', back);
    place();
    buttons.forEach((b, i) => {
      b.setAttribute(isTabs ? 'aria-selected' : 'aria-pressed', String(i === n));
      if (isTabs) b.tabIndex = i === n ? 0 : -1;
    });
    onPick(n, back, first);
  };

  const nextEnabled = (from: number, step: 1 | -1) => {
    for (let offset = 1; offset <= buttons.length; offset++) {
      const idx = (from + step * offset + buttons.length) % buttons.length;
      if (!buttons[idx].disabled) return idx;
    }
    return from;
  };

  const ac = new AbortController();
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => pick(i), { signal: ac.signal });
    if (isTabs) b.addEventListener('keydown', (e) => {
      let k: number | undefined;
      if (e.key === 'ArrowRight') k = nextEnabled(i, 1);
      else if (e.key === 'ArrowLeft') k = nextEnabled(i, -1);
      else if (e.key === 'Home') k = buttons.findIndex((btn) => !btn.disabled);
      else if (e.key === 'End') k = buttons.findLastIndex((btn) => !btn.disabled);
      if (k !== undefined && k >= 0) { e.preventDefault(); pick(k); buttons[k].focus(); }
    }, { signal: ac.signal });
  });

  if (initial >= 0) {
    pick(initial);
  } else {
    mark.style.display = 'none';
  }
  requestAnimationFrame(() => requestAnimationFrame(() => mark.classList.remove('is-set')));
  const ro = new ResizeObserver(() => { mark.classList.add('is-set'); place(); requestAnimationFrame(() => mark.classList.remove('is-set')); });
  ro.observe(el);
  return {
    pick,
    destroy: () => {
      ro.disconnect();
      ac.abort();
      mark.remove();
    },
    get index() { return at; },
  };
}
