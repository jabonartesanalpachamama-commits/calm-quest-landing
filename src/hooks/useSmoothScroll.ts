import { useEffect } from "react";
import Lenis from "lenis";

declare global { interface Window { __lenis?: Lenis } }

/** Desplazamiento suave con inercia (rueda); táctil nativo, desactivado con movimiento reducido. Se destruye al desmontar. */
export const useSmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => !!node.closest?.('[role="dialog"], [data-radix-popper-content-wrapper], [data-lenis-prevent]'),
    });
    window.__lenis = lenis;
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    // Modales: Radix bloquea el scroll del body; pausa lenis mientras tanto.
    const sync = () => (document.body.hasAttribute("data-scroll-locked") || getComputedStyle(document.body).overflow === "hidden" ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["style", "data-scroll-locked", "class"] });
    // Anclas internas
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      const id = a?.getAttribute("href");
      if (!a || !id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement);
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf); mo.disconnect(); document.removeEventListener("click", onClick);
      lenis.destroy(); if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);
};
