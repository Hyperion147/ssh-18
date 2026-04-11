'use client';

import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSheet({ isOpen, onClose }: CartSheetProps) {
  // Placeholder cart items - replace with actual cart state
  const cartItems: CartItem[] = [
    {
      id: '1',
      name: 'Premium Kundan Choker',
      price: 1800,
      quantity: 1,
      image: 'https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-1.webp',
      category: 'choker',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-primary-dark/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-neutral-light shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-gray px-6 py-4">
              <div>
                <h2 className="text-2xl font-serif text-primary-maroon">Shopping Cart</h2>
                <p className="text-sm text-primary-burgundy mt-0.5">
                  {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-gray transition-colors"
                aria-label="Close cart"
              >
                <svg className="h-5 w-5 text-primary-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <svg className="h-16 w-16 text-neutral-gray mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <h3 className="text-lg font-serif text-primary-maroon mb-2">Your cart is empty</h3>
                  <p className="text-sm text-primary-burgundy mb-6">Add some beautiful pieces to get started</p>
                  <button
                    onClick={onClose}
                    className="bg-primary-maroon text-neutral-light px-6 py-3 rounded-lg hover:bg-primary-burgundy transition-all duration-300 hover:scale-105 shadow-md"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="flex gap-4 bg-neutral-cream rounded-xl p-4 border border-neutral-gray"
                    >
                      <div className="relative h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-primary-maroon mb-1 line-clamp-2">{item.name}</h3>
                        <p className="text-xs text-secondary-tan capitalize mb-2">{item.category}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button className="h-7 w-7 flex items-center justify-center rounded border border-neutral-gray hover:bg-neutral-gray transition-colors">
                              <span className="text-primary-dark">−</span>
                            </button>
                            <span className="text-sm font-medium text-primary-dark w-8 text-center">{item.quantity}</span>
                            <button className="h-7 w-7 flex items-center justify-center rounded border border-neutral-gray hover:bg-neutral-gray transition-colors">
                              <span className="text-primary-dark">+</span>
                            </button>
                          </div>
                          <p className="text-lg font-bold text-primary-maroon">₹{item.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <button
                        className="text-secondary-tan hover:text-primary-maroon transition-colors"
                        aria-label="Remove item"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-neutral-gray px-6 py-4 bg-neutral-cream">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-primary-burgundy">Subtotal</span>
                    <span className="font-medium text-primary-dark">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-primary-burgundy">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-serif pt-2 border-t border-neutral-gray">
                    <span className="text-primary-maroon">Total</span>
                    <span className="font-bold text-primary-maroon">₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="block w-full bg-primary-maroon text-neutral-light text-center py-3 rounded-lg hover:bg-primary-burgundy transition-all duration-300 hover:scale-105 shadow-md font-medium"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={onClose}
                  className="block w-full mt-2 text-center py-3 text-sm text-secondary-rose hover:text-primary-burgundy transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
