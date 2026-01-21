'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  const footerLinks = {
    Shop: ['New Arrivals', 'Best Sellers', 'Gift Sets', 'Travel Size'],
    About: ['Our Story', 'Craftsmanship', 'Sustainability', 'Press'],
    Support: ['Contact Us', 'Shipping Info', 'Returns', 'FAQ'],
  };

  return (
    <footer className="bg-black text-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="font-serif text-5xl md:text-7xl font-bold mb-4">
            Join the Experience
          </h2>
          <p className="text-xl text-white/70 mb-8">
            Subscribe for exclusive offers and fragrance insights
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Enter your email"
                className="w-full bg-transparent border-b-2 border-white/30 py-4 px-2 text-lg text-white placeholder-white/50 focus:outline-none transition-all"
                required
              />

              {/* Red Growing Underline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: isFocused ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-red origin-left"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              data-magnetic
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-12 py-4 bg-white text-black font-bold rounded-lg hover:bg-red hover:text-white transition-all duration-300"
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl font-bold mb-4">
              OUD AL<br />SULTAN
            </h3>
            <p className="text-white/70 text-sm">
              Crafting luxury fragrances since 2020
            </p>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-lg mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-white/70 hover:text-red transition-colors text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-white/50 text-sm">
              © 2026 OUD AL SULTAN. All rights reserved.
            </p>

            {/* Social Links with magnetic effect */}
            <div className="flex gap-6">
              {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                <Link
                  key={social}
                  href="#"
                  data-magnetic
                  className="text-white/70 hover:text-red transition-colors text-sm font-medium"
                >
                  {social}
                </Link>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex gap-6">
              {['Privacy', 'Terms'].map((legal) => (
                <Link
                  key={legal}
                  href="#"
                  className="text-white/50 hover:text-white transition-colors text-sm"
                >
                  {legal}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
