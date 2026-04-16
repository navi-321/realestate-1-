'use client';

import React, { useRef, useEffect } from 'react';
import LiveCounters from './LiveCounters';
import DealCards from './DealCards';

export default function HeroSection() {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const hero = document.getElementById('hero-left');
      if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translate3d(0, ${scrolled * 0.1}px, 0)`;
        hero.style.opacity = String(Math.max(0, 1 - scrolled / (window.innerHeight * 0.75)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center noise-overlay overflow-hidden"
      style={{ background: 'linear-gradient(165deg, #0A1628 0%, #0F1E36 45%, #141F35 100%)' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-90 pointer-events-none" />

      {/* Atmospheric glow */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(30, 42, 64, 0.5) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      <div
        className="absolute top-1/4 right-0 w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(200, 121, 65, 0.04) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full pt-28 pb-16 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-center">

          {/* LEFT: 60% */}
          <div id="hero-left" className="lg:col-span-3 flex flex-col">

            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-copper animate-dot" />
              <span className="font-mono text-[11px] text-copper uppercase tracking-[0.22em]">
                Direct Property Sourcing · Since 2020
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-space font-bold leading-[0.92] tracking-tight mb-5" style={{ fontSize: 'clamp(44px, 5.5vw, 80px)' }}>
              <span className="block text-off-white">Investment</span>
              <span className="block text-off-white">opportunities</span>
              <span className="block copper-gradient">delivered.</span>
            </h1>

            <p className="font-inter text-off-white/50 text-lg leading-relaxed max-w-lg mb-7">
              We source residential investment properties directly from motivated sellers, perform comprehensive due diligence within minutes, and facilitate cash transactions — all before properties reach public listing platforms.
            </p>

            {/* Search box */}
            <div className="relative mb-5">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-copper/60">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <input
                ref={searchRef}
                type="text"
                placeholder="Search by location, market, or property type"
                className="search-input w-full pl-11 pr-4 py-4 font-mono text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 btn-copper-filled font-space text-xs font-semibold px-4 py-2.5">
                Find Opportunities
              </button>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-7">
              <button
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-copper font-space text-sm font-semibold px-6 py-3.5 tracking-tight flex items-center gap-2"
              >
                Schedule Your Consultation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <button
                onClick={() => document.getElementById('deal-tape')?.scrollIntoView({ behavior: 'smooth' })}
                className="font-inter text-sm text-off-white/35 hover:text-off-white/65 transition-colors flex items-center gap-2 py-3.5"
              >
                View Current Opportunities
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </button>
            </div>

            {/* Live counters */}
            <div className="pt-5 border-t border-off-white/[0.05]">
              <LiveCounters />
            </div>
          </div>

          {/* RIGHT: 40% */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[10px] text-off-white/25 uppercase tracking-widest">
                Recently Transacted
              </span>
              <span className="font-mono text-[10px] text-copper/50 uppercase tracking-widest">
                April 2026
              </span>
            </div>
            <DealCards />
          </div>

        </div>
      </div>
    </section>
  );
}