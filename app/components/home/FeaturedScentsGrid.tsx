'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedScentsGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Midnight Oud",
      price: "$185",
      size: "large",
      image: "/product-1.png",
      slug: "midnight-oud",
    },
    {
      id: 2,
      name: "Rose Noir",
      price: "$165",
      size: "small",
      image: "/product-2.png",
      slug: "rose-noir",
    },
    {
      id: 3,
      name: "Amber Essence",
      price: "$145",
      size: "small",
      image: "/product-3.png",
      slug: "amber-essence",
    },
    {
      id: 4,
      name: "Sultan Reserve",
      price: "$225",
      size: "large",
      image: "/product-1.png",
      slug: "sultan-reserve",
    },
  ];

  return (
    <section className="min-h-screen bg-black py-20 px-4" data-featured-scents>
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-6xl md:text-8xl font-bold text-white mb-4">
            Featured Scents
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Discover our curated selection of premium fragrances
          </p>
        </motion.div>

        {/* 2-Column Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <Link key={product.id} href={`/product/${product.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                data-ripple
                className={`
                  relative overflow-hidden rounded-lg cursor-pointer group
                  ${product.size === 'large' ? 'md:row-span-2' : 'md:row-span-1'}
                  ${product.size === 'large' ? 'h-[600px]' : 'h-[290px]'}
                `}
              >
                {/* Product Image Container with Liquid Ripple Effect */}
                <div className="absolute inset-0 bg-white/5">
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.15 : 1,
                      filter: hoveredIndex === index ? 'blur(8px)' : 'blur(0px)',
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="w-full h-full bg-gradient-to-br from-red/20 via-white/10 to-black/20"
                  />
                  
                  {/* Product Image */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-12"
                      priority={index < 2}
                      sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 600px"
                    />
                  </motion.div>
                </div>

              {/* Overlay Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0.7,
                    y: hoveredIndex === index ? 0 : 20,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-serif text-3xl font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl text-red font-bold">{product.price}</p>
                </motion.div>

                {/* Hover Red Border */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-red origin-left"
                />
              </div>

              {/* Liquid Ripple Overlay */}
              {hoveredIndex === index && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 2, opacity: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-red rounded-full blur-3xl"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              )}
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
