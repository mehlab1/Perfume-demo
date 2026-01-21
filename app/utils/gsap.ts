import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  
  // Integrate GSAP ScrollTrigger with Lenis
  // This ensures ScrollTrigger updates when Lenis scrolls
  ScrollTrigger.defaults({
    markers: false,
  });
  
  // Sync Lenis with ScrollTrigger
  if (window.lenis) {
    window.lenis.on('scroll', ScrollTrigger.update);
  }
  
  // Tell ScrollTrigger to use Lenis's smooth scroll
  ScrollTrigger.scrollerProxy(document.body, {
    scrollTop(value) {
      if (arguments.length && window.lenis && value !== undefined) {
        window.lenis.scrollTo(value, { immediate: true });
      }
      return window.lenis?.scroll ?? 0;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });
}

export { gsap, ScrollTrigger };

// Common GSAP animations
export const fadeIn = (element: string | Element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    ...options,
  });
};

export const slideUp = (element: string | Element, options = {}) => {
  return gsap.from(element, {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    ...options,
  });
};

export const staggerFadeIn = (elements: string | Element[], options = {}) => {
  return gsap.from(elements, {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out',
    ...options,
  });
};
