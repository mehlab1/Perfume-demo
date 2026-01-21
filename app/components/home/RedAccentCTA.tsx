'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function RedAccentCTA() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-serif text-6xl md:text-8xl font-bold text-black mb-6">
            Your Story<br />Awaits
          </h2>
          <p className="text-xl text-black/70 max-w-2xl mx-auto">
            Every fragrance is a journey. Begin yours with our exclusive collection
            of luxury perfumes crafted for those who dare to be different.
          </p>
        </motion.div>

        {/* CTA Button with Liquid Fill Effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link href="/product">
            <motion.button
              data-magnetic
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              className="relative px-16 py-6 text-2xl font-bold rounded-full overflow-hidden group"
            >
              {/* Border */}
              <div className="absolute inset-0 border-4 border-black rounded-full" />

              {/* Liquid Fill from Center */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{
                  scale: isHovered ? 2.5 : 0,
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 bg-red rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />

              {/* Text */}
              <motion.span
                animate={{
                  color: isHovered ? '#ffffff' : '#000000',
                }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                Discover the Collection
              </motion.span>

              {/* Arrow Icon */}
              <motion.span
                animate={{
                  x: isHovered ? 10 : 0,
                  color: isHovered ? '#ffffff' : '#000000',
                }}
                transition={{ duration: 0.3 }}
                className="relative z-10 ml-2 inline-block"
              >
                →
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-sm text-black/50"
        >
          Free shipping on orders over $150 • Complimentary samples with every purchase
        </motion.p>
      </div>
    </section>
  );
}
