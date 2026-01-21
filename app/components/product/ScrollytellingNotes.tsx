'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollytellingNotesProps {
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  productImage?: string;
  productName?: string;
}

export default function ScrollytellingNotes({
  topNotes,
  heartNotes,
  baseNotes,
  productImage = '/product-1.png',
  productName = 'Perfume',
}: ScrollytellingNotesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Wait for Lenis to initialize
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Desktop: Background color transition
        // Mobile: Also apply but with sticky bottle
        gsap.to(sectionRef.current, {
          backgroundColor: '#FFFFFF',
          scrollTrigger: {
            trigger: topRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(sectionRef.current, {
          backgroundColor: '#E31B23',
          scrollTrigger: {
            trigger: heartRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(sectionRef.current, {
          backgroundColor: '#000000',
          scrollTrigger: {
            trigger: baseRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // Desktop only: Fade in each section
        if (window.innerWidth >= 768) {
          [topRef, heartRef, baseRef].forEach((ref) => {
            gsap.fromTo(
              ref.current,
              { opacity: 0, y: 100 },
              {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                  trigger: ref.current,
                  start: 'top 80%',
                  end: 'top 30%',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        }

        // Mobile only: Sticky bottle with scale effect
        if (window.innerWidth < 768 && bottleRef.current) {
          gsap.to(bottleRef.current, {
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom bottom',
              pin: bottleRef.current,
              pinSpacing: false,
              invalidateOnRefresh: true,
            },
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [isMobile]);

  return (
    <section ref={sectionRef} className="bg-white transition-colors relative">
      {/* Mobile: Sticky Bottle in Center */}
      {isMobile && (
        <div
          ref={bottleRef}
          className="md:hidden fixed top-[40vh] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-48 h-48 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.7, scale: 0.7 }}
            className="relative w-full h-full"
          >
            <Image
              src={productImage}
              alt={productName}
              fill
              className="object-contain drop-shadow-2xl"
              sizes="192px"
            />
          </motion.div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-32 md:space-y-[50vh]">
        {/* Top Notes */}
        <div ref={topRef} className="min-h-screen flex items-center">
          <motion.div className="w-full bg-white/90 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none rounded-2xl p-6 md:p-0">
            <h2 className="font-serif text-5xl md:text-8xl font-bold text-black mb-8 md:mb-12">
              Top Notes
            </h2>
            <p className="text-black/60 text-lg md:text-2xl mb-8 md:mb-12 max-w-2xl">
              The first impression — bright, ephemeral, captivating
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {topNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-black pl-4 md:pl-6 py-2 md:py-4"
                >
                  <p className="text-xl md:text-3xl font-semibold text-black">{note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Heart Notes */}
        <div ref={heartRef} className="min-h-screen flex items-center">
          <motion.div className="w-full bg-white/90 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none rounded-2xl p-6 md:p-0">
            <h2 className="font-serif text-5xl md:text-8xl font-bold text-white mb-8 md:mb-12">
              Heart Notes
            </h2>
            <p className="text-white/80 text-lg md:text-2xl mb-8 md:mb-12 max-w-2xl">
              The soul of the fragrance — warm, enveloping, unforgettable
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {heartNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-white pl-4 md:pl-6 py-2 md:py-4"
                >
                  <p className="text-xl md:text-3xl font-semibold text-white">{note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Base Notes */}
        <div ref={baseRef} className="min-h-screen flex items-center">
          <motion.div className="w-full bg-black/90 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none rounded-2xl p-6 md:p-0">
            <h2 className="font-serif text-5xl md:text-8xl font-bold text-white mb-8 md:mb-12">
              Base Notes
            </h2>
            <p className="text-white/70 text-lg md:text-2xl mb-8 md:mb-12 max-w-2xl">
              The foundation — deep, lingering, eternal
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {baseNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-red pl-4 md:pl-6 py-2 md:py-4"
                >
                  <p className="text-xl md:text-3xl font-semibold text-white">{note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
