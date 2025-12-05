import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Check if device supports smooth scroll (not low-power mode, etc.)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      return; // Skip Lenis for users who prefer reduced motion
    }

    try {
      // Initialize Lenis
      const lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        normalizeWheel: true,
        autoResize: true,
      });

      lenisRef.current = lenis;

      // Animation frame loop
      let rafId;
      function raf(time) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);

      // Expose lenis to window for debugging
      window.lenis = lenis;

      return () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
        lenisRef.current = null;
        window.lenis = null;
      };
    } catch (error) {
      console.warn('Lenis initialization failed:', error);
    }
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
