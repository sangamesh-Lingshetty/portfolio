/** Tiny window-event bus for global chrome (palette, toast). */

export const OPEN_PALETTE = "sl:open-palette";
export const TOAST = "sl:toast";
/** Fires a meteor shower in the starfield ("Make a wish"). */
export const WISH = "sl:wish";

export type ToastDetail = { text: string; keys?: readonly string[]; after?: string; ms?: number };

export function openPalette(): void {
  window.dispatchEvent(new Event(OPEN_PALETTE));
}

export function showToast(detail: ToastDetail): void {
  window.dispatchEvent(new CustomEvent<ToastDetail>(TOAST, { detail }));
}

/** Meteor shower plus a toast with tonight's real moon phase. */
export function makeAWish(toastText: string): void {
  window.dispatchEvent(new Event(WISH));
  showToast({ text: toastText, ms: 4200 });
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
