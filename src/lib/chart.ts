/**
 * Shared helpers for Rombo UI chart cards (BarChartCard, LineChartCard).
 */

export function formatChartValue(value: number, prefix = '', suffix = ''): string {
  const num = Number.isInteger(value)
    ? value.toLocaleString('en-US')
    : value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  return `${prefix}${num}${suffix}`;
}

export function updateTrendBadge(
  header: HTMLElement | null,
  badgeClass: string,
  valClass: string,
  trend: number,
): void {
  if (!header) return;
  let badge = header.querySelector<HTMLElement>(`.${badgeClass}`);
  if (!badge) {
    badge = document.createElement('span');
    badge.className = `r-badge ${badgeClass}`;
    const ic = document.createElement('span');
    ic.setAttribute('aria-hidden', 'true');
    const tv = document.createElement('span');
    tv.className = valClass;
    const sr = document.createElement('span');
    sr.className = 'r-sr';
    badge.append(ic, tv, sr);
    header.append(badge);
  }
  const isDown = trend < 0;
  badge.classList.toggle('r-badge--accent', !isDown);
  const ic = badge.querySelector('.r-icon, span[aria-hidden="true"]');
  if (ic) ic.className = `r-icon r-icon--sm ${isDown ? 'r-i-trend-down' : 'r-i-trend-up'}`;
  const tv = badge.querySelector(`.${valClass}`);
  if (tv) tv.textContent = `${Math.abs(trend)}%`;
  const sr = badge.querySelector('.r-sr');
  if (sr) sr.textContent = isDown ? ' down' : ' up';
}

export function bindChartTips(
  container: HTMLElement | null,
  pick: HTMLElement | null,
  itemSelector: string,
): void {
  if (!container || !pick) return;
  const setTip = (text: string) => {
    pick.textContent = text;
    pick.classList.toggle('is-on', Boolean(text));
  };
  container.addEventListener('pointerover', (e) => {
    const item = (e.target as HTMLElement).closest<HTMLElement>(itemSelector);
    if (item) setTip(item.dataset.tip ?? '');
  });
  container.addEventListener('focusin', (e) => {
    const item = (e.target as HTMLElement).closest<HTMLElement>(itemSelector);
    if (item) setTip(item.dataset.tip ?? '');
  });
  container.addEventListener('pointerleave', () => setTip(''));
  container.addEventListener('focusout', (e) => {
    if (!container.contains((e as FocusEvent).relatedTarget as Node)) setTip('');
  });
}
