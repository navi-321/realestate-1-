import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-off-white/[0.05] bg-ocean-surface py-14 pb-28">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Logo + copyright */}
        <div className="flex items-center gap-8">
          <AppLogo text="Horizon" size={26} iconName="HomeIcon" className="text-copper" />
          <span className="font-mono text-xs text-off-white/25 tracking-wide">
            © 2026 Horizon Property Group LLC
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8">
          {['Privacy Policy', 'Terms of Service', 'Disclosures', 'Markets']?.map((link) => (
            <a
              key={link}
              href="#"
              className="font-inter text-sm font-medium text-off-white/35 hover:text-off-white transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Social */}
        <div className="flex items-center gap-4">
          {['LinkedIn', 'X']?.map((s) => (
            <a
              key={s}
              href="#"
              className="font-mono text-xs text-off-white/25 hover:text-copper transition-colors duration-200 uppercase tracking-widest"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}