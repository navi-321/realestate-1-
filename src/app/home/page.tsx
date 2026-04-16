import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeBanner from './components/MarqueeBanner';
import MetricsSection from './components/MetricsSection';
import MethodologySection from './components/MethodologySection';
import ReturnsSection from './components/ReturnsSection';
import BookingSection from './components/BookingSection';
import StickyBar from './components/StickyBar';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-ocean-deep">
      <Header />
      <HeroSection />
      <MarqueeBanner />
      <MetricsSection />
      <MethodologySection />
      <ReturnsSection />
      <BookingSection />
      <Footer />
      <StickyBar />
    </main>
  );
}