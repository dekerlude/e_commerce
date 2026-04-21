import React from 'react';

export function AccountHeader({ title }: { title: string }) {
  return (
    <div className="border-l-8 border-[#171717] pl-6 my-12">
      <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#171717]">
        {title}
      </h1>
    </div>
  );
}
