/** True when the user has enabled reduced motion in their OS or browser settings. */
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Run a DOM update inside a View Transition when supported and reduced motion is off. */
export function withViewTransition(change: () => void): { finished: Promise<unknown>; ready: Promise<unknown> } {
  const d = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<unknown>; ready: Promise<unknown> } };
  if (d.startViewTransition && !prefersReducedMotion()) return d.startViewTransition(change);
  change();
  return { finished: Promise.resolve(), ready: Promise.resolve() };
}
