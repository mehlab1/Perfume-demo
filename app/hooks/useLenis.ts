'use client';

import { useEffect, DependencyList } from 'react';
import Lenis from 'lenis';

/**
 * Hook to access the global Lenis instance
 * @returns The Lenis instance or undefined if not initialized
 */
export function useLenis() {
  if (typeof window === 'undefined') return undefined;
  return window.lenis;
}

/**
 * Hook to listen to Lenis scroll events
 * @param callback - Function to call on scroll
 * @param deps - Dependency array
 */
export function useLenisScroll(
  callback: (lenis: Lenis) => void,
  deps: DependencyList = []
) {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.lenis) return;

    window.lenis.on('scroll', callback);

    return () => {
      window.lenis?.off('scroll', callback);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [callback, ...deps]);
}

/**
 * Hook to scroll to a target using Lenis
 */
export function useLenisScrollTo() {
  return (
    target: string | number | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      easing?: (t: number) => number;
      immediate?: boolean;
      lock?: boolean;
      force?: boolean;
    }
  ) => {
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.scrollTo(target, options);
    }
  };
}

/**
 * Hook to stop/start Lenis scrolling
 */
export function useLenisControl() {
  return {
    stop: () => window.lenis?.stop(),
    start: () => window.lenis?.start(),
  };
}
