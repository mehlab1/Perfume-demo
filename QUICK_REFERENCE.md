# Quick Reference Guide

## Color Classes

### Background Colors
- `bg-white` - Pure white (#ffffff)
- `bg-black` - Pure black (#000000)
- `bg-red` - Primary red (#ff0000)
- `bg-red-50` through `bg-red-900` - Red shades

### Text Colors
- `text-white`
- `text-black`
- `text-red`
- `text-red-50` through `text-red-900`

## Animation Examples

### Framer Motion

```tsx
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/app/utils/motion';

// Basic animation
<motion.div
  initial="hidden"
  animate="visible"
  variants={fadeInUp}
>
  Content
</motion.div>

// With scroll trigger
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  variants={fadeInUp}
>
  Content
</motion.div>

// Stagger children
<motion.div variants={staggerContainer}>
  <motion.div variants={fadeInUp}>Child 1</motion.div>
  <motion.div variants={fadeInUp}>Child 2</motion.div>
</motion.div>
```

### GSAP

```tsx
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/app/utils/gsap';

function Component() {
  const elementRef = useRef(null);

  useEffect(() => {
    // Simple animation
    gsap.from(elementRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
    });

    // With ScrollTrigger
    gsap.from(elementRef.current, {
      scrollTrigger: {
        trigger: elementRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 100,
      duration: 1,
    });
  }, []);

  return <div ref={elementRef}>Content</div>;
}
```

## Available Framer Motion Variants

- `fadeInUp` - Fade in from bottom
- `fadeIn` - Simple fade in
- `scaleIn` - Scale up with fade
- `staggerContainer` - Container for staggered children
- `slideInLeft` - Slide in from left
- `slideInRight` - Slide in from right

## Available GSAP Utilities

- `fadeIn(element, options)` - Fade in animation
- `slideUp(element, options)` - Slide up animation
- `staggerFadeIn(elements, options)` - Stagger fade animation

## Lenis Smooth Scroll

Lenis is automatically initialized in the layout. No additional setup needed.

To customize Lenis, edit `app/components/SmoothScroll.tsx`.
