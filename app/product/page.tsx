'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import PageTransition from '../components/PageTransition';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CollectionPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredCardRect, setHoveredCardRect] = useState<DOMRect | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Magnetic cursor tracking for Quick View button
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const magneticX = useSpring(mouseX, springConfig);
  const magneticY = useSpring(mouseY, springConfig);

  const products = [
    {
      id: 1,
      name: 'Sultan Reserve',
      description: 'A regal blend of oud and amber',
      price: '$350',
      image: '/product-1.png',
      slug: 'sultan-reserve',
      dominant_note_color: '#000000', // Black for Dark Oud
      width: 'wide', // 60%
    },
    {
      id: 2,
      name: 'Rose Noir',
      description: 'Dark roses meet precious woods',
      price: '$280',
      image: '/product-2.png',
      slug: 'rose-noir',
      dominant_note_color: '#E31B23', // Red for Rose Oud
      width: 'narrow', // 40%
    },
    {
      id: 3,
      name: 'Amber Mystique',
      description: 'Golden amber with vanilla undertones',
      price: '$320',
      image: '/product-3.png',
      slug: 'amber-mystique',
      dominant_note_color: '#E31B23', // Red theme color
      width: 'narrow', // 40%
    },
    {
      id: 4,
      name: 'Oud Absolute',
      description: 'Pure agarwood essence',
      price: '$400',
      image: '/product-1.png',
      slug: 'oud-absolute',
      dominant_note_color: '#000000', // Black for Dark Oud
      width: 'wide', // 60%
    },
  ];

  // Prompt 24: GSAP Reveal on Scroll - Cards fade in and slide up
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('[data-product-card]');

      cards?.forEach((card) => {
        // Card reveal animation
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Prompt 24: Product name appears in Playfair Display when 50% visible
        const productName = card.querySelector('[data-product-name]');
        if (productName) {
          gsap.fromTo(
            productName,
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 50%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Prompt 25: Magnetic Quick View - Button follows cursor inside card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (hoveredIndex === index && hoveredCardRect) {
      const x = e.clientX - hoveredCardRect.left;
      const y = e.clientY - hoveredCardRect.top;
      
      // Magnetic pull toward cursor
      const centerX = hoveredCardRect.width / 2;
      const centerY = hoveredCardRect.height / 2;
      
      const deltaX = x - centerX;
      const deltaY = y - centerY;
      
      // Limit magnetic range
      const maxDistance = 150;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const factor = Math.min(distance / maxDistance, 1);
      
      mouseX.set(deltaX * factor * 0.3);
      mouseY.set(deltaY * factor * 0.3);
    }
  };

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
    const rect = cardRefs.current[index]?.getBoundingClientRect();
    if (rect) setHoveredCardRect(rect);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setHoveredCardRect(null);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <PageTransition>
      <main className="min-h-screen bg-white relative overflow-hidden">
        {/* Prompt 21: Grain Filter per .copilotrules.md */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.015] mix-blend-overlay z-50">
          <svg width="0" height="0">
            <filter id="grain-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </svg>
          <div
            className="w-full h-full"
            style={{
              filter: 'url(#grain-filter)',
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' /%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed top-0 left-0 right-0 z-40 px-8 py-6 bg-white/90 backdrop-blur-md border-b border-black/5"
        >
          <Link
            href="/"
            className="text-black hover:text-red transition-colors inline-flex items-center gap-2 text-lg"
          >
            <span>←</span> Back to Home
          </Link>
        </motion.header>

        {/* Collection Section */}
        <section ref={containerRef} className="pt-32 pb-20 px-4 md:px-8">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-7xl mx-auto mb-24"
          >
            <h1 className="font-serif text-7xl md:text-9xl font-bold mb-6 text-black text-center leading-tight">
              Our Collection
            </h1>
            <p className="text-xl md:text-2xl text-black/60 text-center max-w-3xl mx-auto leading-relaxed">
              Explore our curated selection of premium fragrances, each bottle a masterpiece of craftsmanship
            </p>
          </motion.div>

          {/* Prompt 21: Asymmetrical Layout - Alternating 40% and 60% widths with vertical offsets */}
          <div className="max-w-7xl mx-auto space-y-16">
            {products.map((product, index) => (
              <Link key={product.id} href={`/product/${product.slug}`}>
                <motion.div
                  ref={(el) => { cardRefs.current[index] = el; }}
                  data-product-card
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                  }}
                  className={`
                    relative overflow-hidden rounded-3xl bg-white border-2 border-black/5 cursor-pointer
                    shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.15)]
                    transition-shadow duration-500
                    ${product.width === 'wide' ? 'w-full md:w-[70%]' : 'w-full md:w-[50%]'}
                    ${index % 2 === 0 ? 'md:ml-0' : 'md:ml-auto'}
                    ${index === 1 ? 'md:-mt-32' : ''}
                    ${index === 3 ? 'md:-mt-28' : ''}
                    min-h-[600px] md:min-h-[750px]
                    group
                  `}
                  style={{
                    willChange: 'transform',
                    transform: 'translateZ(0)',
                  }}
                >
                  {/* Prompt 22: Liquid Splash Effect - Red splash expands behind bottle on hover */}
                  <div className="absolute inset-0 overflow-hidden rounded-3xl">
                    {/* Subtle background gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-black/3 via-transparent to-red/5"
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0.5,
                      }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Liquid splash */}
                    <motion.div
                      className="absolute rounded-full blur-3xl"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{
                        scale: hoveredIndex === index ? 3 : 0,
                        opacity: hoveredIndex === index ? 0.15 : 0,
                      }}
                      transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        background: `radial-gradient(circle, ${product.dominant_note_color}, transparent 70%)`,
                        width: '600px',
                        height: '600px',
                        left: '50%',
                        top: '50%',
                        x: '-50%',
                        y: '-50%',
                        willChange: 'transform, opacity',
                        transform: 'translateZ(0)',
                      }}
                    />
                  </div>

                  {/* Product Content */}
                  <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-between p-10 md:p-16 gap-12">
                    {/* Prompt 22 & 23: Product Image with +5% scale and layoutId for "dive" transition */}
                    <motion.div
                      className="relative w-full md:w-1/2 flex items-center justify-center"
                      animate={{
                        scale: hoveredIndex === index ? 1.05 : 1,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        willChange: 'transform',
                        transform: 'translateZ(0)',
                      }}
                    >
                      <div className="relative w-full h-96 md:h-[500px]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-contain drop-shadow-2xl"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          priority={index < 2}
                          unoptimized
                        />
                      </div>
                    </motion.div>

                    {/* Product Info */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
                      {/* Prompt 24: Product name in Playfair Display (Serif), appears at 50% visible */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <motion.h2
                          data-product-name
                          className="font-serif text-5xl md:text-7xl font-bold text-black leading-tight mb-4"
                          style={{
                            wordBreak: 'keep-all',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {product.name}
                        </motion.h2>
                        
                        {/* Decorative line */}
                        <motion.div
                          className="h-1 bg-red"
                          initial={{ width: 0 }}
                          animate={{ width: hoveredIndex === index ? '100%' : '80px' }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </motion.div>
                      
                      <p className="text-xl md:text-2xl text-black/70 leading-relaxed">
                        {product.description}
                      </p>
                      
                      <div>
                        <p className="text-6xl md:text-7xl font-bold text-red mb-6">
                          {product.price}
                        </p>
                      </div>

                      {/* Scent notes preview - Enhanced visibility */}
                      <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >
                        {['Top Notes', 'Heart Notes', 'Base Notes'].map((note, i) => (
                          <motion.span
                            key={note}
                            className="px-6 py-3 text-base font-semibold border-2 border-black/20 rounded-full 
                                     bg-white shadow-md text-black"
                            whileHover={{ 
                              scale: 1.05, 
                              borderColor: 'rgba(227, 27, 35, 0.5)',
                              boxShadow: '0 4px 12px rgba(227, 27, 35, 0.2)',
                            }}
                            transition={{ delay: i * 0.1 }}
                          >
                            {note}
                          </motion.span>
                        ))}
                      </motion.div>

                      {/* Prompt 25: Magnetic Quick View Button */}
                      <div className="relative h-32 flex items-center">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{
                            opacity: hoveredIndex === index ? 1 : 0,
                            scale: hoveredIndex === index ? 1 : 0.8,
                          }}
                          transition={{ duration: 0.3 }}
                          style={{
                            x: magneticX,
                            y: magneticY,
                          }}
                          className="relative"
                        >
                          <motion.button
                            className="w-28 h-28 rounded-full bg-red text-white font-bold text-sm 
                                     flex items-center justify-center shadow-2xl
                                     border-2 border-white"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                              willChange: 'transform',
                              transform: 'translateZ(0)',
                            }}
                          >
                            Quick<br/>View
                          </motion.button>
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Red Accent Line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-red"
                    initial={{ width: '0%' }}
                    animate={{
                      width: hoveredIndex === index ? '100%' : '0%',
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Red Footer CTA - Enhanced Design */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative py-32 px-4 bg-red overflow-hidden"
        >
          {/* Animated background patterns */}
          <div className="absolute inset-0 opacity-10">
            <motion.div
              className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-black blur-3xl"
              animate={{
                x: [0, -100, 0],
                y: [0, -50, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <div className="relative max-w-6xl mx-auto text-center">
            {/* Decorative top border */}
            <motion.div
              className="w-32 h-1 bg-white mx-auto mb-12"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.h2 
              className="font-serif text-7xl md:text-9xl font-bold mb-8 text-white leading-tight"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Experience Luxury
            </motion.h2>
            
            <motion.p 
              className="text-2xl md:text-3xl mb-16 text-white/95 leading-relaxed max-w-3xl mx-auto"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Each fragrance tells a unique story. Find yours today.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-6 bg-white text-red text-xl font-bold rounded-full 
                         hover:bg-black hover:text-white transition-all duration-300
                         shadow-2xl relative overflow-hidden group"
              >
                <span className="relative z-10">Shop Now</span>
                <motion.div
                  className="absolute inset-0 bg-black"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-6 bg-transparent border-2 border-white text-white text-xl font-bold rounded-full 
                         hover:bg-white hover:text-red transition-all duration-300"
              >
                Explore Collection
              </motion.button>
            </motion.div>

            {/* Decorative bottom section */}
            <motion.div
              className="mt-20 pt-12 border-t border-white/20"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-white/80 text-sm">
                <p>© 2026 Premium Perfumes. Crafted with passion.</p>
                <div className="flex gap-8">
                  <motion.a href="#" className="hover:text-white transition-colors" whileHover={{ y: -2 }}>
                    Privacy Policy
                  </motion.a>
                  <motion.a href="#" className="hover:text-white transition-colors" whileHover={{ y: -2 }}>
                    Terms of Service
                  </motion.a>
                  <motion.a href="#" className="hover:text-white transition-colors" whileHover={{ y: -2 }}>
                    Contact Us
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </PageTransition>
  );
}
