'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface OrderItem {
  id: string;
  quantity: number;
  priceAtPurchase: string;
  products: {
    id: string;
    name: string;
    category: string;
    productImages: { url: string }[];
  } | null;
}

export interface Order {
  id: string;
  totalAmount: string;
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'unpaid' | 'paid' | 'refunded' | 'failed';
  createdAt: string;
  orderItems: OrderItem[];
}

export interface WishlistItem {
  id: string;
  addedAt: string;
  products: {
    id: string;
    name: string;
    price: string;
    category: string;
    productImages: { url: string }[];
  } | null;
}

export interface WalletData {
  balance: string;
  currency: string;
}

export interface ProfileStats {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  walletBalance: number;
  walletCurrency: string;
  ordersByStatus: Record<string, number>;
}

export function useProfile(userId: string | undefined) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [stats, setStats] = useState<ProfileStats>({
    totalOrders: 0,
    totalSpent: 0,
    wishlistCount: 0,
    walletBalance: 0,
    walletCurrency: 'INR',
    ordersByStatus: {},
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    if (!userId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const [ordersResult, wishlistResult, walletResult] = await Promise.all([
        supabase
          .from('orders')
          .select(`
            id,
            total_amount,
            order_status,
            payment_status,
            created_at,
            order_items(
              id,
              quantity,
              price_at_purchase,
              products(
                id,
                name,
                category,
                product_images(url)
              )
            )
          `)
          .eq('user_id', userId)
          .order('created_at', { ascending: false }),

        supabase
          .from('wishlists')
          .select(`
            id,
            added_at,
            products(
              id,
              name,
              price,
              category,
              product_images(url)
            )
          `)
          .eq('user_id', userId)
          .order('added_at', { ascending: false }),

        supabase
          .from('wallets')
          .select('balance, currency')
          .eq('user_id', userId)
          .maybeSingle(),
      ]);

      // Process orders
      const rawOrders = ordersResult.data || [];
      const transformedOrders: Order[] = rawOrders.map((o: any) => ({
        id: o.id,
        totalAmount: o.total_amount,
        orderStatus: o.order_status,
        paymentStatus: o.payment_status,
        createdAt: o.created_at,
        orderItems: (o.order_items || []).map((item: any) => ({
          id: item.id,
          quantity: item.quantity,
          priceAtPurchase: item.price_at_purchase,
          products: item.products
            ? {
                id: item.products.id,
                name: item.products.name,
                category: item.products.category,
                productImages: item.products.product_images || [],
              }
            : null,
        })),
      }));

      // Process wishlist
      const rawWishlist = wishlistResult.data || [];
      const transformedWishlist: WishlistItem[] = rawWishlist.map((w: any) => ({
        id: w.id,
        addedAt: w.added_at,
        products: w.products
          ? {
              id: w.products.id,
              name: w.products.name,
              price: w.products.price,
              category: w.products.category,
              productImages: w.products.product_images || [],
            }
          : null,
      }));

      // Compute stats
      const totalSpent = rawOrders.reduce(
        (sum: number, o: any) => sum + parseFloat(o.total_amount || '0'),
        0
      );

      const ordersByStatus = rawOrders.reduce((acc: Record<string, number>, o: any) => {
        acc[o.order_status] = (acc[o.order_status] || 0) + 1;
        return acc;
      }, {});

      const wallet = walletResult.data;

      setOrders(transformedOrders);
      setWishlistItems(transformedWishlist);
      setStats({
        totalOrders: rawOrders.length,
        totalSpent,
        wishlistCount: rawWishlist.length,
        walletBalance: wallet ? parseFloat(wallet.balance) : 0,
        walletCurrency: wallet?.currency || 'INR',
        ordersByStatus,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to load profile data');
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const updateProfile = useCallback(
    async (updates: { name?: string; phone?: string }) => {
      const { error } = await supabase.auth.updateUser({
        data: updates,
      });
      if (error) throw error;
    },
    []
  );

  const removeFromWishlist = useCallback(
    async (wishlistId: string) => {
      const { error } = await supabase
        .from('wishlists')
        .delete()
        .eq('id', wishlistId);
      if (error) throw error;
      setWishlistItems((prev) => prev.filter((w) => w.id !== wishlistId));
      setStats((prev) => ({ ...prev, wishlistCount: prev.wishlistCount - 1 }));
    },
    []
  );

  return {
    orders,
    wishlistItems,
    stats,
    isLoading,
    error,
    refetch: fetchAll,
    updateProfile,
    removeFromWishlist,
  };
}
