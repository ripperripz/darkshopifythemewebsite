'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  const items = [
    "MATTE", "GLOSS", "SATIN", "STUDIO GRADE", "LIGHTFAST", 
    "ARCHIVAL", "99.8% ABSORPTION", "CARBON NEUTRAL", "AWARD WINNING"
  ];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2;

    gsap.to(track, {
      x: -totalWidth,
      duration: 40,
      ease: 'none',
      repeat: -1,
    });
  }, []);

  const content = items.map((item, i) => (
    <span key={i} className="flex items-center gap-8 shrink-0">
      <span className="text-white/60 text-[11px] font-bold tracking-[0.4em] uppercase whitespace-nowrap">
        {item}
      </span>
      <span className="w-1.5 h-1.5 bg-[#c8ff00] rounded-full shrink-0" />
    </span>
  ));

  return (
    <div className="relative bg-black py-5 overflow-hidden border-y border-white/5">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
      
      <div ref={trackRef} className="flex items-center gap-8 will-change-transform">
        {content}
        {content}
        {content}
        {content}
      </div>
    </div>
  );
}
