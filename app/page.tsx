'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Stats from '@/components/Stats';
import FeaturedProducts from '@/components/FeaturedProducts';
import EditorialBanner from '@/components/EditorialBanner';
import ProductPreviewStrip from '@/components/ProductPreviewStrip';
import TestimonialWall from '@/components/TestimonialWall';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

// Dynamically import Three.js scene to avoid SSR issues
const VoidScene = dynamic(() => import('@/components/VoidScene'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black" />,
});

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      {/* Preloader */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* WebGL Background */}
      <VoidScene />

      {/* Main content */}
      <main className="relative z-[1]">
        <Header />
        <Hero />
        <Marquee />
        <Stats />
        <FeaturedProducts />
        <EditorialBanner />
        <ProductPreviewStrip />
        <TestimonialWall />
        <Newsletter />
        <Footer />
      </main>
    </>
  );
}
