'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const rafRef = useRef<number>(0);

  const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

  const animate = useCallback(() => {
    pos.current.x = lerp(pos.current.x, target.current.x, 0.15);
    pos.current.y = lerp(pos.current.y, target.current.y, 0.15);

    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${target.current.x}px, ${target.current.y}px) translate(-50%, -50%)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(${isHovering ? 2.5 : 1})`;
    }
    if (labelRef.current) {
      labelRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, [isHovering]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const interactive = el.closest('a, button, .interactive, [data-cursor]');
      if (interactive) {
        setIsHovering(true);
        const cursorLabel = interactive.getAttribute('data-cursor');
        setLabel(cursorLabel || '');
      } else {
        setIsHovering(false);
        setLabel('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[99999]">
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full mix-blend-difference"
        style={{
          background: '#c8ff00',
          transition: 'width 0.3s, height 0.3s',
          width: isHovering ? '6px' : '8px',
          height: isHovering ? '6px' : '8px',
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-12 h-12 rounded-full border mix-blend-difference"
        style={{
          borderColor: 'rgba(255,255,255,0.3)',
          transition: 'border-color 0.3s',
          ...(isHovering && { borderColor: 'rgba(200,255,0,0.5)' }),
        }}
      />

      {/* Label */}
      {label && (
        <div
          ref={labelRef}
          className="fixed top-0 left-0 flex items-center justify-center pointer-events-none"
        >
          <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-white bg-black/80 px-3 py-1.5 whitespace-nowrap mt-16">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
