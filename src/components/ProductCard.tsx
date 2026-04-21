'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
}

export function ProductCard({ id, name, price, imageUrl }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Link href={`/product/${id}`} className="group block focus:outline-none">
        <div className="relative aspect-[4/5] w-full bg-gray-100 rounded-3xl overflow-hidden mb-5 border border-transparent shadow-sm group-hover:shadow-md transition-all duration-300">
          <img 
            src={imageUrl} 
            alt={name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 ease-out flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white/90 backdrop-blur-sm text-black px-6 py-3 rounded-full font-medium text-sm shadow-xl">
              View Details
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center px-2">
          <h3 className="font-medium text-gray-900 text-center mb-1">{name}</h3>
          <span className="text-gray-500 text-sm tracking-wide">${price}</span>
        </div>
      </Link>
    </motion.div>
  );
}
