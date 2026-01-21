'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Overlay() {
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [isMagnetic, setIsMagnetic] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [grainFrequency, setGrainFrequency] = useState(0.9);
  const magneticElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Detect touch device and adjust grain
    const checkDevice = () => {
      const hasTouch = 
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;
      setIsTouchDevice(hasTouch);
      
      // Lower grain frequency on mobile to save GPU/battery
      const isMobile = window.innerWidth < 768;
      setGrainFrequency(isMobile ? 0.5 : 0.9);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useEffect(() => {
    // Don't track mouse on touch devices
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Check for magnetic elements
      const target = e.target as HTMLElement;
      const magneticEl = target.closest('[data-magnetic]') as HTMLElement;
      
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
        const magneticRadius = 80;
        
        if (distance < magneticRadius) {
          setIsMagnetic(true);
          magneticElementRef.current = magneticEl;
          
          // Pull cursor toward center
          const pullStrength = 0.4;
          const pullX = centerX + (e.clientX - centerX) * (1 - pullStrength);
          const pullY = centerY + (e.clientY - centerY) * (1 - pullStrength);
          
          setTargetPosition({ x: pullX, y: pullY });
          return;
        }
      }
      
      setIsMagnetic(false);
      setTargetPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice]);

  return (
    <>
      {/* SVG Grain Filter - Hardware accelerated, pointer-events none */}
      <svg 
        className="fixed inset-0 w-full h-full pointer-events-none z-[9999]" 
        style={{ 
          opacity: 0.05,
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={grainFrequency}
            numOctaves={grainFrequency < 0.7 ? 3 : 4}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feBlend mode="multiply" in="SourceGraphic" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* Red Ring Cursor - Hidden on touch devices */}
      {!isTouchDevice && (
        <>
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
            animate={{
              x: targetPosition.x - 16,
              y: targetPosition.y - 16,
              opacity: isVisible ? 1 : 0,
              scale: isMagnetic ? 1.5 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: isMagnetic ? 300 : 500,
              damping: isMagnetic ? 20 : 28,
              mass: 0.5,
            }}
          >
            <div className="w-8 h-8 rounded-full border-2 border-red" />
          </motion.div>

          {/* Inner Dot */}
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
            animate={{
              x: targetPosition.x - 3,
              y: targetPosition.y - 3,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 1000,
              damping: 35,
              mass: 0.3,
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-red" />
          </motion.div>
        </>
      )}
    </>
  );
}
