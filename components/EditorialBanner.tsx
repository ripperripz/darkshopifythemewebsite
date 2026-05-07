'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const bigNumberRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Big background number parallax
      gsap.to(bigNumberRef.current, {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Heading reveal
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 80, skewY: 3 },
        {
          opacity: 1, y: 0, skewY: 0,
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
        }
      );

      // Text content
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 85%', once: true },
        }
      );

      // Decorative line
      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: lineRef.current, start: 'top 85%', once: true },
        }
      );

      // Visual element
      gsap.fromTo(visualRef.current,
        { opacity: 0, scale: 0.85, rotate: -8 },
        {
          opacity: 1, scale: 1, rotate: 0,
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: { trigger: visualRef.current, start: 'top 80%', once: true },
        }
      );

      // Visual parallax
      gsap.to(visualRef.current, {
        y: -60,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black py-32 md:py-48 overflow-hidden relative border-y border-white/5">
      {/* Large background number */}
      <div
        ref={bigNumberRef}
        className="absolute top-1/2 left-8 md:left-16 -translate-y-1/2 text-[200px] md:text-[400px] font-[900] leading-none select-none pointer-events-none text-white/[0.015] tracking-[-0.05em]"
      >
        01
      </div>

      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
        {/* Left: Content */}
        <div className="lg:w-[55%]">
          <span className="text-[#c8ff00] text-[10px] font-bold tracking-[0.5em] uppercase mb-8 block">
            ◆ Absolute Depth
          </span>

          <h2
            ref={headingRef}
            className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-[900] leading-[0.9] mb-10 tracking-[-0.04em] opacity-0"
          >
            Pigment so dense,<br />one coat is enough.
          </h2>

          {/* Decorative line */}
          <div ref={lineRef} className="w-16 h-[1px] bg-white/20 mb-10 origin-left" style={{ transform: 'scaleX(0)' }} />

          <div ref={textRef} className="flex flex-col md:flex-row gap-10 items-start opacity-0">
            <p className="text-white/40 text-[14px] leading-[2] max-w-[420px] font-medium">
              Our proprietary carbon suspension technology manages light absorption at 99.8%.
              Designed for masters where precision is paramount. Zero compromise on coverage,
              consistency, or archival longevity.
            </p>
            <div className="md:pt-1 shrink-0">
              <button className="btn-ghost-white h-14 px-8">
                <span className="flex items-center gap-3">
                  The Science
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-3 mt-12">
            {['Lightfast', 'Archival', 'Non-Toxic', 'Vegan'].map((tag) => (
              <span key={tag} className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/25 border border-white/8 px-4 py-2">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Visual */}
        <div className="lg:w-[45%]">
          <div
            ref={visualRef}
            className="w-full aspect-[3/4] bg-white/[0.02] flex items-center justify-center relative group border border-white/5 opacity-0"
          >
            {/* Animated border frame */}
            <div className="absolute inset-4 border border-white/5 group-hover:inset-8 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" />

            {/* Corner accents */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#c8ff00]/30" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#c8ff00]/30" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#c8ff00]/30" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#c8ff00]/30" />

            {/* Product visual */}
            <svg viewBox="0 0 200 300" className="w-[55%] h-auto relative z-10">
              <defs>
                <linearGradient id="tubeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="white" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path d="M40 0 L160 0 L175 300 L25 300 Z" fill="url(#tubeGrad)" stroke="white" strokeOpacity="0.06" strokeWidth="1" />
              <rect x="60" y="30" width="80" height="180" fill="white" fillOpacity="0.06" />
              <text x="100" y="100" textAnchor="middle" fill="white" fillOpacity="0.3" fontSize="14" fontWeight="900" letterSpacing="0.15em">VOID</text>
              <text x="100" y="120" textAnchor="middle" fill="white" fillOpacity="0.15" fontSize="6" letterSpacing="0.3em">THE DARKEST BLACK</text>
              <line x1="65" y1="140" x2="135" y2="140" stroke="white" strokeOpacity="0.08" strokeWidth="0.5" />
              <text x="100" y="160" textAnchor="middle" fill="white" fillOpacity="0.1" fontSize="5" letterSpacing="0.2em">500ML / MATTE</text>
            </svg>

            {/* Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(200,255,0,0.03)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          </div>
        </div>
      </div>
    </section>
  );
}
