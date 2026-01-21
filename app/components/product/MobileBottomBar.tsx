'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileBottomBarProps {
  price: string;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
}

export default function MobileBottomBar({ price, onAddToCart, onBuyNow }: MobileBottomBarProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);
    onAddToCart?.();
    
    setTimeout(() => {
      setIsAdding(false);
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
              className="flex-1 relative overflow-hidden bg-white/10 hover:bg-white/20 text-white py-4 rounded-lg font-semibold transition-colors"
            >
              <motion.span
                animate={{
                  scale: isAdding ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.6 }}
              >
                {isAdding ? 'Adding...' : 'Add to Cart'}
              </motion.span>

              {/* Pulse effect on add */}
              <AnimatePresence>
                {isAdding && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={{ scale: 2, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-red rounded-lg"
                  />
                )}
              </AnimatePresence>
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

      {/* Desktop: Keep original AddToCartButton position */}
      {/* The existing AddToCartButton will handle desktop */}
    </>
  );
}
