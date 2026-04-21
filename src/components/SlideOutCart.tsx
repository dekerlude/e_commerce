'use client';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { Button } from './Button';
import Link from 'next/link';

export function SlideOutCart() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity } = useCartStore();

  const total = items.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[80]"
          />
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white/90 backdrop-blur-2xl z-[90] shadow-2xl flex flex-col border-l border-white/40"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900">Your Cart</h2>
              <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
                  <ShoppingCart size={48} strokeWidth={1} className="opacity-20" />
                  <p className="font-medium tracking-wide">Your cart is empty.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 bg-gray-100 rounded-2xl overflow-hidden shrink-0 border border-transparent group-hover:border-gray-200 transition-all">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-medium text-gray-900 line-clamp-1">{item.name}</h4>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mt-1">{item.color} | {item.size}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1 border border-gray-200 shadow-sm">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-[#D94826] transition-colors"><Minus size={14} /></button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-[#D94826] transition-colors"><Plus size={14} /></button>
                        </div>
                        <p className="font-mono font-medium">${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 self-start p-2 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white/50 border-t border-gray-100">
                <div className="flex justify-between mb-6 items-end">
                  <span className="font-medium text-gray-500 tracking-wide text-sm uppercase">Subtotal</span>
                  <span className="font-bold text-2xl">${total.toFixed(2)}</span>
                </div>
                <Link href="/checkout" onClick={toggleCart}>
                  <Button>Secure Checkout</Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
