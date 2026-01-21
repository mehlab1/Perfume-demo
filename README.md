# Perfume Demo 2.0

A Next.js App Router project with Tailwind CSS, GSAP, Framer Motion, and Lenis smooth scrolling.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **GSAP** - Professional-grade animation library
- **Framer Motion** - React animation library
- **Lenis** - Smooth scroll library

## Theme

This project uses a **White/Black/Red** color scheme:

- **White**: `#ffffff`
- **Black**: `#000000`
- **Red**: `#ff0000` (with shades from 50-900)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Structure

```
app/
├── components/
│   └── SmoothScroll.tsx    # Lenis smooth scroll component
├── utils/
│   ├── gsap.ts             # GSAP utilities and animations
│   └── motion.ts           # Framer Motion variants
├── globals.css             # Global styles with Tailwind theme
├── layout.tsx              # Root layout with smooth scroll
└── page.tsx                # Home page with animations
```

## Animation Libraries

### GSAP

GSAP utilities are available in `app/utils/gsap.ts`:

```tsx
import { gsap, fadeIn, slideUp, staggerFadeIn } from '@/app/utils/gsap';
```

### Framer Motion

Framer Motion variants are in `app/utils/motion.ts`:

```tsx
import { fadeInUp, fadeIn, scaleIn, staggerContainer } from '@/app/utils/motion';
```

### Lenis Smooth Scroll

Lenis is automatically initialized in the root layout. It provides smooth scrolling throughout the app.

## Tailwind Configuration

The theme is configured in two places:

1. **globals.css** - CSS variables and Tailwind v4 `@theme` directive
2. **tailwind.config.js** - Extended color palette for the White/Black/Red theme

### Using Theme Colors

```tsx
// In your components
<div className="bg-white text-black">
  <button className="bg-red hover:bg-red-600">Click me</button>
</div>
```

## Building for Production

```bash
npm run build
npm start
```

## Learn More


To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
