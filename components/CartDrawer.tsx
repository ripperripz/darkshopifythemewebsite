'use client';

import { useCart } from '@/components/providers/cart-context';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Lock } from 'lucide-react';

export default function CartDrawer() {
  const { isOpen, closeCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/70 z-[100] backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-[440px] bg-[#0a0a0a] z-[101] border-l border-white/5 flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-[13px] font-[900] uppercase tracking-[0.3em] text-white">Your Bag (3)</h2>
              <button
                onClick={closeCart}
                className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-white/30 hover:rotate-90 transition-all duration-500 text-white/50 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto px-8 py-10 flex flex-col gap-8 hide-scrollbar">
              {[1, 2].map((i) => (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  key={i}
                  className="flex gap-6 group"
                >
                  <div className="w-24 aspect-[3/4] bg-[#111] flex items-center justify-center relative overflow-hidden border border-white/5">
                    <svg viewBox="0 0 100 150" className="w-12 h-auto">
                      <rect x="25" y="30" width="50" height="100" fill="white" fillOpacity="0.08" rx="2" />
                      <rect x="38" y="10" width="24" height="20" fill="white" fillOpacity="0.05" rx="1" />
                    </svg>
                  </div>
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between mb-1">
                      <h3 className="text-[13px] font-[800] uppercase tracking-tight text-white">Studio Black</h3>
                      <button className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/20 hover:text-red-400 transition-colors">
                        Remove
                      </button>
                    </div>
                    <p className="text-[9px] text-white/25 uppercase tracking-[0.2em] font-medium mb-5">
                      500ml / Ultra-Matte
                    </p>

                    <div className="mt-auto flex justify-between items-center">
                      <div className="inline-flex items-center border border-white/10 h-9">
                        <button className="w-9 h-full flex items-center justify-center hover:bg-white/5 text-white/40 hover:text-white transition-all">
                          <Minus size={11} />
                        </button>
                        <span className="w-9 text-center text-[11px] font-bold text-white">1</span>
                        <button className="w-9 h-full flex items-center justify-center hover:bg-white/5 text-white/40 hover:text-white transition-all">
                          <Plus size={11} />
                        </button>
                      </div>
                      <span className="text-[14px] font-[900] tracking-tight text-white">£32.00</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-8 border-t border-white/5 space-y-6">
              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-[9px] font-bold uppercase tracking-[0.3em] mb-2">
                  <span className="text-white/25">Free Shipping</span>
                  <span className="text-[#c8ff00]/60">£12 away</span>
                </div>
                <div className="h-[2px] bg-white/5 w-full">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '80%' }}
                    transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-[#c8ff00]"
                  />
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] font-bold">
                  <span className="text-white/30">Subtotal</span>
                  <span className="text-white/60">£64.00</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] font-bold">
                  <span className="text-white/30">Shipping</span>
                  <span className="text-white/40 text-[9px]">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-[18px] font-[900] uppercase tracking-tight pt-4 border-t border-white/5 text-white">
                  <span>Total</span>
                  <span>£64.00</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-2">
                <button className="w-full bg-white text-black py-5 text-[11px] font-[900] uppercase tracking-[0.4em] hover:bg-[#c8ff00] transition-colors duration-500 active:scale-[0.98]">
                  Checkout
                </button>
                <button
                  onClick={closeCart}
                  className="w-full text-white/30 py-2 text-[9px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-white/15 text-[8px] uppercase tracking-[0.3em] font-bold pt-2">
                <Lock size={10} />
                <span>256-bit SSL Encrypted</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
