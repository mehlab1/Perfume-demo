'use client';

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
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
  const slug = params?.slug as string;
  const product = productData[slug] || productData['midnight-oud'];

  // Force scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
    // Also reset Lenis scroll position if available
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, [slug]);

  return (
    <PageTransition>
      {/* Mobile: Pull-down indicator - REMOVED for better scrolling */}
      
      <div className="relative min-h-screen">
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
        <AddToCartButton />

        {/* Mobile: Sticky Bottom Bar with Safe Area */}
        <MobileBottomBar
          price={product.price}
          onAddToCart={() => console.log('Added to cart:', product.name)}
          onBuyNow={() => console.log('Buy now:', product.name)}
        />
      </div>
    </PageTransition>
  );
}
