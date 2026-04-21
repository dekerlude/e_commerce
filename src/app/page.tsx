import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/Button";
import { Hero3D } from "@/components/Hero3D";
import { getTopSellers } from "@/lib/actions";
import { Suspense } from "react";
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        <Hero3D />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center pointer-events-none mt-20">
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-medium tracking-tighter text-gray-900 mb-6 drop-shadow-sm select-none">
            Terracotta
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide mb-10 text-gray-600 select-none max-w-md">
            A modern approach to curated essentials, designed for a fluid lifestyle.
          </p>
          <div className="pointer-events-auto">
            <Link href="/category/all">
              <Button className="w-auto px-12 py-4 rounded-full text-lg shadow-xl shadow-[#D94826]/20">
                Explore Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Sellers Section */}
      <section className="container mx-auto px-4 py-32 max-w-7xl relative z-10 bg-[#fafafa]">
        <div className="flex flex-col items-center justify-center mb-20 text-center">
          <span className="text-sm font-medium tracking-widest text-[#D94826] uppercase mb-4">Curated Selection</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900">Most Desired</h2>
        </div>
        
        <Suspense fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {[1,2,3,4].map(i => <div key={i} className="aspect-[4/5] bg-gray-200/50 rounded-3xl animate-pulse"></div>)}
          </div>
        }>
          <TopSellersGrid />
        </Suspense>
      </section>
    </main>
  );
}

async function TopSellersGrid() {
  const topSellers = await getTopSellers();
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
      {topSellers.map((product) => (
        <ProductCard 
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          imageUrl={product.imageUrl || ""}
        />
      ))}
      {topSellers.length === 0 && (
         <div className="col-span-full py-12 text-center text-lg text-gray-400">
           No selection available.
         </div>
      )}
    </div>
  );
}
