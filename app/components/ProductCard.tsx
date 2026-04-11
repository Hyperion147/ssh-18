'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import type { Product } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';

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
        {/* Image Container with Enhanced Shadow */}
        <div className="relative aspect-3/4 w-full overflow-hidden bg-linear-to-br from-neutral-gray/50 to-neutral-gray shadow-sm group-hover:shadow-2xl transition-shadow duration-500">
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
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Gradient Overlay on Hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Premium Badges */}
          <div className="absolute top-5 left-5 flex flex-col gap-2">
            {product.isFeatured && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-full bg-gradient-to-r from-secondary-rose to-secondary-rose/80 backdrop-blur-md px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-lg"
              >
                FEATURED
              </motion.div>
            )}
          </div>

          {/* Stock Badge */}
          <div className="absolute top-5 right-5">
            {product.stock < 5 && product.stock > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-full bg-white border-2 border-accent-gold px-4 py-1.5 text-xs font-bold tracking-wide text-accent-gold shadow-xl backdrop-blur-sm"
              >
                {product.stock} LEFT
              </motion.div>
            )}

            {product.stock === 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-full bg-black/90 backdrop-blur-md px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-xl border border-white/20"
              >
                SOLD OUT
              </motion.div>
            )}
          </div>

          {/* Quick Add Button - Enhanced */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="absolute inset-x-5 bottom-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
                  className="group/btn relative w-full overflow-hidden bg-white py-4 text-sm font-bold tracking-wide text-primary-dark  transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <span className="relative z-10">
                    {product.stock === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
                  </span>
                  {product.stock > 0 && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary-dark/5 to-secondary-rose/5"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Info - Enhanced Typography */}
        <div className="mt-6 space-y-3">
          {/* Product Name */}
          <h3 className="text-base font-semibold text-neutral-dark group-hover:text-primary-dark transition-colors duration-300 line-clamp-2 leading-snug tracking-tight">
            {product.name}
          </h3>

          {/* Rating & Reviews */}
          {product.rating > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 transition-colors ${
                      i < Math.floor(product.rating)
                        ? 'text-accent-gold fill-accent-gold'
                        : 'text-neutral-gray/40 fill-neutral-gray/40'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-neutral-dark/70">
                {product.rating.toFixed(1)}
              </span>
            </div>
          )}
          
          {/* Price - Premium Typography */}
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-primary-dark tracking-tight">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            <span className="text-sm text-neutral-dark/50 font-medium">INR</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
