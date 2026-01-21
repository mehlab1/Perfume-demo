'use client';

import { useEffect, useRef, ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Integrate with GSAP ScrollTrigger
    lenisRef.current.on('scroll', () => {
      ScrollTrigger.update();
    });

    // RAF loop
    function raf(time: number) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Expose Lenis instance globally for GSAP ScrollTrigger integration
    if (typeof window !== 'undefined') {
      window.lenis = lenisRef.current;
    }

    // Refresh ScrollTrigger after a short delay to ensure everything is loaded
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      lenisRef.current?.destroy();
      if (typeof window !== 'undefined') {
        delete window.lenis;
      }
    };
  }, []);

  return <>{children}</>;
}
