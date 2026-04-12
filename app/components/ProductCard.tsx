'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import type { Product } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';
import WishlistButton from './WishlistButton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  // Show second image on hover, or first image if only one exists
  const displayImage = isHovered && product.images.length > 1 
    ? product.images[1] 
    : product.images[0];

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.id}`} className="block">
        {/* Image Container - Boxy Design */}
        <div className="relative aspect-3/4 w-full overflow-hidden bg-neutral-gray/30 border border-neutral-gray/20 group-hover:border-neutral-dark/30 transition-all duration-300">
          {/* Image with Smooth Transition */}
          <AnimatePresence mode="wait">
            <motion.div
              key={displayImage}
              className="relative w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={displayImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw, 33vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Badges - Minimal Boxy Style */}
          <div className="absolute top-3 left-3">
            {product.isFeatured && (
              <div className="flex opacity-0 group-hover:opacity-100 items-center gap-1.5 bg-[#5C2E2E] px-3 py-1.5 shadow-md">
                <svg className="h-3 w-3 fill-[#C9A393]" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
                <span className="text-xs font-bold tracking-widest text-[#F5F1ED]">FEATURED</span>
              </div>
            )}
          </div>

          <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
            {product.stock < 5 && product.stock > 0 && (
              <div className="bg-white border border-neutral-dark px-3 py-1.5 text-xs font-bold tracking-widest text-neutral-dark">
                {product.stock} LEFT
              </div>
            )}

            {product.stock === 0 && (
              <div className="bg-neutral-dark px-3 py-1.5 text-xs font-bold tracking-widest text-white">
                SOLD OUT
              </div>
            )}

            <WishlistButton productId={product.id} />
          </div>

          {/* Quick Add Button - Minimal */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="absolute inset-x-4 bottom-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    addItem({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.images[0] ?? '',
                      category: product.category,
                    });
                  }}
                  disabled={product.stock === 0}
                  className="w-full bg-white border border-primary-dark py-3 text-sm font-bold tracking-widest text-primary-dark hover:bg-primary-dark hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {product.stock === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Info - Minimal Typography */}
        <div className="mt-4 space-y-2">
          <h3 className="text-sm font-semibold text-neutral-dark group-hover:text-primary-dark transition-colors line-clamp-2 tracking-wide uppercase">
            {product.name}
          </h3>

          {product.rating > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.floor(product.rating)
                        ? 'text-neutral-dark fill-neutral-dark'
                        : 'text-neutral-gray/30 fill-neutral-gray/30'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs font-medium text-neutral-dark/60">
                {product.rating.toFixed(1)}
              </span>
            </div>
          )}
          
          <p className="text-lg font-bold text-primary-dark tracking-tight">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
