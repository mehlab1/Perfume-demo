'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, fadeIn } from '@/app/utils/gsap';

export default function GsapExample() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Fade in title
    fadeIn(titleRef.current!, { delay: 0.2 });

    // Animate cards with ScrollTrigger
    cardsRef.current.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'power3.out',
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div ref={containerRef} className="py-20 px-4">
      <h2 ref={titleRef} className="text-4xl font-bold text-center mb-12">
        GSAP ScrollTrigger Example
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            ref={addToRefs}
            className="p-8 bg-white shadow-lg rounded-lg"
          >
            <h3 className="text-2xl font-bold mb-4">Card {item}</h3>
            <p className="text-gray-600">
              This card animates in as you scroll down the page.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
