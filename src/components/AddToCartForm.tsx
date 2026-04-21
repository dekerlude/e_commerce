'use client';

import { useState } from 'react';
import { SelectorArray, SelectorOption } from './SelectorArray';
import { Button } from './Button';
import { useCartStore } from '@/store/useCartStore';

export function AddToCartForm({
  product,
  sizeOptions,
  colorOptions
}: {
  product: any;
  sizeOptions: SelectorOption[];
  colorOptions: SelectorOption[];
}) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select both a size and a color.");
      return;
    }
    
    addItem({
      id: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
  };

  return (
    <div className="mb-12">
      <SelectorArray options={sizeOptions} title="Select Size" onSelect={setSelectedSize} />
      <div className="h-6"></div>
      <SelectorArray options={colorOptions} title="Select Color" onSelect={setSelectedColor} />

      <div className="mt-12">
        <Button onClick={handleAddToCart} type="button">Add to Cart</Button>
      </div>
    </div>
  );
}
