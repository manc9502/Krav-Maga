import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let instance = null;

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

// Wheel smoothing only: touch devices keep native (momentum) scrolling.
export default function SmoothScroll() {
  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    instance = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false, autoRaf: true });
    return () => { instance?.destroy(); instance = null; };
  }, []);
  return null;
}
