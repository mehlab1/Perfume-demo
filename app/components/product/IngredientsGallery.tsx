'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ingredients = [
  { name: 'Oud Wood', image: '🪵', color: '#8B4513' },
  { name: 'Rose Petals', image: '🌹', color: '#E31B23' },
  { name: 'Amber Resin', image: '💎', color: '#FFA500' },
  { name: 'Vanilla', image: '🌿', color: '#F5DEB3' },
  { name: 'Musk', image: '✨', color: '#C0C0C0' },
  { name: 'Bergamot', image: '🍋', color: '#FFD700' },
];

export default function IngredientsGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current; // Store ref value
    let ctx: gsap.Context | null = null;

    // Wait for Lenis to initialize and DOM to be ready
    const timer = setTimeout(() => {
      if (!container) return;

      ctx = gsap.context(() => {
        // Float each ingredient with subtle parallax effect
        ingredients.forEach((_, index) => {
          const element = container.querySelector(
            `[data-ingredient="${index}"]`
          );

          if (element) {
            // Animate with subtle upward float as you scroll
            // Keep the animation range smaller to prevent vanishing
            gsap.fromTo(
              element,
              {
                y: 30,
              },
              {
                y: -30,
                ease: 'none',
                scrollTrigger: {
                  trigger: container,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1,
                  invalidateOnRefresh: true,
                  markers: false,
                },
              }
            );
          }
        });
      }, container);

      // Refresh ScrollTrigger after setup
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(timer);
      if (ctx) {
        ctx.revert();
      }
      // Only kill ScrollTriggers related to this component
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-white py-32 overflow-hidden min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="font-serif text-7xl font-bold text-black mb-6">
            Precious Ingredients
          </h2>
          <p className="text-black/60 text-2xl max-w-2xl mx-auto">
            Handpicked from around the world, each ingredient tells a story
          </p>
        </motion.div>

        {/* Floating Ingredients Grid */}
        <div className="relative min-h-[80vh]">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={index}
              data-ingredient={index}
              className="absolute"
              style={{
                left: `${15 + (index % 3) * 30}%`,
                top: `${20 + Math.floor(index / 3) * 40}%`,
                willChange: 'transform, opacity',
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.2,
                rotate: 5,
                transition: { duration: 0.3 },
              }}
            >
              <div className="relative group cursor-pointer">
                {/* Background Circle */}
                <div
                  className="absolute inset-0 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: ingredient.color }}
                />

                {/* Ingredient Card */}
                <div className="relative bg-white border-2 border-black/10 rounded-2xl p-8 shadow-xl group-hover:shadow-2xl transition-shadow">
                  <div className="text-6xl mb-4 text-center">
                    {ingredient.image}
                  </div>
                  <p className="text-xl font-semibold text-black text-center whitespace-nowrap">
                    {ingredient.name}
                  </p>

                  {/* Accent Line */}
                  <motion.div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 bg-red"
                    initial={{ width: 0 }}
                    whileHover={{ width: '80%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-black/40 text-sm mt-20"
        >
          Scroll to watch ingredients float upward
        </motion.p>
      </div>
    </section>
  );
}
