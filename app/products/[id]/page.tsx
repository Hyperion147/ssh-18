'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useProductStore } from '@/app/store/useProductStore';
import { useCartStore } from '@/app/store/useCartStore';
import WishlistButton from '@/app/components/WishlistButton';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { products, isLoading, fetchProducts } = useProductStore();
  const { addItem, items, updateQuantity } = useCartStore();

  // Fetch products if the store is empty (e.g. hard refresh directly on this URL)
  useEffect(() => {
    if (products.length === 0) fetchProducts();
  }, [products.length, fetchProducts]);

  const product = products.find(p => p.id === params.id);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const cartItem = product ? items.find(i => i.id === product.id) : undefined;
  const isInCart = !!cartItem;
  // quantity is always driven by the cart if item is in cart
  const quantity = cartItem?.quantity ?? 1;

  const setQuantity = (val: number) => {
    if (!product) return;
    if (isInCart) {
      updateQuantity(product.id, val);
    }
  };

  if (isLoading || (!product && products.length === 0)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-cream">
        <div className="w-12 h-12 border-4 border-secondary-rose border-t-primary-maroon rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-dark mb-4">Product not found</h1>
          <button
            onClick={() => router.push('/products')}
            className="text-primary-dark hover:underline"
          >
            Back to products
          </button>
        </div>
      </div>
    );
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleAddToCart = () => {
    if (!product || product.stock === 0) return;

    setIsAdding(true);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: product.category,
      quantity,
    });
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <div className="min-h-screen pt-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Images Grid */}
          <div className="space-y-3">
            {/* Images Grid - 2x2 Layout - Boxy */}
            <div className="grid grid-cols-2 gap-3">
              {product.images.map((image, index) => (
                <motion.div
                  key={index}
                  className="relative aspect-[3/4] overflow-hidden bg-neutral-gray/30 border-2 border-neutral-gray/20"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </motion.div>
              ))}
              
              {/* Fill empty slots if less than 4 images */}
              {product.images.length < 4 && [...Array(4 - product.images.length)].map((_, index) => (
                <div
                  key={`empty-${index}`}
                  className="relative aspect-[3/4] overflow-hidden bg-neutral-gray/10 border border-neutral-gray/20"
                />
              ))}
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-8">
            {/* Product Title & Price */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl lg:text-4xl font-bold text-neutral-dark tracking-tight"
              >
                {product.name}
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-baseline gap-3"
              >
                <p className="text-3xl font-bold text-primary-dark">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
              </motion.div>

              {/* Rating */}
              {product.rating > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`h-5 w-5 ${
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
                </motion.div>
              )}
            </div>


            {/* Quantity Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <label className="text-sm font-semibold text-neutral-dark tracking-wide">
                QUANTITY
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-12 h-12 border-2 border-neutral-gray/30 flex items-center justify-center text-neutral-dark hover:border-neutral-dark/40 transition-colors disabled:opacity-40"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="text-lg font-semibold text-neutral-dark min-w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-12 h-12 border-2 border-neutral-gray/30 flex items-center justify-center text-neutral-dark hover:border-neutral-dark/40 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              {product.stock < 10 && product.stock > 0 && (
                <p className="text-sm text-accent-gold font-medium">
                  Only {product.stock} items left in stock
                </p>
              )}
            </motion.div>

            {/* Add to Cart + Wishlist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-3"
            >
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdding}
                className="flex-1 bg-primary-dark text-white py-5 font-bold text-base tracking-wide hover:bg-primary-dark/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isAdding ? 'ADDING...' : isInCart ? 'UPDATE CART' : product.stock === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
              </button>
              <WishlistButton productId={product.id} variant="pill" />
            </motion.div>

            {/* Expandable Sections */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-4 pt-8 border-t border-neutral-gray/30"
            >
              {/* Description */}
              <div className="border-b border-neutral-gray/30">
                <button
                  onClick={() => toggleSection('description')}
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="text-base font-semibold text-neutral-dark tracking-wide">
                    Description
                  </span>
                  <motion.svg
                    animate={{ rotate: expandedSection === 'description' ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5 text-neutral-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {expandedSection === 'description' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-sm text-neutral-dark/70 leading-relaxed space-y-2">
                        <p>Premium quality {product.category} crafted with attention to detail.</p>
                        <p>Features:</p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                          <li>Slightly oversized fit</li>
                          <li>Durable construction</li>
                          <li>Comfortable all-day wear</li>
                          <li>Made with premium materials</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Size & Fit */}
              <div className="border-b border-neutral-gray/30">
                <button
                  onClick={() => toggleSection('size')}
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="text-base font-semibold text-neutral-dark tracking-wide">
                    Size & Fit
                  </span>
                  <motion.svg
                    animate={{ rotate: expandedSection === 'size' ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5 text-neutral-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {expandedSection === 'size' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-sm text-neutral-dark/70 leading-relaxed">
                        <p>Model is 5'9" and wearing size M</p>
                        <p className="mt-2">Fits true to size. For a more relaxed fit, size up.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Shipping & Returns */}
              <div className="border-b border-neutral-gray/30">
                <button
                  onClick={() => toggleSection('shipping')}
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="text-base font-semibold text-neutral-dark tracking-wide">
                    Shipping & Returns
                  </span>
                  <motion.svg
                    animate={{ rotate: expandedSection === 'shipping' ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5 text-neutral-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {expandedSection === 'shipping' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-sm text-neutral-dark/70 leading-relaxed space-y-2">
                        <p>Free shipping on orders over ₹2,000</p>
                        <p>Standard delivery: 5-7 business days</p>
                        <p>Easy returns within 30 days of purchase</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
