import { describe, expect, it } from "vitest";
import { shouldShowFreeClassPopup } from "./freeClassPopup";

const page = { viewportHeight: 800, pageHeight: 8800 }; // 8000 px desplazables

describe("ventana de clase gratuita", () => {
  it("sale al bajar el 50 % de la página", () => {
    expect(shouldShowFreeClassPopup({ ...page, scrollY: 3999, elapsedMs: 0 })).toBe(false);
    expect(shouldShowFreeClassPopup({ ...page, scrollY: 4000, elapsedMs: 0 })).toBe(true);
  });
  it("sale a los 25 s solo si ya bajó una pantalla completa", () => {
    expect(shouldShowFreeClassPopup({ ...page, scrollY: 800, elapsedMs: 24_999 })).toBe(false);
    expect(shouldShowFreeClassPopup({ ...page, scrollY: 800, elapsedMs: 25_000 })).toBe(true);
  });
  it("nunca sale sobre la primera pantalla", () => {
    expect(shouldShowFreeClassPopup({ ...page, scrollY: 799, elapsedMs: 60_000 })).toBe(false);
    expect(shouldShowFreeClassPopup({ viewportHeight: 800, pageHeight: 1200, scrollY: 400, elapsedMs: 60_000 })).toBe(false);
  });
});
