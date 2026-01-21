'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/motion';
import Link from 'next/link';
import PageTransition from '../components/PageTransition';

export default function ProductPage() {
  const products = [
    {
      id: 1,
      name: 'Noir Essence',
      description: 'A bold, mysterious fragrance',
      price: '$120',
    },
    {
      id: 2,
      name: 'Rouge Passion',
      description: 'Intense and captivating',
      price: '$150',
    },
    {
      id: 3,
      name: 'Blanc Purity',
      description: 'Clean and sophisticated',
      price: '$130',
    },
  ];

  return (
    <PageTransition>
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-40 px-8 py-6 bg-black/80 backdrop-blur-sm"
      >
        <Link
          href="/"
          className="text-white hover:text-red transition-colors inline-flex items-center gap-2"
        >
          <span>←</span> Back to Home
        </Link>
      </motion.header>

      {/* Products Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="pt-32 pb-20 px-4"
      >
        <motion.div variants={fadeInUp} className="max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 text-center">
            Our Collection
          </h1>
          <p className="text-xl text-white/70 mb-16 text-center max-w-2xl mx-auto">
            Discover our exclusive range of premium fragrances
          </p>

          {/* Product Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
                className="group relative overflow-hidden rounded-lg bg-white/5 p-8 cursor-pointer"
              >
                {/* Product Image Placeholder */}
                <div className="aspect-square mb-6 bg-white/10 rounded-lg flex items-center justify-center">
                  <span className="text-6xl">🧴</span>
                </div>

                {/* Product Info */}
                <h3 className="text-2xl font-bold mb-2 group-hover:text-red transition-colors">
                  {product.name}
                </h3>
                <p className="text-white/70 mb-4">{product.description}</p>
                <p className="text-3xl font-bold text-red">{product.price}</p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-red/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-20 px-4 bg-red"
      >
        <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            Experience Luxury
          </h2>
          <p className="text-xl mb-12">
            Each fragrance tells a unique story. Find yours today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-white text-red text-lg rounded-lg font-bold hover:bg-black hover:text-white transition-colors"
          >
            Shop Now
          </motion.button>
        </motion.div>
      </motion.section>
    </main>
    </PageTransition>
  );
}
