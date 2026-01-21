'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Pre-generate random splash positions
const splashPositions = Array.from({ length: 5 }, () => ({
  x: (Math.random() - 0.5) * 200,
  y: (Math.random() - 0.5) * 200,
}));

interface MobileBottomBarProps {
  price: string;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
}

export default function MobileBottomBar({ price, onAddToCart, onBuyNow }: MobileBottomBarProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);
    onAddToCart?.();
    
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    }, 1200);
  };

  const handleBuyNow = () => {
    onBuyNow?.();
  };

  return (
    <>
      {/* Mobile Only: Sticky Bottom Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black border-t-2 border-red"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        <div className="px-4 pt-4 pb-2">
          {/* Price Display */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/70 text-sm">Total Price</span>
            <span className="text-red text-2xl font-bold">{price}</span>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              data-ripple
              className="flex-1 relative overflow-hidden bg-white/10 hover:bg-white/20 text-white py-4 rounded-lg font-semibold transition-colors disabled:opacity-70"
            >
              <motion.span
                animate={{
                  scale: isAdding ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.6 }}
              >
                {isAdding ? 'Adding...' : 'Add to Cart'}
              </motion.span>
            </button>

            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              data-ripple
              className="flex-1 relative overflow-hidden bg-red hover:bg-red/90 text-white py-4 rounded-lg font-semibold transition-colors"
            >
              Buy Now
            </button>
          </div>

          {/* Safe Area Indicator (invisible but ensures spacing) */}
          <div className="h-2" />
        </div>
      </motion.div>

      {/* Red Splash Animation - Full Screen */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            className="fixed inset-0 z-[60] pointer-events-none flex items-center justify-center"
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

            {/* Central expanding splash */}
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

            {/* Flying Bottle Animation */}
            <motion.div
              className="absolute z-50"
              style={{ fontSize: '8rem' }}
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

            {/* Large Shopping Cart */}
            <motion.div
              className="relative flex items-center justify-center z-50"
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
                style={{ fontSize: '12rem' }}
                animate={{
                  rotate: [0, -8, 8, -5, 5, 0],
                }}
                transition={{
                  delay: 1.0,
                  duration: 0.5,
                  ease: 'easeInOut',
                }}
              >
                🛒
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] bg-black text-white px-8 py-4 rounded-full shadow-2xl border-2 border-red"
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <span className="font-semibold">Added to Cart!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
