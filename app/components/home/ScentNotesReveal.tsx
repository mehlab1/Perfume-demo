'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ScentNotesReveal() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Each bottle flies in from different angles
  const bottle1X = useTransform(scrollYProgress, [0, 0.5], [-300, 0]);
  const bottle1Y = useTransform(scrollYProgress, [0, 0.5], [200, 0]);
  const bottle1Rotate = useTransform(scrollYProgress, [0, 0.5], [-45, 0]);

  const bottle2X = useTransform(scrollYProgress, [0.1, 0.6], [300, 0]);
  const bottle2Y = useTransform(scrollYProgress, [0.1, 0.6], [-150, 0]);
  const bottle2Rotate = useTransform(scrollYProgress, [0.1, 0.6], [45, 0]);

  const bottle3X = useTransform(scrollYProgress, [0.2, 0.7], [0, 0]);
  const bottle3Y = useTransform(scrollYProgress, [0.2, 0.7], [300, 0]);
  const bottle3Rotate = useTransform(scrollYProgress, [0.2, 0.7], [0, 0]);

  const bottles = [
    {
      name: "Top Notes",
      description: "Bergamot, Saffron, & Pink Pepper",
      x: bottle1X,
      y: bottle1Y,
      rotate: bottle1Rotate,
      icon: "🌸",
    },
    {
      name: "Heart Notes",
      description: "Oud, Rose, & Jasmine",
      x: bottle2X,
      y: bottle2Y,
      rotate: bottle2Rotate,
      icon: "🥀",
    },
    {
      name: "Base Notes",
      description: "Amber, Musk, & Sandalwood",
      x: bottle3X,
      y: bottle3Y,
      rotate: bottle3Rotate,
      icon: "🪵",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-white py-20 px-4 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-6xl md:text-8xl font-bold text-black mb-4">
            The Scent Journey
          </h2>
          <p className="text-xl text-black/70 max-w-2xl mx-auto">
            Experience the layers of our signature fragrance
          </p>
        </motion.div>

        {/* Asymmetrical Grid with Flying Bottles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bottles.map((bottle, index) => (
            <motion.div
              key={index}
              style={{
                x: bottle.x,
                y: bottle.y,
                rotate: bottle.rotate,
              }}
              className={`
                relative p-8 bg-white border-2 border-black/10 rounded-lg
                ${index === 0 ? 'md:col-span-1 md:row-span-2' : ''}
                ${index === 1 ? 'md:col-span-2 md:translate-y-12' : ''}
                ${index === 2 ? 'md:col-span-1 md:translate-y-24' : ''}
              `}
            >
              {/* Icon */}
              <div className="text-6xl mb-6 text-center">{bottle.icon}</div>

              {/* Content */}
              <div className="text-center">
                <h3 className="font-serif text-3xl font-bold text-black mb-3">
                  {bottle.name}
                </h3>
                <p className="text-lg text-black/70">
                  {bottle.description}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-red" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-red" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
