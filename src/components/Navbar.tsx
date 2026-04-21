'use client';
import Link from 'next/link';
import { ShoppingCart, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';

export function Navbar() {
  const toggleCart = useCartStore((state) => state.toggleCart);
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-full glass"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Terracotta
        </Link>
        
        <nav className="hidden md:flex gap-8">
          <Link href="/category/shirts" className="text-sm font-medium text-gray-600 hover:text-[#4A00FF] transition-colors">Shirts</Link>
          <Link href="/category/pants" className="text-sm font-medium text-gray-600 hover:text-[#4A00FF] transition-colors">Pants</Link>
          <Link href="/category/accessories" className="text-sm font-medium text-gray-600 hover:text-[#4A00FF] transition-colors">Accessories</Link>
        </nav>

        <div className="flex items-center gap-6">
          <button className="text-gray-700 hover:text-[#4A00FF] transition-colors" aria-label="Search">
            <Search size={20} strokeWidth={2} />
          </button>
          <Link href="/api/auth/login" className="text-gray-700 hover:text-[#4A00FF] transition-colors" aria-label="Account">
            <User size={20} strokeWidth={2} />
          </Link>
          <button onClick={toggleCart} className="relative text-gray-700 hover:text-[#4A00FF] transition-colors" aria-label="Cart">
            <ShoppingCart size={20} strokeWidth={2} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#D94826] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-sm">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
