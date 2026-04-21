'use client';
import { useCartStore } from '@/store/useCartStore';
import { processDemoCheckout } from '@/lib/checkout';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const total = items.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setLoading(true);
    const result = await processDemoCheckout(total);
    
    if (result.success) {
      clearCart();
      router.push(`/checkout/success?orderId=${result.orderId}`);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-4">
         <h1 className="text-3xl font-medium text-gray-900 mb-4">Your Cart is Empty</h1>
         <button onClick={() => router.push('/')} className="text-[#4A00FF] font-medium hover:underline">Return to Shop</button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 mb-12">Secure Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Mock Form */}
          <div className="w-full lg:w-3/5">
            <motion.form 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              onSubmit={handleCheckout} 
              className="glass p-8 md:p-12 rounded-3xl"
            >
              <h2 className="text-2xl font-medium mb-8">Payment Details</h2>
              <div className="space-y-6">
                <Input label="Name on Card" placeholder="John Doe" required disabled={loading} />
                <Input label="Card Number" placeholder="0000 0000 0000 0000" maxLength={19} required disabled={loading} className="font-mono" />
                <div className="flex gap-6">
                  <Input label="Expiry (MM/YY)" placeholder="12/26" maxLength={5} required disabled={loading} />
                  <Input label="CVC" placeholder="***" type="password" maxLength={4} required disabled={loading} />
                </div>
              </div>

              <div className="mt-12">
                <Button type="submit" disabled={loading} className="py-5 text-lg">
                  {loading ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing safely...</span>
                    </div>
                  ) : (
                    `Pay $${total.toFixed(2)}`
                  )}
                </Button>
                <p className="text-xs text-center text-gray-400 mt-4 font-medium tracking-wide">
                  PORTFOLIO DEMO MODE • NO REAL FUNDS PROCESSED
                </p>
              </div>
            </motion.form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-2/5">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
              <h2 className="text-xl font-medium tracking-tight mb-8">Order Summary</h2>
              <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                      <span className="text-gray-400 text-xs mt-0.5">{item.size} • {item.color}</span>
                    </div>
                    <span className="font-mono text-gray-600">${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-6 flex justify-between items-end">
                <span className="text-md font-medium text-gray-600">Total</span>
                <span className="text-3xl font-medium font-mono text-gray-900">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
