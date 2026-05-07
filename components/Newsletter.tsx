'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      gsap.fromTo('.success-msg', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
    }
  };

  return (
    <section ref={sectionRef} className="bg-black relative overflow-hidden border-y border-white/5">
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(200,255,0,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 py-24 md:py-40 px-8 text-center">
        <div ref={contentRef} className="max-w-2xl mx-auto opacity-0">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-[#c8ff00]/40 mb-8 block">
            ◆ Newsletter
          </span>

          <h2 className="text-white text-[clamp(2.5rem,6vw,4.5rem)] font-[900] tracking-[-0.04em] leading-[0.9] mb-6">
            Join 12,000<br />Artists.
          </h2>

          <p className="text-white/30 text-[13px] leading-relaxed mb-12 max-w-md mx-auto font-medium">
            New drops, technique guides, and early access to archival batches.
            No spam, ever.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <div className="flex-grow relative">
                <input
                  ref={inputRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/10 px-6 py-5 text-[13px] text-white placeholder:text-white/20 focus:outline-none focus:border-[#c8ff00]/40 transition-colors duration-500 font-medium"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-white text-black px-10 py-5 text-[10px] font-[900] uppercase tracking-[0.3em] whitespace-nowrap hover:bg-[#c8ff00] transition-colors duration-500 active:scale-[0.98]"
              >
                Subscribe →
              </button>
            </form>
          ) : (
            <div className="success-msg opacity-0">
              <div className="inline-flex items-center gap-3 text-[#c8ff00] text-[13px] font-bold tracking-wider">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Welcome to the void. Check your inbox.
              </div>
            </div>
          )}

          <p className="text-white/10 text-[10px] tracking-wider mt-6 font-medium">
            Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
