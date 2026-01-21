'use client';

import PageTransition from './components/PageTransition';
import HeroSection from './components/home/HeroSection';
import ScentNotesReveal from './components/home/ScentNotesReveal';
import FeaturedScentsGrid from './components/home/FeaturedScentsGrid';
import RedAccentCTA from './components/home/RedAccentCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <HeroSection />

        {/* Scent Notes Reveal */}
        <ScentNotesReveal />

        {/* Featured Scents Grid */}
        <FeaturedScentsGrid />

        {/* Red Accent CTA */}
        <RedAccentCTA />

        {/* Footer */}
        <Footer />
      </main>
    </PageTransition>
  );
}

