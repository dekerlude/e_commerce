'use client';
import React, { useState } from 'react';

export interface SelectorOption {
  id: string;
  label: string;
  inStock: boolean;
}

export function SelectorArray({ 
  options, 
  title, 
  onSelect 
}: { 
  options: SelectorOption[], 
  title: string, 
  onSelect: (id: string) => void 
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (opt: SelectorOption) => {
    if (!opt.inStock) return;
    setSelected(opt.id);
    onSelect(opt.id);
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold uppercase tracking-wider mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => handleSelect(opt)}
            disabled={!opt.inStock}
            type="button"
            className={`
              relative min-w-[3rem] px-3 h-12 flex items-center justify-center font-bold text-sm
              transition-colors duration-200
              ${!opt.inStock ? 'opacity-40 cursor-not-allowed border-[#171717]/20' : 'cursor-pointer hover:border-[#4A00FF] hover:text-[#4A00FF]'}
              ${selected === opt.id ? 'border-[3px] border-[#4A00FF] bg-[#F4F4F0]' : 'border border-[#171717] bg-transparent'}
            `}
          >
            {opt.label}
            {!opt.inStock && (
              <div className="absolute w-full h-[1px] bg-red-500 transform rotate-45 pointer-events-none"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
