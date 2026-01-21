'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface ProductHeroProps {
  product: {
    id: number;
    name: string;
    price: string;
    image: string;
    description: string;
  };
}

export default function ProductHero({ product }: ProductHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect - text scrolls at different speed
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-white pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Sticky Bottle - Desktop only, mobile shows at bottom */}
          <div className="hidden lg:flex lg:sticky lg:top-32 h-[70vh] items-center justify-center">
            <motion.div
              key={`desktop-product-${product.id}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="relative w-full max-w-md h-full"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain drop-shadow-2xl"
                priority
                unoptimized
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 40vw, 600px"
              />
            </motion.div>
          </div>

          {/* Right: Parallax Text Content */}
          <motion.div
            style={{
              y: textY,
              opacity: textOpacity,
            }}
            className="space-y-8 pt-12"
          >
            {/* Product Name */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-7xl md:text-9xl font-bold text-black leading-none"
            >
              {product.name}
            </motion.h1>

            {/* Price */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl font-bold text-red"
            >
              {product.price}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl text-black/70 leading-relaxed max-w-xl"
            >
              {product.description}
            </motion.p>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-4 pt-8"
            >
              <div className="flex items-center gap-4 text-lg">
                <span className="text-black/50">Volume:</span>
                <span className="font-semibold text-black">50ml / 1.7 oz</span>
              </div>
              <div className="flex items-center gap-4 text-lg">
                <span className="text-black/50">Type:</span>
                <span className="font-semibold text-black">Eau de Parfum</span>
              </div>
              <div className="flex items-center gap-4 text-lg">
                <span className="text-black/50">Longevity:</span>
                <span className="font-semibold text-black">8-12 hours</span>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="pt-12 text-black/50 text-sm"
            >
              Scroll to explore the fragrance journey →
            </motion.div>
          </motion.div>

          {/* Mobile Bottle - placed at bottom */}
          <div className="lg:hidden flex items-center justify-center h-[60vh]">
            <motion.div
              key={`mobile-product-${product.id}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="relative w-full max-w-xs h-full"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain drop-shadow-2xl"
                priority
                unoptimized
                sizes="(max-width: 768px) 80vw, 400px"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
