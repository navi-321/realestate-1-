'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Counter {
  label: string;
  target: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
}

const counters: Counter[] = [
  { label: 'Properties Evaluated This Month', target: 724, suffix: '', prefix: '' },
  { label: 'Average Margin to Market Value', target: 26.8, suffix: '%', decimals: 1 },
  { label: 'Typical Closing Timeline', target: 13, suffix: ' days' },
];

function useCountUp(target: number, duration: number = 2000, decimals: number = 0) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, target, duration, decimals]);

  return { count, ref };
}

function CounterItem({ counter }: { counter: Counter }) {
  const { count, ref } = useCountUp(counter.target, 2200, counter.decimals ?? 0);

  return (
    <div ref={ref} className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-0.5">
        <span className="font-mono text-3xl md:text-4xl font-semibold copper-gradient">
          {counter.prefix}{counter.decimals ? count.toFixed(counter.decimals) : Math.floor(count)}{counter.suffix}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-copper ml-1 animate-dot self-start mt-2" />
      </div>
      <span className="font-mono text-[11px] text-off-white/35 uppercase tracking-widest">
        {counter.label}
      </span>
    </div>
  );
}

export default function LiveCounters() {
  return (
    <div className="grid grid-cols-3 gap-6 mt-6">
      {counters.map((c) => (
        <CounterItem key={c.label} counter={c} />
      ))}
    </div>
  );
}