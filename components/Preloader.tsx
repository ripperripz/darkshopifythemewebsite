'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.2,
          ease: 'power4.inOut',
          onComplete,
        });
      },
    });

    // Counter animation
    const counterObj = { val: 0 };
    tl.to(counterObj, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => setCounter(Math.round(counterObj.val)),
    }, 0);

    // Line expand
    tl.fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 2.5, ease: 'power2.inOut' },
      0
    );

    // Letters cascade in
    tl.fromTo(lettersRef.current,
      { y: 120, rotateX: -90, opacity: 0 },
      { 
        y: 0, rotateX: 0, opacity: 1,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power4.out',
      },
      0.3
    );

    // Subtitle fade
    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      1.2
    );

    // Pause then exit
    tl.addPause('+=0.5');
    tl.play();

    return () => { tl.kill(); };
  }, [onComplete]);

  const letters = 'VOID'.split('');

  return (
    <div
      ref={containerRef}
      className="preloader"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Counter */}
        <span
          ref={counterRef}
          className="text-white/20 text-[13px] font-bold tracking-[0.5em] uppercase tabular-nums"
        >
          {counter}%
        </span>

        {/* Progress line */}
        <div className="w-[200px] h-[1px] bg-white/10 relative overflow-hidden">
          <div
            ref={lineRef}
            className="absolute inset-0 bg-white origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* VOID text */}
        <div className="overflow-hidden" style={{ perspective: '600px' }}>
          <div className="flex">
            {letters.map((letter, i) => (
              <span
                key={i}
                ref={(el) => { if (el) lettersRef.current[i] = el; }}
                className="text-white text-[clamp(5rem,18vw,14rem)] font-[900] tracking-[-0.06em] leading-none inline-block"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="opacity-0">
          <span className="text-white/30 text-[10px] font-bold tracking-[0.6em] uppercase">
            The Darkest Black
          </span>
        </div>
      </div>
    </div>
  );
}
