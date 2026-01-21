# Lenis Smooth Scroll Implementation

## Overview

The application uses **Lenis** for smooth scrolling across the entire layout. The implementation wraps all content and provides seamless integration with GSAP ScrollTrigger.

## Architecture

### 1. SmoothScroll Component (`app/components/SmoothScroll.tsx`)

A wrapper component that initializes Lenis and wraps the entire application:

```tsx
<SmoothScroll>
  {children}
</SmoothScroll>
```

**Features:**
- ✅ Initializes Lenis with optimized settings
- ✅ Manages RAF (RequestAnimationFrame) loop
- ✅ Exposes Lenis instance globally for GSAP integration
- ✅ Proper cleanup on unmount

**Configuration:**
```typescript
duration: 1.2              // Scroll duration
easing: custom function    // Smooth easing curve
orientation: 'vertical'    // Scroll direction
smoothWheel: true          // Enable smooth wheel scrolling
wheelMultiplier: 1         // Wheel scroll speed
touchMultiplier: 2         // Touch scroll speed
infinite: false            // Disable infinite scroll
```

### 2. Layout Integration (`app/layout.tsx`)

The root layout wraps all children with SmoothScroll:

```tsx
<body>
  <SmoothScroll>
    {children}
  </SmoothScroll>
</body>
```

### 3. GSAP Integration (`app/utils/gsap.ts`)

Automatically syncs Lenis with GSAP ScrollTrigger:

```typescript
// Lenis updates ScrollTrigger on scroll
window.lenis.on('scroll', ScrollTrigger.update);

// ScrollTrigger uses Lenis for smooth scrolling
ScrollTrigger.scrollerProxy(document.body, { ... });
```

### 4. Custom Hooks (`app/hooks/useLenis.ts`)

#### `useLenis()`
Access the global Lenis instance:
```tsx
const lenis = useLenis();
```

#### `useLenisScroll(callback, deps)`
Listen to scroll events:
```tsx
useLenisScroll((lenis) => {
  console.log('Scroll progress:', lenis.progress);
}, []);
```

#### `useLenisScrollTo()`
Programmatically scroll to targets:
```tsx
const scrollTo = useLenisScrollTo();

scrollTo(0);                    // Scroll to top
scrollTo('#section');           // Scroll to element
scrollTo(500);                  // Scroll to position
scrollTo('#section', {
  offset: -100,                 // Offset from target
  duration: 2,                  // Animation duration
  immediate: false,             // Disable smooth animation
});
```

#### `useLenisControl()`
Control scroll behavior:
```tsx
const { stop, start } = useLenisControl();

stop();   // Stop scrolling
start();  // Resume scrolling
```

### 5. Type Definitions (`app/types/lenis.d.ts`)

TypeScript definitions for global Lenis instance:
```typescript
interface Window {
  lenis?: Lenis;
}
```

## Usage Examples

### Basic Component with Scroll Tracking

```tsx
'use client';

import { useState } from 'react';
import { useLenisScroll } from '@/app/hooks/useLenis';

export function ScrollTracker() {
  const [progress, setProgress] = useState(0);

  useLenisScroll((lenis) => {
    setProgress(lenis.progress * 100);
  }, []);

  return <div>Scroll: {progress.toFixed(0)}%</div>;
}
```

### Scroll to Element Button

```tsx
'use client';

import { useLenisScrollTo } from '@/app/hooks/useLenis';

export function ScrollButton() {
  const scrollTo = useLenisScrollTo();

  return (
    <button onClick={() => scrollTo('#target', { offset: -100 })}>
      Scroll to Target
    </button>
  );
}
```

### Stop/Start Scroll (Modal Example)

```tsx
'use client';

import { useEffect } from 'react';
import { useLenisControl } from '@/app/hooks/useLenis';

export function Modal({ isOpen, children }) {
  const { stop, start } = useLenisControl();

  useEffect(() => {
    if (isOpen) {
      stop();  // Prevent background scrolling
    } else {
      start(); // Re-enable scrolling
    }
  }, [isOpen, stop, start]);

  return isOpen ? <div>{children}</div> : null;
}
```

### GSAP ScrollTrigger with Lenis

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/app/utils/gsap';

export function AnimatedSection() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(ref.current, {
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
      },
      opacity: 0,
      y: 100,
    });
  }, []);

  return <div ref={ref}>Animated with Lenis + GSAP</div>;
}
```

## Demo Component

The `LenisExample` component (`app/components/LenisExample.tsx`) provides a control panel showing:
- Real-time scroll progress
- Scroll to top button
- Navigate to sections
- Stop/Start controls

## Best Practices

1. **Wrapper Placement**: Keep `<SmoothScroll>` in the root layout for app-wide smooth scrolling

2. **GSAP Integration**: The GSAP utils automatically sync with Lenis - no extra setup needed

3. **Scroll Targets**: Use IDs for navigation targets:
   ```tsx
   <section id="about">...</section>
   <button onClick={() => scrollTo('#about')}>Go to About</button>
   ```

4. **Performance**: Lenis is optimized and runs on RAF - no performance concerns

5. **Modal/Overlay**: Use `stop()` and `start()` to control scrolling when showing modals

## Customization

Edit `app/components/SmoothScroll.tsx` to customize Lenis behavior:

```typescript
duration: 1.5,              // Slower scroll
wheelMultiplier: 0.5,       // Reduce scroll speed
touchMultiplier: 3,         // Faster touch scroll
infinite: true,             // Enable infinite scroll
```

## Browser Support

Lenis works on all modern browsers:
- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## Resources

- [Lenis Documentation](https://github.com/darkroomengineering/lenis)
- [GSAP ScrollTrigger](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
