/**
 * Add a sliding active indicator to a row of buttons. Used by Tabs and Segmented.
 * The indicator stretches toward the selected option, then catches up from behind.
 */
export function segment(el: HTMLElement, start: number, onPick: (index: number, back: boolean, first: boolean) => void) {
  const buttons = [...el.querySelectorAll<HTMLButtonElement>(':scope > button')];
  const isTabs = el.getAttribute('role') === 'tablist';
  const mark = document.createElement('i');
  mark.className = 'r-seg__mark is-set';
  mark.setAttribute('aria-hidden', 'true');
  el.prepend(mark);
  let at = -1;
  const place = () => {
    const box = el.getBoundingClientRect(), b = buttons[at].getBoundingClientRect();
    mark.style.setProperty('--l', (at ? b.left - box.left : 0) + 'px');
    mark.style.setProperty('--e', (at === buttons.length - 1 ? 0 : box.right - b.right) + 'px');
  };
  const pick = (n: number) => {
    if (n === at) return;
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
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => pick(i));
    if (isTabs) b.addEventListener('keydown', (e) => {
      const L = buttons.length;
      const k = ({ ArrowRight: (i + 1) % L, ArrowLeft: (i + L - 1) % L, Home: 0, End: L - 1 } as Record<string, number>)[e.key];
      if (k !== undefined) { e.preventDefault(); pick(k); buttons[k].focus(); }
    });
  });
  pick(start);
  requestAnimationFrame(() => requestAnimationFrame(() => mark.classList.remove('is-set')));
  const ro = new ResizeObserver(() => { mark.classList.add('is-set'); place(); requestAnimationFrame(() => mark.classList.remove('is-set')); });
  ro.observe(el);
  return { pick, destroy: () => ro.disconnect(), get index() { return at; } };
}
