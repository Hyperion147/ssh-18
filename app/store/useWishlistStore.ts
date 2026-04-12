import { create } from 'zustand';
import { supabase } from '../lib/supabase';

interface WishlistStore {
  ids: Set<string>;          // product IDs in wishlist
  wishlistRowIds: Map<string, string>; // productId -> wishlist row id
  isLoading: boolean;

  // Load wishlist for a user
  fetchWishlist: (userId: string) => Promise<void>;
  // Toggle — adds if not present, removes if present
  toggle: (userId: string, productId: string) => Promise<void>;
  // Check if a product is wishlisted
  has: (productId: string) => boolean;
  // Clear on logout
  clear: () => void;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  ids: new Set(),
  wishlistRowIds: new Map(),
  isLoading: false,

  fetchWishlist: async (userId) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from('wishlists')
        .select('id, product_id')
        .eq('user_id', userId);

      if (error) throw error;

      const ids = new Set<string>();
      const wishlistRowIds = new Map<string, string>();
      for (const row of data || []) {
        ids.add(row.product_id);
        wishlistRowIds.set(row.product_id, row.id);
      }
      set({ ids, wishlistRowIds });
    } catch (err) {
      console.error('Failed to fetch wishlist:', err);
    } finally {
      set({ isLoading: false });
    }
  },

  toggle: async (userId, productId) => {
    const { ids, wishlistRowIds } = get();
    const isWishlisted = ids.has(productId);

    // Optimistic update — always create new Set/Map so Zustand detects the change
    const newIds = new Set(ids);
    const newRowIds = new Map(wishlistRowIds);

    if (isWishlisted) {
      newIds.delete(productId);
      newRowIds.delete(productId);
      set({ ids: newIds, wishlistRowIds: newRowIds });

      const rowId = wishlistRowIds.get(productId);
      if (rowId) {
        const { error } = await supabase.from('wishlists').delete().eq('id', rowId);
        if (error) {
          console.error('Wishlist remove error:', error.message);
          // Rollback
          newIds.add(productId);
          newRowIds.set(productId, rowId);
          set({ ids: new Set(newIds), wishlistRowIds: new Map(newRowIds) });
        }
      }
    } else {
      newIds.add(productId);
      set({ ids: new Set(newIds), wishlistRowIds: new Map(newRowIds) });

      const { data, error } = await supabase
        .from('wishlists')
        .insert({ user_id: userId, product_id: productId })
        .select('id')
        .single();

      if (error) {
        console.error('Wishlist add error:', error.message, error.details, error.hint);
        // Rollback
        newIds.delete(productId);
        set({ ids: new Set(newIds), wishlistRowIds: new Map(newRowIds) });
      } else if (data) {
        newRowIds.set(productId, data.id);
        set({ wishlistRowIds: new Map(newRowIds) });
      }
    }
  },

  has: (productId) => get().ids.has(productId),

  clear: () => set({ ids: new Set(), wishlistRowIds: new Map() }),
}));
