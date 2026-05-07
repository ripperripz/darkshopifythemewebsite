'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  const stats = [
    { value: '12,000', suffix: '+', label: 'Artists Worldwide' },
    { value: '99.8', suffix: '%', label: 'Light Absorption' },
    { value: '50ml', suffix: '—5L', label: 'Available Range' },
    { value: '0.0', suffix: 'kg', label: 'Carbon Footprint' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      statsRef.current.forEach((el, i) => {
        if (!el) return;

        gsap.fromTo(el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: i * 0.15,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );

        // Counter animation for numeric values
        const valueEl = el.querySelector('.stat-value');
        if (valueEl) {
          const numStr = stats[i].value.replace(/,/g, '');
          const target = parseFloat(numStr);
          const isDecimal = numStr.includes('.');
          const hasComma = stats[i].value.includes(',');

          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            delay: i * 0.15 + 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
            onUpdate: () => {
              let formatted: string;
              if (isDecimal) {
                formatted = obj.val.toFixed(1);
              } else {
                const rounded = Math.round(obj.val);
                formatted = hasComma
                  ? rounded.toLocaleString()
                  : rounded.toString();
              }
              valueEl.textContent = formatted;
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative bg-black border-y border-white/5">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            ref={(el) => { if (el) statsRef.current[idx] = el; }}
            className={`p-10 md:p-16 flex flex-col items-center justify-center text-center opacity-0 relative ${
              idx < 3 ? 'border-r border-white/5' : ''
            }`}
          >
            {/* Large background number */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] font-[900] text-white/[0.02] leading-none select-none pointer-events-none">
              0{idx + 1}
            </span>

            <div className="relative z-10">
              <div className="flex items-baseline justify-center gap-1 mb-3">
                <span className="stat-value text-[clamp(2rem,4vw,3.5rem)] font-[900] tracking-[-0.04em] text-white">
                  {stat.value.split('.')[0] === '0' ? '0' : '0'}
                </span>
                <span className="text-[clamp(1rem,2vw,1.5rem)] font-[800] tracking-[-0.02em] text-[#c8ff00]">
                  {stat.suffix}
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold block">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
