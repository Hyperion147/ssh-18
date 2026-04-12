import { useEffect } from 'react';
import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Initializes the wishlist store when the user is authenticated.
 * Call this once at a high level (e.g. layout or a page that needs it).
 */
export function useWishlistInit() {
  const user = useAuthStore((s) => s.user);
  const fetchWishlist = useWishlistStore((s) => s.fetchWishlist);
  const clear = useWishlistStore((s) => s.clear);

  useEffect(() => {
    if (user?.id) {
      fetchWishlist(user.id);
    } else {
      clear();
    }
  }, [user?.id, fetchWishlist, clear]);
}
