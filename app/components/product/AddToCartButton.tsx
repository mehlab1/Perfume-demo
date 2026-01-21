'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Pre-generate random splash positions
const splashPositions = Array.from({ length: 5 }, () => ({
  x: (Math.random() - 0.5) * 200,
  y: (Math.random() - 0.5) * 200,
}));

export default function AddToCartButton() {
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleAddToCart = () => {
    if (isAdding) return;

    setIsAdding(true);

    // Show success message after splash
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    }, 1200);
  };

  return (
    <>
      {/* Sticky Button - Desktop Only */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="hidden md:block fixed bottom-8 right-8 z-50"
      >
        <button
          ref={buttonRef}
          onClick={handleAddToCart}
          disabled={isAdding}
          data-magnetic
          className="relative group"
        >
          {/* Button Background */}
          <motion.div
            className="relative bg-red text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Hover Ripple */}
            <motion.div
              className="absolute inset-0 bg-white/20 rounded-full"
              initial={{ scale: 0, opacity: 1 }}
              whileHover={{
                scale: 2,
                opacity: 0,
                transition: { duration: 0.6 },
              }}
            />

            <span className="relative z-10">
              {isAdding ? 'Adding...' : 'Add to Cart'}
            </span>
          </motion.div>

          {/* Price Badge */}
          <motion.div
            className="absolute -top-3 -right-3 bg-black text-white px-4 py-2 rounded-full text-sm font-bold"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 500,
              damping: 15,
              delay: 0.7,
            }}
          >
            $320
          </motion.div>
        </button>
      </motion.div>

      {/* Red Splash Animation with Product Flying to Cart */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Multiple expanding circles for organic splash */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-red"
                initial={{
                  scale: 0,
                  x: 0,
                  y: 0,
                  opacity: 0.8,
                }}
                animate={{
                  scale: [0, 3, 4],
                  x: splashPositions[i].x,
                  y: splashPositions[i].y,
                  opacity: [0.8, 0.4, 0],
                }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.05,
                  ease: 'easeOut',
                }}
                style={{
                  width: `${100 + i * 50}px`,
                  height: `${100 + i * 50}px`,
                  transformOrigin: 'center',
                }}
              />
            ))}

            {/* Central expanding splash - Hardware accelerated */}
            <motion.div
              className="absolute inset-0 bg-red"
              initial={{ scale: 0, borderRadius: '50%' }}
              animate={{
                scale: 3,
                borderRadius: '0%',
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              style={{
                willChange: 'transform',
                transform: 'translateZ(0)',
              }}
            />

            {/* Centered Cart Animation - NO TEXT, 1.2x Scale */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-50"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1.2 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                delay: 0.2,
                duration: 0.6,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            >
              {/* Flying Bottle Animation */}
              <motion.div
                className="absolute"
                style={{ fontSize: '10rem' }}
                initial={{ y: 200, x: -200, rotate: -45, opacity: 0 }}
                animate={{
                  y: [200, -50, -100],
                  x: [-200, 0, 20],
                  rotate: [-45, 180, 360],
                  opacity: [0, 1, 1],
                  scale: [1, 1.2, 0.3],
                }}
                transition={{
                  delay: 0.3,
                  duration: 0.8,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              >
                🧴
              </motion.div>

              {/* Large Shopping Cart - Perfectly Centered */}
              <motion.div
                className="relative flex items-center justify-center"
                initial={{ scale: 0.5, rotate: 0 }}
                animate={{
                  scale: [0.5, 1.4, 1.2],
                  rotate: [0, -5, 5, -3, 0],
                }}
                transition={{
                  delay: 0.8,
                  duration: 0.7,
                  ease: 'easeOut',
                }}
                style={{
                  willChange: 'transform',
                  transform: 'translateZ(0)',
                }}
              >
                <motion.div
                  style={{ fontSize: '18rem' }}
                  animate={{
                    rotate: [0, -8, 8, -5, 5, 0],
                  }}
                  transition={{
                    delay: 1.0,
                    duration: 0.6,
                    ease: 'easeInOut',
                  }}
                >
                  🛒
                </motion.div>

                {/* Expanding Ring Effect */}
                <motion.div
                  className="absolute inset-0 border-8 border-white rounded-full"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{
                    scale: [1, 1.8, 2.2],
                    opacity: [0.8, 0.4, 0],
                  }}
                  transition={{
                    delay: 1.1,
                    duration: 0.7,
                    ease: 'easeOut',
                  }}
                />

                {/* Success Checkmark */}
                <motion.div
                  className="absolute -top-16 -right-16 bg-white text-red w-28 h-28 rounded-full flex items-center justify-center font-bold shadow-2xl"
                  style={{ fontSize: '4rem' }}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{
                    scale: [0, 1.3, 1],
                    rotate: [-180, 10, 0],
                  }}
                  transition={{
                    delay: 1.2,
                    duration: 0.5,
                    ease: [0.68, -0.55, 0.265, 1.55],
                  }}
                >
                  ✓
                </motion.div>

                {/* Sparkle Effects */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      fontSize: '4rem',
                      top: '50%',
                      left: '50%',
                    }}
                    initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                    animate={{
                      scale: [0, 1.5, 0],
                      opacity: [1, 1, 0],
                      x: Math.cos((i * Math.PI * 2) / 6) * 180,
                      y: Math.sin((i * Math.PI * 2) / 6) * 180,
                      rotate: [0, 360],
                    }}
                    transition={{
                      delay: 1.1 + i * 0.05,
                      duration: 0.8,
                      ease: 'easeOut',
                    }}
                  >
                    ✨
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-8 py-4 rounded-full shadow-2xl"
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20,
            }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 500 }}
                className="w-6 h-6 rounded-full bg-red flex items-center justify-center"
              >
                <span className="text-white text-sm">✓</span>
              </motion.div>
              <span className="font-bold">Added to cart!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
