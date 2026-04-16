'use client';

import React, { useEffect, useRef, useState } from 'react';

interface InvestorReturn {
  name: string;
  market: string;
  doors: number;
  irr: string;
  holdPeriod: string;
  coc: string;
  totalEquity: string;
  year: string;
}

const returns: InvestorReturn[] = [
  { name: 'Michael S.', market: 'Nashville, TN', doors: 5, irr: '33.4%', holdPeriod: '16 mo', coc: '15.2%', totalEquity: '$198,000', year: '2024–26' },
  { name: 'Sarah & James L.', market: 'Charlotte, NC', doors: 4, irr: '28.7%', holdPeriod: '22 mo', coc: '13.8%', totalEquity: '$124,500', year: '2023–26' },
  { name: 'Thomas B.', market: 'Raleigh, NC', doors: 9, irr: '36.2%', holdPeriod: '14 mo', coc: '17.1%', totalEquity: '$412,000', year: '2025–26' },
  { name: 'Rebecca K.', market: 'Atlanta, GA', doors: 3, irr: '24.5%', holdPeriod: '28 mo', coc: '11.9%', totalEquity: '$156,000', year: '2023–26' },
  { name: 'Daniel & Michelle P.', market: 'Richmond, VA', doors: 7, irr: '30.8%', holdPeriod: '19 mo', coc: '14.5%', totalEquity: '$298,000', year: '2024–26' },
  { name: 'Christopher H.', market: 'Jacksonville, FL', doors: 2, irr: '21.3%', holdPeriod: '32 mo', coc: '12.1%', totalEquity: '$78,400', year: '2023–26' },
];

export default function ReturnsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [dealTapeEmail, setDealTapeEmail] = useState('');
  const [dealTapePhone, setDealTapePhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal-up, .reveal-blur-in, .stagger-children');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDealTape = (e: React.FormEvent) => {
    e.preventDefault();
    if (dealTapeEmail) setSubmitted(true);
  };

  return (
    <section
      id="returns"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: '#0F1E36' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div
        className="absolute top-0 right-0 w-[450px] h-[450px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(200, 121, 65, 0.04) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="reveal-up mb-14">
          <span className="font-mono text-[11px] text-copper/60 uppercase tracking-[0.22em] block mb-4">
            Documented Investment Outcomes
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-space font-bold leading-[0.92] tracking-tight text-off-white" style={{ fontSize: 'clamp(34px, 4.2vw, 60px)' }}>
              Partners with
              <br />
              <span className="copper-gradient">proven results.</span>
            </h2>
            <p className="font-inter text-off-white/40 text-sm max-w-xs leading-relaxed">
              Authentic partnerships with real investors across our target markets. Historical performance shown for transparency. Past results do not guarantee future returns.
            </p>
          </div>
        </div>

        {/* Returns table */}
        <div className="reveal-blur-in mb-16">
          {/* Table header */}
          <div className="grid grid-cols-6 gap-4 pb-3 border-b border-off-white/[0.06] mb-1">
            {['Partner', 'Market', 'Units', 'IRR', 'Annual Yield', 'Value Created'].map((h) => (
              <span key={h} className="font-mono text-[10px] text-off-white/25 uppercase tracking-widest">
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          {returns.map((r, i) => (
            <div
              key={i}
              className="return-row grid grid-cols-6 gap-4 py-4 px-2 -mx-2 rounded-lg cursor-default"
            >
              <div className="flex flex-col">
                <span className="font-space text-sm font-semibold text-off-white">
                  {r.name}
                </span>
                <span className="font-mono text-[10px] text-off-white/25">
                  {r.year}
                </span>
              </div>
              <span className="font-mono text-sm text-off-white/55 self-center">
                {r.market}
              </span>
              <span className="font-mono text-sm text-off-white/55 self-center">
                {r.doors}
              </span>
              <span className="font-mono text-sm font-semibold text-copper self-center copper-text-glow">
                {r.irr}
              </span>
              <span className="font-mono text-sm text-off-white/65 self-center">
                {r.coc}
              </span>
              <span className="font-mono text-sm font-semibold text-off-white self-center">
                {r.totalEquity}
              </span>
            </div>
          ))}
        </div>

        {/* Deal Tape gate */}
        <div id="deal-tape" className="reveal-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center p-7 lg:p-10 rounded-2xl" style={{ background: 'rgba(10, 22, 40, 0.6)', border: '1px solid rgba(200, 121, 65, 0.15)' }}>
            <div>
              <span className="font-mono text-[11px] text-copper/60 uppercase tracking-[0.22em] block mb-3">
                Opportunity Pipeline · April 2026
              </span>
              <h3 className="font-space text-3xl font-bold text-off-white mb-4 leading-tight">
                Preview available
                <br />
                opportunities today.
              </h3>
              <p className="font-inter text-off-white/45 text-sm leading-relaxed mb-5">
                Access our current inventory — 19 pre-market residential properties with complete analysis including market valuation, renovation assessment, projected returns, and investment thresholds. Updated bi-weekly.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  '19 pre-market residential properties',
                  'Comprehensive valuation + scope assessment',
                  'Projected annual yield calculations',
                  'Coverage: Nashville, Charlotte, Raleigh, Atlanta',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-copper flex-shrink-0" />
                    <span className="font-inter text-sm text-off-white/55">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {!submitted ? (
                <form onSubmit={handleDealTape} className="flex flex-col gap-4">
                  <div>
                    <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={dealTapeEmail}
                      onChange={(e) => setDealTapeEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="form-input w-full px-4 py-3 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={dealTapePhone}
                      onChange={(e) => setDealTapePhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="form-input w-full px-4 py-3 font-mono text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-copper-filled font-space text-sm font-semibold px-6 py-3.5 tracking-tight flex items-center justify-center gap-2 mt-2"
                  >
                    Access Opportunity List
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                  </button>
                  <p className="font-mono text-[10px] text-off-white/20 text-center">
                    No solicitation. Pipeline delivered immediately. Unsubscribe at any time.
                  </p>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div className="w-12 h-12 rounded-full border border-copper/35 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C87941" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <p className="font-space text-lg font-semibold text-off-white">
                    Pipeline delivered.
                  </p>
                  <p className="font-mono text-xs text-off-white/35 text-center">
                    Check your email. If not received within 2 minutes, please check your spam folder.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}