import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/providers/cart-context';
import CartDrawer from '@/components/CartDrawer';
import SmoothScrollProvider from '@/components/providers/smooth-scroll';
import CustomCursor from '@/components/CustomCursor';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'VOID — The Darkest Black | Premium Acrylic Paint',
  description: 'The world\'s deepest acrylic black with 99.8% light absorption. Professional archival paint engineered for artists who operate in the extremes of light and shadow.',
  keywords: ['void', 'black paint', 'acrylic', 'artist paint', 'matte black', 'professional paint'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning className="font-sans bg-black text-white">
        <CartProvider>
          <SmoothScrollProvider>
            <CustomCursor />
            {children}
            <CartDrawer />
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
