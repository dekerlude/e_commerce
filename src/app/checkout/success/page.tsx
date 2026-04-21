'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="glass max-w-lg w-full p-12 rounded-3xl text-center flex flex-col items-center"
    >
      <motion.div
         initial={{ scale: 0 }}
         animate={{ scale: 1 }}
         transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      >
        <CheckCircle2 size={80} className="text-[#4A00FF] mb-6" strokeWidth={1.5} />
      </motion.div>
      
      <h1 className="text-4xl font-medium text-gray-900 mb-4 tracking-tight">Order Confirmed</h1>
      <p className="text-gray-500 mb-8 leading-relaxed">
        Thank you for showcasing this portfolio project.<br/>
        Your simulated transaction has been processed.
      </p>

      {orderId && (
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 w-full mb-10">
          <span className="text-xs uppercase tracking-widest text-[#D94826] font-bold block mb-2">Order Reference Number</span>
          <span className="font-mono text-gray-900 font-medium text-sm break-all">{orderId}</span>
        </div>
      )}

      <div className="flex gap-4 w-full">
        <Link href="/" className="flex-1">
          <Button className="bg-white border text-gray-900 border-gray-200 hover:bg-gray-50 shadow-none from-transparent to-transparent">Shop</Button>
        </Link>
        <Link href="/dashboard" className="flex-1">
           <Button>Dashboard</Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function OrderSuccessPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4">
      <Suspense fallback={
        <div className="glass max-w-lg w-full p-12 rounded-3xl text-center flex flex-col items-center">
          <div className="w-16 h-16 border-2 border-[#4A00FF]/30 border-t-[#4A00FF] rounded-full animate-spin mb-6" />
          <p className="text-gray-400">Loading your confirmation...</p>
        </div>
      }>
        <OrderSuccessContent />
      </Suspense>
    </main>
  );
}
