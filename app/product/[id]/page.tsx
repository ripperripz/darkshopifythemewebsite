'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Minus, Plus, Shield, RefreshCcw, Leaf } from 'lucide-react';

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('500ml');
  const [selectedFinish, setSelectedFinish] = useState('Matte');

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-[60px] flex flex-col md:flex-row">
        {/* Left: Gallery (55%) */}
        <div className="md:w-[55%] bg-brand-fog p-6 md:p-24 sticky top-[60px] h-fit">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-square bg-white flex items-center justify-center p-12 mb-8 relative overflow-hidden group"
          >
            <svg viewBox="0 0 100 150" className="w-[60%] h-auto drop-shadow-2xl transition-transform duration-700 group-hover:scale-110">
              <rect x="20" y="30" width="60" height="100" fill="black" rx="4" />
              <rect x="35" y="10" width="30" height="20" fill="black" rx="2" />
            </svg>
          </motion.div>
          
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-white border border-brand-border cursor-pointer hover:border-black transition-colors" />
            ))}
          </div>
        </div>

        {/* Right: Details (45%) */}
        <div className="md:w-[45%] p-10 md:p-24 border-l border-brand-border">
          <div className="mb-12">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-ash mb-4 block">VOID Signature Series</span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">STUDIO ACRYLIC</h1>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-bold">£22.00</span>
              <span className="text-brand-ash line-through text-[14px]">£32.00</span>
              <span className="bg-black text-white text-[9px] font-bold px-2 py-1 uppercase tracking-widest">Save 30%</span>
            </div>
            
            <p className="text-[14px] leading-relaxed text-black/70 mb-8">
              Absolute carbon black. No reflection. No compromise. Our Studio Acrylic 
              features high-density pigment loading with archival-grade polymers.
            </p>
          </div>

          {/* Variants */}
          <div className="space-y-10 mb-12">
            {/* Finish */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Finish: {selectedFinish}</label>
              <div className="flex gap-4">
                {['Matte', 'Gloss', 'Satin'].map((f) => (
                  <button 
                    key={f}
                    onClick={() => setSelectedFinish(f)}
                    className={`w-10 h-10 rounded-full border transition-all ${
                      selectedFinish === f ? 'border-black scale-110' : 'border-brand-border'
                    }`}
                    style={{ backgroundColor: f === 'Matte' ? '#000000' : f === 'Gloss' ? '#111111' : '#222222' }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Size Selector</label>
              <div className="flex flex-wrap gap-2">
                {['50ml', '150ml', '500ml', '1L'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-6 py-3 text-[11px] font-bold uppercase tracking-widest border transition-all ${
                      selectedSize === s ? 'bg-black text-white border-black' : 'bg-white text-black border-brand-border hover:border-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Quantity</label>
              <div className="inline-flex items-center border border-brand-border h-12">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-full flex items-center justify-center hover:bg-brand-fog transition-colors border-r"
                >
                  <Minus size={14} />
                </button>
                <span className="w-16 h-full flex items-center justify-center text-[13px] font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-full flex items-center justify-center hover:bg-brand-fog transition-colors border-l"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          <button className="w-full bg-black text-white py-6 text-[13px] font-bold uppercase tracking-[0.3em] mb-8 hover:bg-brand-ink transition-all active:scale-[0.98]">
            Add to Bag — £{(22 * quantity).toFixed(2)}
          </button>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 border-y border-brand-border py-8 mb-12">
            <div className="flex flex-col items-center text-center gap-2">
              <Shield size={18} className="text-brand-ash" />
              <span className="text-[8px] font-bold uppercase tracking-wider">Secure Checkout</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RefreshCcw size={18} className="text-brand-ash" />
              <span className="text-[8px] font-bold uppercase tracking-wider">Free Returns</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Leaf size={18} className="text-brand-ash" />
              <span className="text-[8px] font-bold uppercase tracking-wider">Carbon Neutral</span>
            </div>
          </div>

          {/* Accordions */}
          <div className="space-y-4">
            {['Description', 'Details & Pigment Info', 'Shipping'].map((item) => (
              <div key={item} className="border-b border-brand-border pb-4">
                <button className="w-full flex justify-between items-center text-[11px] font-bold uppercase tracking-[0.2em]">
                  {item}
                  <span>+</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
