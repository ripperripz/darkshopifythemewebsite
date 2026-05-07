'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  name: string;
  finish: string;
  price: string;
  badge?: string;
  description: string;
}

const products: Product[] = [
  { id: '1', name: 'STUDIO ACRYLIC', finish: 'ULTRA MATTE', price: '£22.00', badge: 'BESTSELLER', description: 'Our most popular matte formula for studio work' },
  { id: '2', name: 'PROFESSIONAL INK', finish: 'SATIN', price: '£28.00', badge: 'NEW', description: 'High-flow ink for precision detail work' },
  { id: '3', name: 'CARBON BLACK', finish: 'GLOSS', price: '£24.00', description: 'Maximum depth glossy finish for installations' },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 100, rotateX: 5 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 1.2,
          delay: index * 0.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Parallax on image area
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: -30,
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    });
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col bg-black border border-white/5 hover:border-white/15 transition-all duration-700 opacity-0"
      style={{ perspective: '1000px' }}
    >
      <Link href={`/product/${product.id}`} className="block overflow-hidden bg-[#080808] aspect-[3/4] relative">
        {/* Animated grid pattern on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        {/* Product SVG with parallax */}
        <div ref={imageRef} className="absolute inset-0 flex items-center justify-center p-16 transition-all duration-1000 ease-out group-hover:scale-110">
          <svg viewBox="0 0 100 160" className="w-[65%] h-auto">
            <defs>
              <linearGradient id={`grad-${product.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="white" stopOpacity="0.15" />
                <stop offset="100%" stopColor="white" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <rect x="22" y="30" width="56" height="110" fill={`url(#grad-${product.id})`} rx="3" />
            <rect x="35" y="8" width="30" height="22" fill="white" fillOpacity="0.08" rx="2" />
            {/* Label area */}
            <rect x="28" y="55" width="44" height="50" fill="white" fillOpacity="0.04" />
            <line x1="32" y1="70" x2="68" y2="70" stroke="white" strokeOpacity="0.08" strokeWidth="0.5" />
            <line x1="32" y1="78" x2="55" y2="78" stroke="white" strokeOpacity="0.05" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,255,0,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {product.badge && (
          <span className="absolute top-5 left-5 bg-[#c8ff00] text-black text-[8px] font-[900] tracking-[0.2em] px-3 py-1.5 uppercase z-10">
            {product.badge}
          </span>
        )}

        {/* Add to bag CTA */}
        <div className="absolute bottom-0 left-0 w-full bg-white text-black py-5 text-[10px] font-[900] tracking-[0.3em] text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] uppercase z-20">
          Add to Bag +
        </div>
      </Link>

      <div className="p-7 flex flex-col gap-5 border-t border-white/5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-[13px] font-[800] tracking-[-0.01em] uppercase mb-1 text-white">{product.name}</h3>
            <p className="text-[9px] text-white/30 uppercase tracking-[0.3em] font-bold">{product.finish}</p>
          </div>
          <span className="text-[14px] font-[900] text-white tracking-tight">{product.price}</span>
        </div>

        <p className="text-[11px] text-white/25 leading-relaxed">{product.description}</p>

        <div className="flex gap-2 mt-1">
          {['#000000', '#0a0a0a', '#151515'].map((color, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-full border-2 cursor-pointer hover:scale-125 transition-transform duration-300 ${
                i === 0 ? 'border-[#c8ff00]' : 'border-white/10'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: subtitleRef.current, start: 'top 85%', once: true },
        }
      );

      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll('.char');
        gsap.fromTo(chars,
          { y: '110%', skewY: 7 },
          {
            y: '0%', skewY: 0, duration: 1.2, stagger: 0.03, ease: 'power4.out',
            scrollTrigger: { trigger: titleRef.current, start: 'top 80%', once: true },
          }
        );
      }

      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', once: true },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const titleText = "Signature Collection";

  return (
    <section className="bg-black overflow-hidden relative">
      {/* Section header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end px-8 md:px-16 lg:px-24 py-24 md:py-32 gap-12 border-b border-white/5">
        <div className="max-w-3xl">
          <span
            ref={subtitleRef}
            className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/30 mb-8 block opacity-0"
          >
            The Archive / 2025
          </span>
          <div ref={titleRef} className="overflow-hidden">
            <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-[900] tracking-[-0.04em] uppercase leading-[0.88] text-white">
              {titleText.split('').map((char, i) => (
                <span key={i} className="char inline-block" style={{ display: char === ' ' ? 'inline' : 'inline-block' }}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h2>
          </div>
        </div>
        <div ref={ctaRef} className="opacity-0">
          <Link href="/collections" className="btn-ghost h-14 px-10 group">
            <span className="flex items-center gap-3">
              VIEW ALL
              <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/5">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
