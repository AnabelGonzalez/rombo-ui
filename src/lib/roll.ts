import { prefersReducedMotion } from './motion';

const strip = '<i>' + Array.from({ length: 10 }, (_, n) => `<span>${n}</span>`).join('') + '</i>';

/** Render `value` inside `el` as rolling digits. Digits match from the right so unchanged ones stay still. */
export function roll(el: HTMLElement, value: number, prefix = '', suffix = '', group = true) {
  const safe = Number.isFinite(value) ? value : 0;
  const negative = safe < 0;
  const rounded = Math.round(Math.abs(safe));
  const text = String(rounded);
  const formatted = group ? rounded.toLocaleString('en-US') : text;
  const first = el.childElementCount === 0;
  if (first) {
    el.classList.add('r-num');
    if (prefix) {
      const pre = document.createElement('b');
      pre.className = 'r-pre';
      pre.textContent = prefix;
      el.append(pre);
    }
    const sign = document.createElement('b');
    sign.className = 'r-sign';
    el.append(sign);
    if (suffix) {
      const suf = document.createElement('b');
      suf.className = 'r-suf';
      suf.textContent = suffix;
      el.append(suf);
    }
  }
  const sign = el.querySelector<HTMLElement>('.r-sign');
  if (sign) sign.textContent = negative ? '-' : '';
  const anchor = el.querySelector('.r-suf');
  let digits = [...el.querySelectorAll<HTMLElement>('.r-dig')];
  while (digits.length < text.length) {
    const b = document.createElement('b');
    b.className = 'r-dig' + (first ? '' : ' is-new');
    b.innerHTML = strip;
    (b.firstChild as HTMLElement).style.setProperty('--d', '0');
    el.insertBefore(b, digits[0] ?? anchor);
    if (!first) { b.offsetWidth; b.classList.remove('is-new'); }
    digits = [...el.querySelectorAll<HTMLElement>('.r-dig')];
  }
  while (digits.length > text.length) {
    const b = digits.shift()!;
    b.classList.remove('r-dig');
    b.style.width = '.6em'; b.offsetWidth; b.style.width = '0';
    prefersReducedMotion() ? b.remove() : setTimeout(() => b.remove(), 420);
  }
  // Sync thousands separators between active digits.
  el.querySelectorAll('.r-sep').forEach((s) => s.remove());
  if (group && digits.length > 3) {
    for (let i = digits.length - 3; i > 0; i -= 3) {
      const sep = document.createElement('b');
      sep.className = 'r-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = ',';
      el.insertBefore(sep, digits[i]);
    }
  }
  digits.forEach((b, i) => (b.firstChild as HTMLElement).style.setProperty('--d', text[i]));
  el.setAttribute('aria-label', `${prefix}${negative ? '-' : ''}${formatted}${suffix}`);
}
