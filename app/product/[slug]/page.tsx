'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import PageTransition from '@/app/components/PageTransition';
import ProductHero from '@/app/components/product/ProductHero';
import ScrollytellingNotes from '@/app/components/product/ScrollytellingNotes';
import ScentProfile from '@/app/components/product/ScentProfile';
import IngredientsGallery from '@/app/components/product/IngredientsGallery';
import AddToCartButton from '@/app/components/product/AddToCartButton';
import MobileBottomBar from '@/app/components/product/MobileBottomBar';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
}

const productData: Record<string, Product> = {
  'midnight-oud': {
    id: 1,
    name: 'Midnight Oud',
    price: '$185',
    image: '/product-1.png',
    description: 'A deep, mysterious fragrance that captures the essence of Arabian nights',
    topNotes: ['Bergamot', 'Saffron', 'Pink Pepper'],
    heartNotes: ['Oud', 'Rose', 'Jasmine'],
    baseNotes: ['Amber', 'Musk', 'Sandalwood'],
  },
  'rose-noir': {
    id: 2,
    name: 'Rose Noir',
    price: '$165',
    image: '/product-2.png',
    description: 'An elegant blend of dark roses and mysterious spices',
    topNotes: ['Black Currant', 'Citrus', 'Plum'],
    heartNotes: ['Damascus Rose', 'Violet', 'Patchouli'],
    baseNotes: ['Vanilla', 'Cedarwood', 'Amber'],
  },
  'amber-essence': {
    id: 3,
    name: 'Amber Essence',
    price: '$145',
    image: '/product-3.png',
    description: 'Warm, golden amber blended with exotic spices',
    topNotes: ['Orange Blossom', 'Cardamom', 'Cinnamon'],
    heartNotes: ['Amber', 'Tonka Bean', 'Honey'],
    baseNotes: ['Benzoin', 'Labdanum', 'Myrrh'],
  },
  'sultan-reserve': {
    id: 4,
    name: 'Sultan Reserve',
    price: '$225',
    image: '/product-1.png',
    description: 'Our most luxurious blend, reserved for royalty',
    topNotes: ['Saffron', 'Elemi', 'Thyme'],
    heartNotes: ['Agarwood', 'Leather', 'Geranium'],
    baseNotes: ['Patchouli', 'Vetiver', 'Ambergris'],
  },
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const product = productData[slug] || productData['midnight-oud'];

  const [isMobile, setIsMobile] = useState(false);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 150], [1, 0.5]);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Force scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
    // Also reset Lenis scroll position if available
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, [slug]);

  const handleDragEnd = (_event: unknown, info: { offset: { y: number } }) => {
    if (info.offset.y > 150) {
      // Navigate back to home
      router.push('/');
    }
  };

  return (
    <PageTransition>
      {/* Mobile: Pull-down indicator */}
      {isMobile && (
        <motion.div
          className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 z-50 text-red text-sm font-semibold flex items-center gap-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            ↓
          </motion.div>
          Pull down to close
        </motion.div>
      )}

      <motion.div
        className="relative min-h-screen"
        drag={isMobile ? "y" : false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.2, bottom: 0 }}
        onDragEnd={handleDragEnd}
        style={{ y, opacity }}
      >
        {/* Back Button with magnetic effect */}
        <Link href="/" className="fixed top-8 left-8 z-50">
          <motion.button
            data-magnetic
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-6 py-3 bg-black text-white rounded-full hover:bg-red transition-colors"
          >
            ← Back
          </motion.button>
        </Link>

        {/* Product Hero - Sticky Bottle + Parallax Text */}
        <ProductHero product={product} />

        {/* Scrollytelling Notes - White to Black transition */}
        <ScrollytellingNotes
          topNotes={product.topNotes}
          heartNotes={product.heartNotes}
          baseNotes={product.baseNotes}
          productImage={product.image}
          productName={product.name}
        />

        {/* Interactive Scent Profile */}
        <ScentProfile />

        {/* Floating Ingredients Gallery */}
        <IngredientsGallery />

        {/* Add to Cart Button - Desktop: Sticky Bottom Right */}
        <AddToCartButton product={product} />

        {/* Mobile: Sticky Bottom Bar with Safe Area */}
        <MobileBottomBar
          price={product.price}
          onAddToCart={() => console.log('Added to cart:', product.name)}
          onBuyNow={() => console.log('Buy now:', product.name)}
        />
      </motion.div>
    </PageTransition>
  );
}
