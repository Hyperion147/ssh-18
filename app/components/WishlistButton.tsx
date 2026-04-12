'use client';

import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

interface WishlistButtonProps {
  productId: string;
  /** 'icon' = bare heart, 'pill' = heart + label (for product detail page) */
  variant?: 'icon' | 'pill';
  className?: string;
}

export default function WishlistButton({
  productId,
  variant = 'icon',
  className = '',
}: WishlistButtonProps) {
  const user = useAuthStore((s) => s.user);
  // Subscribe to ids directly so the component re-renders when the Set changes
  const ids = useWishlistStore((s) => s.ids);
  const toggle = useWishlistStore((s) => s.toggle);
  const router = useRouter();
  const wishlisted = ids.has(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      router.push('/login');
      return;
    }

    toggle(user.id, productId);
  };

  if (variant === 'pill') {
    return (
      <button
        onClick={handleClick}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        className={`flex items-center gap-2 border px-5 py-4 font-bold text-sm tracking-wide transition-all duration-200 ${
          wishlisted
            ? 'border-primary-dark bg-primary-dark/5 text-primary-dark'
            : 'border-neutral-gray/30 text-neutral-dark hover:border-primary-dark hover:text-primary-dark'
        } ${className}`}
      >
        <HeartIcon filled={wishlisted} />
        {wishlisted ? 'WISHLISTED' : 'WISHLIST'}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`flex items-center justify-center w-9 h-9 bg-white/90 backdrop-blur-sm border border-neutral-gray/20 hover:border-primary-dark transition-all duration-200 shadow-sm ${className}`}
    >
      <HeartIcon filled={wishlisted} />
    </button>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <AnimatePresence mode="wait">
      <motion.svg
        key={filled ? 'filled' : 'outline'}
        className={`w-4 h-4 transition-colors ${filled ? 'text-primary-dark' : 'text-neutral-dark/60'}`}
        viewBox="0 0 24 24"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 1.8}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.7, opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </motion.svg>
    </AnimatePresence>
  );
}
