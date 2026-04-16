'use client';

import React, { useEffect, useState } from 'react';

export default function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.75);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 sticky-bar-enter"
    >
      <div
        className="glass-black border-t border-copper/15 px-6 py-3.5 flex items-center justify-between max-w-full"
        style={{ backdropFilter: 'blur(24px)' }}
      >
        <div className="flex items-center gap-4">
          <span className="w-2 h-2 rounded-full bg-copper animate-dot" />
          <span className="font-mono text-xs text-off-white/45 uppercase tracking-widest hidden md:block">
            8 transactions completed this month · avg 26.8% margin to market
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => document.getElementById('deal-tape')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-inter text-sm text-off-white/40 hover:text-off-white transition-colors px-4 py-2 hidden md:block"
          >
            View Opportunities
          </button>
          <button
            onClick={scrollToBooking}
            className="btn-copper-filled font-space text-sm font-semibold px-5 py-2.5 tracking-tight"
          >
            Schedule Consultation →
          </button>
        </div>
      </div>
    </div>
  );
}