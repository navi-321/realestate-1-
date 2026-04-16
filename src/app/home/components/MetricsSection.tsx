'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const metrics = [
{ value: '287', suffix: '', label: 'Properties Secured', sub: 'Since 2020' },
{ value: '$52M', suffix: '', label: 'Total Value Generated', sub: 'Across all regions' },
{ value: '38', suffix: 'd', label: 'Avg Renovation Timeline', sub: 'Planning to completion' },
{ value: '6', suffix: ' Markets', label: 'Primary Coverage', sub: 'Southeast & Mid-Atlantic' }];


export default function MetricsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-blur-in, .stagger-children');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: '#0F1E36' }}>
      
      {/* Noise */}
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-center">

          {/* LEFT 60%: Metrics */}
          <div className="lg:col-span-3">
            <div className="reveal-up mb-10">
              <span className="font-mono text-[11px] text-copper/60 uppercase tracking-[0.22em] block mb-4">
                Historical Performance
              </span>
              <h2 className="font-space font-bold leading-[0.92] tracking-tight text-off-white" style={{ fontSize: 'clamp(38px, 4.5vw, 68px)' }}>
                Performance
                <br />
                <span className="copper-gradient">speaks volumes.</span>
              </h2>
            </div>

            {/* Big metrics */}
            <div className="stagger-children grid grid-cols-2 gap-7">
              {metrics?.map((m) =>
              <div key={m?.label} className="flex flex-col gap-2">
                  <div className="flex items-baseline gap-1">
                    <span
                    className="font-space font-bold metric-gradient"
                    style={{ fontSize: 'clamp(34px, 3.8vw, 60px)', lineHeight: 1 }}>
                    
                      {m?.value}
                    </span>
                    {m?.suffix &&
                  <span className="font-space font-semibold text-off-white/30 text-2xl">
                        {m?.suffix}
                      </span>
                  }
                  </div>
                  <span className="font-inter text-sm font-semibold text-off-white/75">
                    {m?.label}
                  </span>
                  <span className="font-mono text-[10px] text-off-white/30 uppercase tracking-widest">
                    {m?.sub}
                  </span>
                </div>
              )}
            </div>

            {/* Case study note */}
            <div className="reveal-up mt-10 p-5 rounded-xl border border-copper/12 bg-ocean-deep/40">
              <div className="flex items-start gap-4">
                <div className="w-1 h-full min-h-[56px] rounded-full bg-copper/35 flex-shrink-0" />
                <div>
                  <p className="font-mono text-[11px] text-copper/60 uppercase tracking-widest mb-2">
                    Featured Transaction · Charlotte, NC
                  </p>
                  <p className="font-inter text-sm text-off-white/65 leading-relaxed">
                    Multi-property portfolio acquired pre-market at 73% of projected value. Combined appreciation: $203,000. Renovation wrapped in 32 days. Currently generating $4,800 monthly net income.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 40%: Property photo */}
          <div className="lg:col-span-2 reveal-blur-in">
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <AppImage
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
                alt="Modern suburban home exterior with manicured landscaping"
                fill
                className="object-cover" />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/85 via-transparent to-transparent" />

              {/* Bottom card */}
              <div className="absolute bottom-0 left-0 right-0 p-5 glass-dark border-t border-copper/15">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest mb-1">
                      2847 Cedar Heights · Nashville
                    </p>
                    <p className="font-space text-lg font-bold text-off-white">
                      $118,500 <span className="text-off-white/30 font-normal text-sm">investment</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest mb-1">
                      Annual Yield
                    </p>
                    <p className="font-mono text-2xl font-semibold text-copper copper-text-glow">
                      15.4%
                    </p>
                  </div>
                </div>
              </div>

              {/* Scan line */}
              <div
                className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-copper/20 to-transparent pointer-events-none animate-scan"
                style={{ top: 0 }} />
              
            </div>
          </div>
        </div>
      </div>
    </section>);

}