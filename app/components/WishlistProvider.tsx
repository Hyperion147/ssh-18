'use client';

import { useWishlistInit } from '../hooks/useWishlist';

export default function WishlistProvider({ children }: { children: React.ReactNode }) {
  useWishlistInit();
  return <>{children}</>;
}
