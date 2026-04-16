'use client';

import React, { useEffect, useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Market Valuation',
    subtitle: 'Intelligent pricing in under 2 minutes',
    description: 'Our analytics engine aggregates recent transactions within a targeted radius, filtering for comparable specifications to generate precise market valuations using verified sales data rather than algorithmic estimates.',
    metrics: [
      { label: 'Analysis Radius', value: '0.6 mi' },
      { label: 'Comparables', value: '200+' },
      { label: 'Accuracy Rate', value: '96%' },
    ],
    color: 'from-copper/15 to-transparent',
  },
  {
    number: '02',
    title: 'Renovation Assessment',
    subtitle: 'Detailed scope review in 5 minutes',
    description: 'Property condition analysis leverages our database of 1,900+ completed improvement projects. Structural, mechanical, and aesthetic elements evaluated against preferred vendor pricing for precise cost projections.',
    metrics: [
      { label: 'Assessment Areas', value: '24' },
      { label: 'Project Database', value: '1,900+' },
      { label: 'Cost Variance', value: '±5%' },
    ],
    color: 'from-slate-warm/50 to-transparent',
  },
  {
    number: '03',
    title: 'Investment Proposal',
    subtitle: 'Complete offer package in 12 minutes',
    description: 'Projected market value minus improvement investment minus transaction expenses yields optimal acquisition price. We present this to motivated sellers. You receive opportunities at 70–78% of full market potential.',
    metrics: [
      { label: 'Typical Margin', value: '26.8%' },
      { label: 'Success Rate', value: '28%' },
      { label: 'Processing Time', value: '12 min' },
    ],
    color: 'from-copper/12 to-transparent',
  },
];

export default function MethodologySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .stagger-children');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="methodology"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: '#141F35' }}
    >
      <div className="absolute inset-0 grid-bg opacity-18 pointer-events-none" />
      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(200, 121, 65, 0.05) 0%, transparent 70%)',
          filter: 'blur(35px)',
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="reveal-up mb-16 max-w-2xl">
          <span className="font-mono text-[11px] text-copper/60 uppercase tracking-[0.22em] block mb-4">
            Our Acquisition Framework
          </span>
          <h2 className="font-space font-bold leading-[0.92] tracking-tight text-off-white" style={{ fontSize: 'clamp(34px, 4.2vw, 60px)' }}>
            Three phases.
            <br />
            <span className="copper-gradient">Twelve minutes.</span>
            <br />
            Your opportunity.
          </h2>
        </div>

        {/* SVG Beam connector */}
        <div className="relative hidden lg:block mb-8">
          <svg
            className="w-full"
            viewBox="0 0 1200 60"
            fill="none"
            preserveAspectRatio="none"
            style={{ height: '40px' }}
          >
            <defs>
              <linearGradient id="beam-copper" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C87941" stopOpacity="0" />
                <stop offset="50%" stopColor="#C87941" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#C87941" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Static line */}
            <line x1="0" y1="30" x2="1200" y2="30" stroke="rgba(200,121,65,0.08)" strokeWidth="1" />
            {/* Animated beam */}
            <line
              x1="0" y1="30" x2="1200" y2="30"
              stroke="url(#beam-copper)"
              strokeWidth="2"
              className="animate-beam"
              style={{ filter: 'drop-shadow(0 0 3px rgba(200,121,65,0.5))' }}
            />
            {/* Step dots */}
            {[200, 600, 1000]?.map((x, i) => (
              <g key={i}>
                <circle cx={x} cy="30" r="5" fill="#141F35" stroke="#C87941" strokeWidth="1.5" />
                <circle cx={x} cy="30" r="2.5" fill="#C87941" />
              </g>
            ))}
          </svg>
        </div>

        {/* Steps grid */}
        <div className="stagger-children grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps?.map((step) => (
            <div key={step?.number} className="step-card rounded-2xl p-6 relative overflow-hidden">
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step?.color} opacity-45 pointer-events-none`} />

              <div className="relative z-10">
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-5xl font-semibold text-off-white/[0.05]">
                    {step?.number}
                  </span>
                  <span className="font-mono text-[10px] text-copper/55 uppercase tracking-widest border border-copper/18 px-2 py-1 rounded">
                    Phase {step?.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-space text-xl font-bold text-off-white mb-1">
                  {step?.title}
                </h3>
                <p className="font-mono text-[11px] text-copper/55 uppercase tracking-widest mb-4">
                  {step?.subtitle}
                </p>
                <p className="font-inter text-sm text-off-white/50 leading-relaxed mb-5">
                  {step?.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-col gap-3 pt-4 border-t border-off-white/[0.05]">
                  {step?.metrics?.map((m) => (
                    <div key={m?.label} className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-off-white/30 uppercase tracking-wider">
                        {m?.label}
                      </span>
                      <span className="font-mono text-sm font-semibold text-copper">
                        {m?.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}