'use client';

import React, { useEffect, useRef, useState } from 'react';

const markets = [
  'Nashville, TN', 'Charlotte, NC', 'Raleigh, NC', 'Atlanta, GA',
  'Richmond, VA', 'Jacksonville, FL', 'Tampa, FL', 'Columbia, SC',
  'Multiple Markets', 'Other / Flexible',
];

export default function BookingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    market: '',
    portfolioSize: '',
    budget: '',
  });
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
    const elements = sectionRef.current?.querySelectorAll('.reveal-up, .reveal-blur-in');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.market) setSubmitted(true);
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: '#141F35' }}
    >
      <div className="absolute inset-0 grid-bg opacity-18 pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(30, 42, 64, 0.4) 0%, transparent 65%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-start">

          {/* LEFT 60% */}
          <div className="lg:col-span-3">
            <div className="reveal-up mb-10">
              <span className="font-mono text-[11px] text-copper/60 uppercase tracking-[0.22em] block mb-4">
                Investment Consultation
              </span>
              <h2 className="font-space font-bold leading-[0.92] tracking-tight text-off-white mb-5" style={{ fontSize: 'clamp(34px, 4.2vw, 60px)' }}>
                Schedule your
                <br />
                <span className="copper-gradient">Investment Review.</span>
              </h2>
              <p className="font-inter text-off-white/45 text-lg leading-relaxed max-w-lg">
                A focused 30-minute session where we review active opportunities in your preferred market, demonstrate our analysis on 3–5 properties in real-time, and determine how Horizon can support your investment objectives.
              </p>
            </div>

            {/* What to expect */}
            <div className="reveal-up flex flex-col gap-4">
              {[
                { time: '0–5 min', title: 'Market landscape', desc: 'Current inventory levels, valuation trends, and transaction timelines specific to your target area.' },
                { time: '5–22 min', title: 'Live opportunity analysis', desc: 'We evaluate 3–4 active properties in real-time — market comparables, renovation scope, acquisition pricing.' },
                { time: '22–30 min', title: 'Strategic alignment', desc: 'Discuss your portfolio goals, capital availability, and timeline. We determine if a partnership with Horizon aligns with your objectives.' },
              ].map((item) => (
                <div key={item.time} className="flex gap-5 items-start">
                  <div className="flex-shrink-0 w-16">
                    <span className="font-mono text-[11px] text-copper/45 uppercase tracking-wider">
                      {item.time}
                    </span>
                  </div>
                  <div>
                    <p className="font-space text-sm font-semibold text-off-white mb-1">
                      {item.title}
                    </p>
                    <p className="font-inter text-sm text-off-white/40 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT 40% — Form */}
          <div className="lg:col-span-2 reveal-blur-in">
            <div
              className="rounded-2xl p-7"
              style={{ background: 'rgba(30, 42, 64, 0.3)', border: '1px solid rgba(200, 121, 65, 0.15)' }}
            >
              {!submitted ? (
                <>
                  <div className="flex items-center gap-2 mb-5">
                    <span className="w-2 h-2 rounded-full bg-copper animate-dot" />
                    <span className="font-mono text-[11px] text-copper/60 uppercase tracking-[0.18em]">
                      Request Your Session
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="form-input w-full px-4 py-3 font-mono text-sm"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="form-input w-full px-4 py-3 font-mono text-sm"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="form-input w-full px-4 py-3 font-mono text-sm"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                        Target Market
                      </label>
                      <select
                        required
                        value={form.market}
                        onChange={(e) => setForm({ ...form, market: e.target.value })}
                        className="form-select form-input w-full px-4 py-3 font-mono text-sm appearance-none"
                      >
                        <option value="">Select a market</option>
                        {markets.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                        Current Portfolio
                      </label>
                      <select
                        value={form.portfolioSize}
                        onChange={(e) => setForm({ ...form, portfolioSize: e.target.value })}
                        className="form-select form-input w-full px-4 py-3 font-mono text-sm appearance-none"
                      >
                        <option value="">Select size</option>
                        <option value="0">0 — Beginning</option>
                        <option value="1-5">1–5 units</option>
                        <option value="6-20">6–20 units</option>
                        <option value="20+">20+ units</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-mono text-[10px] text-off-white/35 uppercase tracking-widest block mb-2">
                        Investment Capacity
                      </label>
                      <select
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="form-select form-input w-full px-4 py-3 font-mono text-sm appearance-none"
                      >
                        <option value="">Select range</option>
                        <option value="under-100k">Under $100K</option>
                        <option value="100-300k">$100K – $300K</option>
                        <option value="300-750k">$300K – $750K</option>
                        <option value="750k-2m">$750K – $2M</option>
                        <option value="2m+">$2M+</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="btn-copper-filled font-space text-sm font-semibold px-6 py-4 tracking-tight flex items-center justify-center gap-2 mt-2"
                    >
                      Schedule Your Review
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>

                    <p className="font-mono text-[10px] text-off-white/20 text-center">
                      30-minute consultation. No commitment required. Confirmation within 2 hours.
                    </p>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-14 gap-5 text-center">
                  <div className="w-14 h-14 rounded-full border border-copper/35 flex items-center justify-center copper-glow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C87941" strokeWidth="1.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-space text-2xl font-bold text-off-white mb-2">
                      Session confirmed.
                    </p>
                    <p className="font-inter text-sm text-off-white/40 leading-relaxed">
                      Confirmation sent to {form.email}.<br />
                      We'll prepare opportunity analysis for {form.market} prior to our meeting.
                    </p>
                  </div>
                  <div className="mt-4 p-4 rounded-xl w-full" style={{ background: 'rgba(200, 121, 65, 0.05)', border: '1px solid rgba(200, 121, 65, 0.12)' }}>
                    <p className="font-mono text-[11px] text-copper/55 uppercase tracking-widest">
                      Preparation suggestions
                    </p>
                    <p className="font-inter text-xs text-off-white/40 mt-2 leading-relaxed">
                      Consider your target areas, available capital, and return expectations. We'll guide you through the rest.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}