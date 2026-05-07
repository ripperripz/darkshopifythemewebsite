'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);

  const links = {
    Shop: ['All Products', 'Signature Collection', 'Limited Editions', 'Studio Grade'],
    Support: ['Shipping & Returns', 'FAQ', 'Contact Us', 'Wholesale'],
    Follow: ['Instagram', 'Pinterest', 'YouTube', 'Vimeo'],
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Big VOID text parallax
      gsap.fromTo(bigTextRef.current,
        { y: 100 },
        {
          y: -50,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-black text-white relative overflow-hidden">
      {/* Large VOID background text */}
      <div
        ref={bigTextRef}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[clamp(10rem,30vw,25rem)] font-[900] leading-none text-white/[0.015] tracking-[-0.05em] select-none pointer-events-none whitespace-nowrap"
      >
        VOID
      </div>

      <div className="relative z-10">
        {/* Main footer content */}
        <div className="px-8 md:px-16 lg:px-24 py-20 md:py-28">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-16 md:gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-[28px] font-[900] tracking-[0.2em] uppercase mb-6">VOID</h3>
              <p className="text-[12px] text-white/30 leading-[2] max-w-[280px] font-medium mb-8">
                The world&apos;s deepest acrylic black. Engineered for the absolute extreme.
                Designed for artists who refuse to compromise.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-4">
                {['IG', 'TW', 'YT', 'PI'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-[9px] font-bold tracking-wider text-white/30 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-500"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] mb-8 text-[#c8ff00]/40">
                  {title}
                </h4>
                <ul className="flex flex-col gap-4">
                  {items.map((item) => (
                    <li key={item}>
                      <Link
                        href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-[11px] text-white/30 hover:text-white transition-colors duration-500 uppercase tracking-[0.15em] font-medium inline-block relative group"
                      >
                        {item}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="px-8 md:px-16 lg:px-24 py-8 border-t border-white/5">
          <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap justify-center gap-8 text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold">
              <span>© 2025 VOID STUDIO</span>
              <Link href="/privacy" className="hover:text-white transition-colors duration-300">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors duration-300">Terms</Link>
            </div>
            <span className="text-[9px] text-white/10 tracking-[0.3em] uppercase font-bold">
              Designed for artists who see in the dark.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
