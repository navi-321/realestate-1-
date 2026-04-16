'use client';

import React from 'react';

const items = [
  '287 Properties Secured',
  '$52M Total Value Created',
  '26.8% Average Margin to Market',
  '13 Days Typical Closing',
  '6 Primary Markets',
  '28% Transaction Success Rate',
  '1,900+ Renovations Delivered',
  '±5% Renovation Cost Precision',
];

export default function MarqueeBanner() {
  return (
    <div className="py-4 border-y overflow-hidden" style={{ borderColor: 'rgba(200, 121, 65, 0.12)', background: '#0A1628' }}>
      <div className="animate-marquee">
        {[...items, ...items]?.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 mx-6 whitespace-nowrap">
            <span className="font-mono text-sm font-medium text-off-white/55 tracking-wide">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-copper/40 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}