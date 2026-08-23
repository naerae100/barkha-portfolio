import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

// Wraps the app — initializes Lenis for buttery momentum scroll.
// Skips on touch devices (native momentum is already smooth there).
export default function SmoothScroll({ children }) {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return; // touch — skip
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 0.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      lerp: 0.15,
      wheelMultiplier: 1.3,
    });

    let raf;
    const tick = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return children;
}
