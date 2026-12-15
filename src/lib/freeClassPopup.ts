/** Regla de aparición de la ventana de clase gratuita en la portada. */
export const POPUP_SCROLL_RATIO = 0.5;
export const POPUP_DELAY_MS = 25_000;

interface PopupState {
  scrollY: number;
  viewportHeight: number;
  pageHeight: number;
  elapsedMs: number;
}

/** Nunca sobre la primera pantalla: al 50 % de la página, o tras 25 s si ya pasó una pantalla completa. */
export const shouldShowFreeClassPopup = ({ scrollY, viewportHeight, pageHeight, elapsedMs }: PopupState) => {
  if (scrollY < viewportHeight) return false;
  const max = pageHeight - viewportHeight;
  if (max > 0 && scrollY / max >= POPUP_SCROLL_RATIO) return true;
  return elapsedMs >= POPUP_DELAY_MS;
};
