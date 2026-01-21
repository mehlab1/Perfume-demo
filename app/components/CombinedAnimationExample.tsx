'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from '@/app/utils/gsap';
import { fadeInUp, staggerContainer } from '@/app/utils/motion';

/**
 * Example component combining:
 * - Lenis (automatic smooth scroll from layout)
 * - Framer Motion (for declarative animations)
 * - GSAP (for complex timeline animations)
 */
export default function CombinedAnimationExample() {
  const gsapBoxRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<GSAPTimeline | null>(null);

  useEffect(() => {
    if (!gsapBoxRef.current) return;

    // Create a GSAP timeline for complex animations
    timelineRef.current = gsap.timeline({
      scrollTrigger: {
        trigger: gsapBoxRef.current,
        start: 'top 70%',
        end: 'bottom 30%',
        toggleActions: 'play none none reverse',
      },
    });

    timelineRef.current
      .from(gsapBoxRef.current, {
        scale: 0,
        rotation: -180,
        duration: 1,
        ease: 'back.out(1.7)',
      })
      .to(gsapBoxRef.current, {
        backgroundColor: '#ff0000',
        duration: 0.5,
      })
      .to(gsapBoxRef.current, {
        rotation: 360,
        duration: 1,
        ease: 'power2.inOut',
      });

    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  return (
    <div className="min-h-screen py-20 px-4 bg-gradient-to-b from-white to-black">
      <div className="max-w-6xl mx-auto">
        {/* Framer Motion Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="mb-32"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-5xl font-bold text-black mb-12 text-center"
          >
            Framer Motion Section
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                variants={fadeInUp}
                className="p-8 bg-white rounded-lg shadow-xl"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(255, 0, 0, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-red">
                  Card {item}
                </h3>
                <p className="text-black/70">
                  Animated with Framer Motion. Hover for effect!
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* GSAP Section */}
        <section className="mb-32">
          <h2 className="text-5xl font-bold text-white mb-12 text-center">
            GSAP Timeline Section
          </h2>
          <div className="flex justify-center">
            <div
              ref={gsapBoxRef}
              className="w-64 h-64 bg-white rounded-lg shadow-2xl flex items-center justify-center"
            >
              <p className="text-2xl font-bold text-black text-center px-8">
                GSAP Complex Animation
              </p>
            </div>
          </div>
          <p className="text-white/70 text-center mt-8 text-lg">
            Scroll to see the GSAP timeline animation
          </p>
        </section>

        {/* Combined Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-5xl font-bold text-white mb-8"
          >
            Smooth Scroll with Lenis
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-white/80 max-w-2xl mx-auto mb-12"
          >
            The entire page uses Lenis for buttery smooth scrolling.
            Combined with Framer Motion and GSAP for the ultimate
            animation experience!
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex gap-4 justify-center"
          >
            <motion.button
              className="px-8 py-4 bg-red text-white rounded-lg font-bold text-lg"
              whileHover={{ scale: 1.05, backgroundColor: '#dc2626' }}
              whileTap={{ scale: 0.95 }}
            >
              Framer Button
            </motion.button>
            <motion.button
              className="px-8 py-4 bg-white text-black rounded-lg font-bold text-lg"
              whileHover={{ scale: 1.05, backgroundColor: '#f0f0f0' }}
              whileTap={{ scale: 0.95 }}
            >
              Another Button
            </motion.button>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}
