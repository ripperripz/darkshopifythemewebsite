'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function StyleGuide() {
  const colors = [
    { name: 'Black', hex: '#000000', var: '--c-black' },
    { name: 'Ink', hex: '#111111', var: '--c-ink' },
    { name: 'Ash', hex: '#888888', var: '--c-ash' },
    { name: 'White', hex: '#FFFFFF', var: '--c-white' },
    { name: 'Fog', hex: '#F5F5F5', var: '--c-fog' },
    { name: 'Border', hex: '#E5E5E5', var: '--c-border' },
  ];

  const typography = [
    { label: 'Display Hero', class: 'text-[clamp(3.5rem,8vw,5.5rem)] font-extrabold tracking-tighter' },
    { label: 'Heading 1', class: 'text-5xl font-extrabold tracking-tighter' },
    { label: 'Heading 2', class: 'text-3xl font-extrabold tracking-tighter' },
    { label: 'Body Lead', class: 'text-[14px] leading-relaxed' },
    { label: 'Caption', class: 'text-[11px] uppercase tracking-[0.2em] font-bold' },
    { label: 'Micro', class: 'text-[9px] uppercase tracking-[0.3em] font-bold' },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-[120px] max-w-7xl mx-auto px-12 pb-24">
        <h1 className="text-6xl mb-24">STYLE GUIDE</h1>

        {/* Colors */}
        <section className="mb-24">
          <h2 className="text-[12px] uppercase tracking-[0.3em] font-bold text-brand-ash mb-12 border-b border-brand-border pb-4">01 Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {colors.map((c) => (
              <div key={c.name} className="flex flex-col gap-4">
                <div className="aspect-square border border-brand-border" style={{ backgroundColor: c.hex }} />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest">{c.name}</p>
                  <p className="text-[10px] text-brand-ash uppercase">{c.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="mb-24">
          <h2 className="text-[12px] uppercase tracking-[0.3em] font-bold text-brand-ash mb-12 border-b border-brand-border pb-4">02 Typography</h2>
          <div className="flex flex-col gap-16">
            {typography.map((t) => (
              <div key={t.label} className="border-b border-brand-border pb-8">
                <p className="text-[9px] text-brand-ash mb-4 px-1">{t.label}</p>
                <div className={t.class}>The darkest black is not an color, it is an absence.</div>
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-24">
          <h2 className="text-[12px] uppercase tracking-[0.3em] font-bold text-brand-ash mb-12 border-b border-brand-border pb-4">03 Buttons</h2>
          <div className="flex flex-wrap gap-8 items-center bg-black p-12">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-ghost-white">Ghost White</button>
            <div className="bg-white p-8 flex gap-8">
               <button className="btn-ghost">Ghost Black</button>
            </div>
          </div>
        </section>

        {/* UI Elements */}
        <section>
          <h2 className="text-[12px] uppercase tracking-[0.3em] font-bold text-brand-ash mb-12 border-b border-brand-border pb-4">04 UI Elements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <p className="text-[9px] text-brand-ash mb-4">Quantity Stepper</p>
              <div className="inline-flex items-center border border-brand-border h-12">
                <button className="w-12 h-full flex items-center justify-center border-r hover:bg-brand-fog">-</button>
                <span className="w-12 text-center text-[13px] font-bold">1</span>
                <button className="w-12 h-full flex items-center justify-center border-l hover:bg-brand-fog">+</button>
              </div>
            </div>
            <div>
               <p className="text-[9px] text-brand-ash mb-4">Badge</p>
               <span className="bg-black text-white text-[8px] font-bold tracking-widest px-3 py-1.5 uppercase">Bestseller</span>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
