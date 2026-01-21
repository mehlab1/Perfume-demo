# Overlay Component & Page Transitions

## Overview

This implementation includes:
1. **Global Overlay Component** - SVG grain filter + reactive red ring cursor
2. **AnimatePresence Wrapper** - Seamless page transitions
3. **PageTransition Component** - Smooth enter/exit animations

## 1. Overlay Component

### Location
`app/components/Overlay.tsx`

### Features

#### A. SVG Grain Filter
- Subtle noise texture applied globally
- Fixed position overlay at z-index 9999
- 3% opacity for subtle effect
- Fractal noise with turbulence
- Pointer-events disabled (doesn't block interactions)

#### B. Red Ring Cursor
Two-part custom cursor system:

**Outer Ring:**
- 32px diameter (8 x 8 Tailwind units)
- Red border (2px)
- Smooth spring physics animation
- Mix-blend-difference for contrast
- Follows mouse with slight lag

**Inner Dot:**
- 6px diameter (1.5 x 1.5 Tailwind units)
- Red filled circle
- Faster spring physics (more responsive)
- Mix-blend-difference for contrast

### Configuration

```tsx
// Outer ring spring settings
transition={{
  type: "spring",
  stiffness: 500,  // Responsiveness
  damping: 28,     // Smoothness
  mass: 0.5,       // Weight
}}

// Inner dot spring settings
transition={{
  type: "spring",
  stiffness: 1000, // More responsive
  damping: 35,     // Smoother
  mass: 0.3,       // Lighter
}}
```

### Mouse Events
- `mousemove` - Track cursor position
- `mouseleave` - Hide cursor when leaving window
- `mouseenter` - Show cursor when entering window

## 2. Page Transitions

### AnimatePresence Wrapper
**Location**: `app/components/AnimatePresenceWrapper.tsx`

Wraps the entire app in `<AnimatePresence>`:
- `mode="wait"` - Wait for exit animation before entering
- `initial={false}` - Don't animate on first load
- Keys pages by pathname for route changes

### PageTransition Component
**Location**: `app/components/PageTransition.tsx`

Provides consistent enter/exit animations:

```tsx
initial: { opacity: 0, y: 20 }     // Start below + invisible
animate: { opacity: 1, y: 0 }      // Fade in + slide up
exit: { opacity: 0, y: -20 }       // Fade out + slide up
```

Timing:
- Enter: 0.6s with custom easing
- Exit: 0.4s with custom easing
- Easing: `[0.22, 1, 0.36, 1]` (smooth ease-out)

## 3. Layout Integration

### Root Layout Structure

```tsx
<body style={{ cursor: 'none' }}>
  <Overlay />                    {/* Grain + Cursor */}
  <SmoothScroll>                 {/* Lenis smooth scroll */}
    <AnimatePresenceWrapper>     {/* Page transitions */}
      {children}                 {/* Your pages */}
    </AnimatePresenceWrapper>
  </SmoothScroll>
</body>
```

### Layer Stack (z-index)
```
9999 - Grain filter (SVG)
9998 - Custom cursor (ring + dot)
  50 - Lenis control panel
  40 - Page headers
   0 - Page content
```

## 4. Usage in Pages

### Home Page (`app/page.tsx`)
```tsx
export default function Home() {
  return (
    <PageTransition>
      <main>
        {/* Your content */}
      </main>
    </PageTransition>
  );
}
```

### Product Page (`app/product/page.tsx`)
```tsx
export default function ProductPage() {
  return (
    <PageTransition>
      <main>
        {/* Your content */}
      </main>
    </PageTransition>
  );
}
```

## 5. CSS Cursor Override

`app/globals.css`:
```css
/* Hide default cursor globally */
* {
  cursor: none !important;
}
```

This ensures the custom red ring cursor is always visible instead of the default cursor.

## 6. Customization

### Change Cursor Color
Edit `app/components/Overlay.tsx`:
```tsx
// Change from red to another color
<div className="... border-blue" />  // Outer ring
<div className="... bg-blue" />      // Inner dot
```

### Adjust Cursor Size
```tsx
// Outer ring
className="... w-12 h-12"  // Larger (48px)

// Inner dot
className="... w-2 h-2"    // Larger (8px)
```

### Adjust Cursor Physics
```tsx
// Make cursor more responsive
stiffness: 800,   // Higher = faster response
damping: 20,      // Lower = more bounce
mass: 0.3,        // Lower = lighter feel
```

### Change Grain Intensity
```tsx
// In Overlay component SVG
style={{ opacity: 0.05 }}  // More visible (was 0.03)
```

### Modify Transition Duration
Edit `app/components/PageTransition.tsx`:
```tsx
transition: {
  duration: 0.8,  // Slower (was 0.6)
  ease: [0.65, 0, 0.35, 1],  // Different easing
}
```

## 7. Browser Support

✅ All modern browsers support:
- SVG filters
- Framer Motion
- CSS mix-blend-mode
- Custom cursor hiding

## 8. Performance

- **Grain Filter**: GPU-accelerated SVG
- **Cursor**: RequestAnimationFrame via Framer Motion
- **Transitions**: Hardware-accelerated CSS transforms
- **No performance impact** on page scrolling or interactions

## 9. Accessibility

The custom cursor maintains visibility through `mix-blend-difference`:
- Always visible on light backgrounds
- Always visible on dark backgrounds
- Red color provides strong visual feedback

## 10. Navigation Flow

```
Home Page (/) 
    ↓
[Click "View Products"]
    ↓
Page Exit Animation (fade + slide up)
    ↓
Product Page (/product)
    ↓
Page Enter Animation (fade + slide down)
    ↓
[Click "Back to Home"]
    ↓
Smooth transition back
```

## 11. Testing

1. **Visit**: http://localhost:3000
2. **Move mouse** - See red ring cursor follow
3. **Notice grain texture** - Subtle noise overlay
4. **Click "View Products"** - Smooth page transition
5. **Click "Back to Home"** - Reverse transition
6. **Move cursor fast** - See spring physics in action

## Files Structure

```
app/
├── components/
│   ├── Overlay.tsx                    ✅ Grain + Cursor
│   ├── AnimatePresenceWrapper.tsx     ✅ Transition wrapper
│   └── PageTransition.tsx             ✅ Page animations
├── product/
│   └── page.tsx                       ✅ Product page
├── layout.tsx                         ✅ Root layout (integrated)
├── page.tsx                           ✅ Home page
└── globals.css                        ✅ Cursor override
```

## Quick Reference

### Overlay Features
- ✅ SVG grain filter (subtle texture)
- ✅ Red ring cursor (32px outer ring)
- ✅ Red dot cursor (6px inner dot)
- ✅ Spring physics animation
- ✅ Mix-blend-difference contrast
- ✅ Hide on window leave

### Transition Features
- ✅ AnimatePresence wrapper
- ✅ Wait mode (sequential animations)
- ✅ 0.6s enter / 0.4s exit
- ✅ Smooth custom easing
- ✅ Fade + slide animations

### Integration Points
- ✅ Root layout wrapper
- ✅ All pages use PageTransition
- ✅ Works with Lenis smooth scroll
- ✅ Works with GSAP animations
- ✅ Compatible with Framer Motion

---

**Status**: ✅ Fully implemented and ready!
