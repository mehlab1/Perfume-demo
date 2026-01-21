'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollytellingNotesProps {
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
}

export default function ScrollytellingNotes({
  topNotes,
  heartNotes,
  baseNotes,
}: ScrollytellingNotesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Wait for Lenis to initialize
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Background color transition: white → red → black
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

        // Fade in each section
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
      }, sectionRef);

      return () => ctx.revert();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-32 transition-colors">
      <div className="max-w-5xl mx-auto px-4 space-y-[50vh]">
        {/* Top Notes */}
        <div ref={topRef} className="min-h-screen flex items-center">
          <motion.div className="w-full">
            <h2 className="font-serif text-8xl font-bold text-black mb-12">
              Top Notes
            </h2>
            <p className="text-black/60 text-2xl mb-12 max-w-2xl">
              The first impression — bright, ephemeral, captivating
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {topNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-black pl-6 py-4"
                >
                  <p className="text-3xl font-semibold text-black">{note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Heart Notes */}
        <div ref={heartRef} className="min-h-screen flex items-center">
          <motion.div className="w-full">
            <h2 className="font-serif text-8xl font-bold text-white mb-12">
              Heart Notes
            </h2>
            <p className="text-white/80 text-2xl mb-12 max-w-2xl">
              The soul of the fragrance — warm, enveloping, unforgettable
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {heartNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-white pl-6 py-4"
                >
                  <p className="text-3xl font-semibold text-white">{note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Base Notes */}
        <div ref={baseRef} className="min-h-screen flex items-center">
          <motion.div className="w-full">
            <h2 className="font-serif text-8xl font-bold text-white mb-12">
              Base Notes
            </h2>
            <p className="text-white/70 text-2xl mb-12 max-w-2xl">
              The foundation — deep, lingering, eternal
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {baseNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-red pl-6 py-4"
                >
                  <p className="text-3xl font-semibold text-white">{note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
