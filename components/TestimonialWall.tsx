'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "The depth of color is unlike anything else on the market. It doesn't just look black — it looks like a hole in the canvas.",
    author: "Elena Rossi",
    title: "Contemporary Artist, Milan",
    rating: 5,
  },
  {
    quote: "Absolute consistency from 50ml to 5L. For large scale installations, VOID is the only black we trust. Nothing else comes close.",
    author: "Studio Kanso",
    title: "Interior Design Firm, Tokyo",
    rating: 5,
  },
  {
    quote: "Finally, a matte black that is truly matte. Zero reflection even under studio lighting. This changed my entire practice.",
    author: "Marcus Thorne",
    title: "Conceptual Photographer, NYC",
    rating: 5,
  },
];

export default function TestimonialWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%', once: true },
        }
      );

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 60, rotateY: -5 },
          {
            opacity: 1, y: 0, rotateY: 0,
            duration: 1,
            delay: i * 0.15,
            ease: 'power4.out',
            scrollTrigger: { trigger: card, start: 'top 85%', once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black py-24 md:py-32 px-8 md:px-16 lg:px-24 overflow-hidden">
      {/* Section header */}
      <div className="max-w-[1600px] mx-auto mb-16 md:mb-24">
        <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/20 mb-6 block">
          Testimonials
        </span>
        <h2
          ref={headingRef}
          className="text-[clamp(2rem,5vw,4rem)] font-[900] tracking-[-0.04em] text-white leading-[0.9] opacity-0"
        >
          What Artists Say
        </h2>
      </div>

      {/* Cards grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((t, i) => (
          <div
            key={i}
            ref={(el) => { if (el) cardsRef.current[i] = el; }}
            className="bg-white/[0.02] border border-white/5 p-8 md:p-10 relative group hover:border-white/10 hover:bg-white/[0.04] transition-all duration-700 opacity-0"
            style={{ perspective: '1000px' }}
          >
            {/* Large quote mark */}
            <span className="absolute top-6 left-8 text-[80px] font-serif text-white/[0.04] leading-none pointer-events-none">
              &ldquo;
            </span>

            {/* Number */}
            <span className="text-[9px] font-bold tracking-[0.4em] text-[#c8ff00]/40 uppercase mb-8 block">
              0{i + 1}
            </span>

            <div className="relative z-10 flex flex-col h-full min-h-[280px]">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <svg key={j} className="w-3 h-3 text-[#c8ff00]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-[14px] leading-[1.9] text-white/50 mb-10 flex-grow font-medium italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="pt-6 border-t border-white/5">
                <p className="text-[11px] font-[800] uppercase tracking-[0.15em] text-white mb-1">{t.author}</p>
                <p className="text-[10px] text-white/25 uppercase tracking-[0.2em] font-medium">{t.title}</p>
              </div>
            </div>

            {/* Hover accent line */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c8ff00] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
          </div>
        ))}
      </div>
    </section>
  );
}
