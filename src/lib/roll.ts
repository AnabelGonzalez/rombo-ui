import { prefersReducedMotion } from './motion';

const strip = '<i>' + Array.from({ length: 10 }, (_, n) => `<span>${n}</span>`).join('') + '</i>';

/** Render `value` inside `el` as rolling digits. Preserves decimals (e.g. $3.40) without rounding away cents. */
export function roll(el: HTMLElement, value: number, prefix = '', suffix = '', group = true, decimals?: number) {
  const safe = Number.isFinite(value) ? value : 0;
  const negative = safe < 0;
  const abs = Math.abs(safe);
  const rounded2 = Math.round(abs * 100) / 100;
  const fracLen = decimals !== undefined ? Math.max(0, Math.min(4, decimals)) : Number.isInteger(rounded2) ? 0 : 2;
  const fixed = abs.toFixed(fracLen);
  const [intPart, fracPart = ''] = fixed.split('.');
  const text = intPart + fracPart;
  const intFormatted = group ? Number(intPart).toLocaleString('en-US') : intPart;
  const formatted = fracPart ? `${intFormatted}.${fracPart}` : intFormatted;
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
  // Sync thousands separators and optional decimal point between active digits.
  el.querySelectorAll('.r-sep, .r-dot').forEach((s) => s.remove());
  if (group && intPart.length > 3) {
    for (let i = intPart.length - 3; i > 0; i -= 3) {
      const sep = document.createElement('b');
      sep.className = 'r-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = ',';
      el.insertBefore(sep, digits[i]);
    }
  }
  if (fracPart.length > 0 && digits[intPart.length]) {
    const dot = document.createElement('b');
    dot.className = 'r-dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.textContent = '.';
    el.insertBefore(dot, digits[intPart.length]);
  }
  digits.forEach((b, i) => (b.firstChild as HTMLElement).style.setProperty('--d', text[i]));
  el.setAttribute('aria-label', `${prefix}${negative ? '-' : ''}${formatted}${suffix}`);
}
