'use client';

import { useState, useRef, useEffect } from 'react';
import { Minus, Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProductPreviewStrip() {
  const [quantity, setQuantity] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState('Matte');
  const [selectedSize, setSelectedSize] = useState('500ml');
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  const prices: Record<string, number> = { '50ml': 12, '150ml': 22, '500ml': 32, '1L': 55 };
  const currentPrice = prices[selectedSize] || 32;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
        }
      );

      gsap.fromTo(detailsRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 1.2, delay: 0.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#050505] border-y border-white/5">
      <div className="flex flex-col lg:flex-row min-h-[700px]">
        {/* Gallery Column */}
        <div ref={imageRef} className="lg:w-1/2 p-8 md:p-16 lg:p-24 bg-[#080808] border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col opacity-0">
          <div className="flex-1 flex items-center justify-center bg-black p-12 relative group overflow-hidden">
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

            <svg viewBox="0 0 100 160" className="w-[50%] max-w-[200px] h-auto relative z-10 drop-shadow-[0_20px_60px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-1000">
              <defs>
                <linearGradient id="bottleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="white" stopOpacity="0.03" />
                </linearGradient>
              </defs>
              <rect x="18" y="30" width="64" height="115" fill="url(#bottleGrad)" rx="4" stroke="white" strokeOpacity="0.06" />
              <rect x="33" y="6" width="34" height="24" fill="white" fillOpacity="0.06" rx="2" />
              <rect x="24" y="50" width="52" height="70" fill="white" fillOpacity="0.03" />
              <text x="50" y="80" textAnchor="middle" fill="white" fillOpacity="0.2" fontSize="10" fontWeight="900">VOID</text>
              <text x="50" y="95" textAnchor="middle" fill="white" fillOpacity="0.1" fontSize="4" letterSpacing="0.2em">STUDIO BLACK</text>
            </svg>

            {/* Corner details */}
            <div className="absolute top-4 left-4 text-[8px] font-bold tracking-[0.3em] text-white/10 uppercase">Detail View</div>
            <div className="absolute bottom-4 right-4 text-[8px] font-bold tracking-[0.3em] text-white/10 uppercase">01 / 04</div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`flex-1 aspect-square bg-black border transition-all duration-500 cursor-pointer hover:border-white/20 ${
                  i === 1 ? 'border-[#c8ff00]/40' : 'border-white/5'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Details Column */}
        <div ref={detailsRef} className="lg:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center opacity-0">
          <div className="max-w-md">
            {/* Breadcrumb */}
            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/20 mb-6 block">
              Shop / Studio Collection / Matte
            </span>

            <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-[900] tracking-[-0.04em] text-white mb-3 leading-[0.9]">
              MATTE STUDIO<br />BLACK
            </h2>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-[900] text-white">£{currentPrice}.00</span>
              <span className="text-white/20 line-through text-[13px]">£{Math.round(currentPrice * 1.4)}.00</span>
              <span className="bg-[#c8ff00] text-black text-[8px] font-[900] px-3 py-1 uppercase tracking-[0.2em]">
                Best Seller
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-10">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-[#c8ff00]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[10px] text-white/30 font-bold tracking-wider">4.9 (2,847 reviews)</span>
            </div>

            <div className="space-y-10">
              {/* Finish Variants */}
              <div>
                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">
                  Select Finish — <span className="text-white/60">{selectedFinish}</span>
                </label>
                <div className="flex gap-3">
                  {['Matte', 'Gloss', 'Satin'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setSelectedFinish(f)}
                      className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                        f === selectedFinish
                          ? 'border-[#c8ff00] ring-2 ring-offset-2 ring-offset-black ring-[#c8ff00]/30 bg-white/10'
                          : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">
                  Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(prices).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] border transition-all duration-300 ${
                        s === selectedSize
                          ? 'bg-white text-black border-white'
                          : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <div className="inline-flex items-center border border-white/10 h-14">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-14 h-full flex items-center justify-center border-r border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-14 text-center text-[13px] font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-14 h-full flex items-center justify-center border-l border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button className="flex-grow bg-white text-black h-14 text-[11px] font-[900] uppercase tracking-[0.3em] hover:bg-[#c8ff00] transition-colors duration-500 active:scale-[0.98]">
                  ADD TO BAG — £{(currentPrice * quantity).toFixed(2)}
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/5">
              {['Free Shipping', 'Easy Returns', 'Secure Checkout'].map((badge) => (
                <span key={badge} className="text-[8px] font-bold tracking-[0.2em] uppercase text-white/20">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
