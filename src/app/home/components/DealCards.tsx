'use client';

import React, { useState } from 'react';

interface Deal {
  address: string;
  city: string;
  purchasePrice: string;
  cashOnCash: string;
  arv: string;
  status: string;
  beds: number;
  sqft: string;
  closedDate: string;
  highlight?: boolean;
}

const deals: Deal[] = [
  {
    address: '2847 Cedar Heights',
    city: 'Nashville, TN 37211',
    purchasePrice: '$118,500',
    cashOnCash: '15.4%',
    arv: '$172,000',
    status: 'COMPLETED',
    beds: 3,
    sqft: '1,320',
    closedDate: 'Apr 8, 2026',
    highlight: true,
  },
  {
    address: '1563 Magnolia Ave',
    city: 'Charlotte, NC 28205',
    purchasePrice: '$89,000',
    cashOnCash: '17.2%',
    arv: '$128,500',
    status: 'COMPLETED',
    beds: 3,
    sqft: '1,150',
    closedDate: 'Mar 22, 2026',
  },
  {
    address: '4327 Pine Valley Rd',
    city: 'Raleigh, NC 27610',
    purchasePrice: '$135,000',
    cashOnCash: '12.8%',
    arv: '$198,000',
    status: 'COMPLETED',
    beds: 4,
    sqft: '1,680',
    closedDate: 'Mar 14, 2026',
  },
];

export default function DealCards() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3 w-full">
      {deals.map((deal, i) => (
        <div
          key={i}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          className={`card-entrance-${i + 1} card-shine relative rounded-xl p-4 cursor-default transition-all duration-300 ${
            deal.highlight
              ? 'glass-dark border border-copper/25' :'glass-black border border-off-white/[0.05]'
          } ${hovered === i ? 'border-copper/40 shadow-lg' : ''}`}
          style={hovered === i ? { boxShadow: '0 8px 28px rgba(200, 121, 65, 0.1)' } : {}}
        >
          {/* Status badge */}
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] text-copper/60 uppercase tracking-[0.18em]">
              {deal.status}
            </span>
            <span className="font-mono text-[10px] text-off-white/25">
              {deal.closedDate}
            </span>
          </div>

          {/* Address */}
          <div className="mb-3">
            <p className="font-space text-sm font-semibold text-off-white leading-tight">
              {deal.address}
            </p>
            <p className="font-mono text-[11px] text-off-white/35 mt-0.5">
              {deal.city}
            </p>
          </div>

          {/* Metrics row */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <p className="font-mono text-[10px] text-off-white/25 uppercase tracking-wider mb-0.5">
                Acquisition
              </p>
              <p className="font-mono text-sm font-semibold text-off-white">
                {deal.purchasePrice}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-off-white/25 uppercase tracking-wider mb-0.5">
                Yield
              </p>
              <p className="font-mono text-sm font-semibold text-copper copper-text-glow">
                {deal.cashOnCash}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-off-white/25 uppercase tracking-wider mb-0.5">
                Post-Rehab
              </p>
              <p className="font-mono text-sm font-semibold text-off-white/60">
                {deal.arv}
              </p>
            </div>
          </div>

          {/* Sub info */}
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-off-white/[0.04]">
            <span className="font-mono text-[10px] text-off-white/20">
              {deal.beds} BR · {deal.sqft} sqft
            </span>
          </div>

          {/* Scan line on highlight */}
          {deal.highlight && (
            <div
              className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-copper/25 to-transparent pointer-events-none animate-scan"
              style={{ top: 0 }}
            />
          )}
        </div>
      ))}
    </div>
  );
}