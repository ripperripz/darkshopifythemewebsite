'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { useCart } from '@/components/providers/cart-context';

export default function Header() {
  const { openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.8 });
    tl.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);

  // Menu animation
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(menuOverlayRef.current, {
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.8,
        ease: 'power4.inOut',
      });
      gsap.fromTo(
        menuItemsRef.current?.children || [],
        { y: 80, opacity: 0, skewY: 5 },
        { y: 0, opacity: 1, skewY: 0, duration: 0.8, stagger: 0.1, ease: 'power4.out', delay: 0.4 }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(menuOverlayRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.6,
        ease: 'power4.inOut',
      });
    }
  }, [menuOpen]);

  // Magnetic effect on buttons
  const handleMagnet = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
  };

  const handleMagnetLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 opacity-0 ${
          isScrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="h-[72px] max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            ref={logoRef}
            href="/"
            className="font-[900] text-[18px] tracking-[0.35em] uppercase text-white hover:text-[#c8ff00] transition-colors duration-500 relative"
          >
            VOID
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c8ff00] transition-all duration-500 group-hover:w-full" />
          </Link>

          {/* Center Nav */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-12">
            {['Shop', 'Collections', 'Science', 'Journal'].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/50 hover:text-white transition-colors duration-500 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center gap-5">
            <button
              onMouseMove={handleMagnet}
              onMouseLeave={handleMagnetLeave}
              className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors duration-300"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              onMouseMove={handleMagnet}
              onMouseLeave={handleMagnetLeave}
              className="w-10 h-10 hidden sm:flex items-center justify-center text-white/50 hover:text-white transition-colors duration-300"
            >
              <Heart size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              onMouseMove={handleMagnet}
              onMouseLeave={handleMagnetLeave}
              className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors duration-300 relative"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#c8ff00] text-black text-[8px] font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              onMouseMove={handleMagnet}
              onMouseLeave={handleMagnetLeave}
              className="w-10 h-10 lg:hidden flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen mobile menu */}
      <div
        ref={menuOverlayRef}
        className="fixed inset-0 z-[99] bg-black flex items-center justify-center"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <div ref={menuItemsRef} className="flex flex-col items-center gap-8">
          {['Shop', 'Collections', 'Science', 'Journal', 'About'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-white text-[clamp(2.5rem,8vw,5rem)] font-[900] tracking-[-0.04em] uppercase hover:text-[#c8ff00] transition-colors duration-300"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
