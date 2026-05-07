'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 3.5 });

      // Line reveals
      tl.fromTo(line1Ref.current,
        { y: '110%', skewY: 7 },
        { y: '0%', skewY: 0, duration: 1.4, ease: 'power4.out' },
        0
      );
      tl.fromTo(line2Ref.current,
        { y: '110%', skewY: 7 },
        { y: '0%', skewY: 0, duration: 1.4, ease: 'power4.out' },
        0.15
      );

      // Subtext
      tl.fromTo(subtextRef.current,
        { opacity: 0, y: 40, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' },
        0.6
      );

      // CTA buttons
      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        0.9
      );

      // Badge
      tl.fromTo(badgeRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' },
        1.2
      );

      // Scroll indicator
      tl.fromTo(scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        1.5
      );

      // Parallax on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          if (headingRef.current) {
            gsap.set(headingRef.current, {
              y: progress * 150,
              opacity: 1 - progress * 1.5,
            });
          }
          if (subtextRef.current) {
            gsap.set(subtextRef.current, {
              y: progress * 80,
              opacity: 1 - progress * 2,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[100dvh] min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.7)_70%,rgba(0,0,0,0.95)_100%)] z-[1]" />

      {/* Content */}
      <div className="relative z-[2] text-center px-6 max-w-[1400px] mx-auto w-full">
        {/* Top badge */}
        <div ref={badgeRef} className="mb-12 opacity-0">
          <span className="inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.5em] uppercase text-white/40 border border-white/10 px-6 py-3">
            <span className="w-1.5 h-1.5 bg-[#c8ff00] rounded-full animate-pulse" />
            Engineered for the Extreme
          </span>
        </div>

        {/* Main heading */}
        <div ref={headingRef}>
          <div className="overflow-hidden mb-2">
            <div ref={line1Ref} style={{ transform: 'translateY(110%)' }}>
              <h1 className="text-white text-[clamp(5rem,16vw,15rem)] font-[900] leading-[0.85] tracking-[-0.06em] uppercase">
                VOID
              </h1>
            </div>
          </div>
          <div className="overflow-hidden">
            <div ref={line2Ref} style={{ transform: 'translateY(110%)' }}>
              <p className="text-white/20 text-[clamp(1.2rem,3.5vw,3.2rem)] font-[800] tracking-[-0.03em] leading-tight uppercase">
                The Darkest Black
              </p>
            </div>
          </div>
        </div>

        {/* Subtext */}
        <div ref={subtextRef} className="opacity-0 mt-12 md:mt-16 max-w-[520px] mx-auto">
          <p className="text-white/40 text-[clamp(0.8rem,1.2vw,1rem)] leading-[1.8] font-medium tracking-wide">
            Professional archival acrylic with 99.8% light absorption. Unrivalled depth.
            Designed for artists who operate in the extremes of light and shadow.
          </p>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="opacity-0 mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="btn-ghost-white h-16 min-w-[240px] group">
            <span className="flex items-center gap-3">
              Shop Collection
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
          <button className="btn-ghost-white h-16 min-w-[240px] border-white/5 hover:border-white/20">
            <span>Watch Film</span>
          </button>
        </div>
      </div>

      {/* Bottom info bar */}
      <div className="absolute bottom-0 left-0 w-full z-[2] border-t border-white/5">
        <div className="flex items-center justify-between px-8 md:px-16 py-6">
          <span className="text-white/15 text-[9px] font-bold tracking-[0.4em] uppercase hidden md:block">
            Trusted by 12,000+ Artists
          </span>
          <div ref={scrollIndicatorRef} className="opacity-0 flex flex-col items-center gap-2 absolute left-1/2 -translate-x-1/2 bottom-6">
            <span className="text-white/20 text-[8px] font-bold tracking-[0.5em] uppercase">Scroll</span>
            <div className="w-[1px] h-8 bg-white/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-white/40 animate-[slideDown_2s_ease-in-out_infinite]" />
            </div>
          </div>
          <span className="text-white/15 text-[9px] font-bold tracking-[0.4em] uppercase hidden md:block">
            Carbon Neutral 2025
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(0%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
}
