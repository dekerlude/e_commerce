'use client';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`relative overflow-hidden w-full bg-gradient-to-tr from-[#D94826] to-[#f55a30] hover:opacity-90 hover:shadow-[0_8px_30px_rgba(217,72,38,0.3)] active:scale-[0.98] text-white font-medium py-4 px-6 rounded-3xl transition-all duration-300 ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
