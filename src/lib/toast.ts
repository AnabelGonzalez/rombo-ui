/**
 * Show a toast. Place one <Toaster /> on the page first.
 * toast('Draft saved') · toast('Upload failed', { kind: 'error', action: { label: 'Retry', onClick: retry } })
 */
export type ToastKind = 'success' | 'info' | 'error';
export interface ToastOptions { kind?: ToastKind; action?: { label: string; onClick: () => void }; duration?: number }
export function toast(message: string, options: ToastOptions = {}) {
  window.dispatchEvent(new CustomEvent('rombo:toast', { detail: { message, ...options } }));
}
