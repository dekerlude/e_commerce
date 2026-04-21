import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col mb-4 w-full">
      {label && <label className="mb-2 text-sm font-bold uppercase tracking-wider text-[#171717]">{label}</label>}
      <input
        {...props}
        className={`bg-transparent border-0 border-b-4 border-[#171717] focus:ring-0 focus:border-[#4A00FF] focus:outline-none py-2 px-0 transition-colors text-lg ${className}`}
      />
    </div>
  );
}
