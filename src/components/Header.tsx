'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Gradient blur top */}
      <div className="gradient-blur">
        <div /><div /><div /><div /><div />
      </div>

      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-400 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl px-6 flex items-center justify-between transition-all duration-400 ${
            scrolled
              ? 'glass-black rounded-full shadow-lg mx-4 px-6 py-2.5'
              : ''
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <AppLogo
              text="Horizon"
              size={30}
              iconName="HomeIcon"
              className="text-copper"
            />
            <div className="flex items-center gap-1.5 ml-2">
              <span className="w-1.5 h-1.5 rounded-full bg-copper animate-dot" />
              <span className="font-mono text-[10px] text-copper/70 uppercase tracking-widest">
                Active
              </span>
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Our Process', id: 'methodology' },
              { label: 'Performance', id: 'returns' },
              { label: 'Track Record', id: 'metrics' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="font-inter text-sm text-off-white/55 hover:text-off-white transition-colors duration-200 tracking-tight"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => scrollTo('booking')}
            className="btn-copper font-space text-sm font-semibold px-5 py-2.5 tracking-tight"
          >
            Schedule Consultation
          </button>
        </div>
      </nav>
    </>
  );
}