import { getProduct, getProductInventory } from "@/lib/actions";
import { SelectorOption } from "@/components/SelectorArray";
import { AddToCartForm } from "@/components/AddToCartForm";
import { notFound } from "next/navigation";
import Link from 'next/link';

export default async function ProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const product = await getProduct(params.id);
  
  if (!product) {
    notFound();
  }

  const stock = await getProductInventory(product.id);
  
  // Condense unique sizes from inventory
  const sizeOptions: SelectorOption[] = Array.from(new Set(stock.map(s => s.size))).map(size => {
    const isAvailable = stock.some(s => s.size === size && s.stockQuantity > 0);
    return { id: size, label: size, inStock: isAvailable };
  });

  // Condense unique colors from inventory
  const colorOptions: SelectorOption[] = Array.from(new Set(stock.map(s => s.color))).map(color => {
    const isAvailable = stock.some(s => s.color === color && s.stockQuantity > 0);
    return { id: color, label: color, inStock: isAvailable };
  });

  return (
    <main className="container mx-auto px-4 py-12 min-h-screen">
      <Link href="/" className="inline-block mb-8 text-sm font-bold uppercase tracking-wider hover:text-[#4A00FF] transition-colors">
        &larr; Back to shopping
      </Link>
      
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="w-full aspect-[3/4] bg-gray-100 overflow-hidden relative group border border-[#171717]">
            <img 
              src={product.imageUrl || ""} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out origin-center cursor-zoom-in"
            />
          </div>
        </div>
        
        {/* Details & Cart Logic */}
        <div className="w-full md:w-1/2 flex flex-col pt-4">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-[#171717]">{product.name}</h1>
          <p className="text-3xl font-mono font-bold mb-8 text-[#D94826]">${product.price}</p>
          
          <p className="text-lg text-gray-700 mb-12 border-b-2 border-gray-100 pb-8 leading-relaxed">
            {product.description}
          </p>

          <AddToCartForm 
            product={product} 
            sizeOptions={sizeOptions} 
            colorOptions={colorOptions} 
          />

          {/* Product Info Block */}
          <div className="bg-[#171717] text-[#F4F4F0] p-8 border-l-8 border-[#D94826]">
            <h3 className="font-bold uppercase tracking-widest mb-4 border-b border-[#F4F4F0]/30 pb-3">Care Instructions</h3>
            <ul className="list-disc list-inside text-sm space-y-3 opacity-80">
              <li>Machine wash cold with like colors.</li>
              <li>Do not bleach.</li>
              <li>Tumble dry low.</li>
              <li>Iron on low heat if necessary.</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
