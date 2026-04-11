'use client';

import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import Image from 'next/image';

interface Order {
  id: string;
  totalAmount: string;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
  orderItems: {
    id: string;
    quantity: number;
    priceAtPurchase: string;
    products: {
      id: string;
      name: string;
      category: string;
      productImages: { url: string }[];
    } | null;
  }[];
}

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.id) return;

      try {
        const { data, error } = await supabase
          .from('orders')
          .select(`
            id,
            total_amount,
            order_status,
            payment_status,
            created_at,
            order_items!inner(
              id,
              quantity,
              price_at_purchase,
              products!inner(
                id,
                name,
                category,
                product_images(url)
              )
            )
          `)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Transform the data to match our interface
        const transformedOrders = (data || []).map((order: any) => ({
          id: order.id,
          totalAmount: order.total_amount,
          orderStatus: order.order_status,
          paymentStatus: order.payment_status,
          createdAt: order.created_at,
          orderItems: order.order_items.map((item: any) => ({
            id: item.id,
            quantity: item.quantity,
            priceAtPurchase: item.price_at_purchase,
            products: item.products ? {
              id: item.products.id,
              name: item.products.name,
              category: item.products.category,
              productImages: item.products.product_images || []
            } : null
          }))
        }));

        setOrders(transformedOrders);
        
        // Calculate total spent
        const spent = (data || []).reduce((sum, order) => {
          return sum + parseFloat(order.total_amount);
        }, 0);
        setTotalSpent(spent);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setOrdersLoading(false);
      }
    };

    const fetchWishlistCount = async () => {
      if (!user?.id) return;

      try {
        const { count, error } = await supabase
          .from('wishlists')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id);

        if (error) throw error;
        setWishlistCount(count || 0);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
      }
    };

    if (isAuthenticated && user) {
      fetchOrders();
      fetchWishlistCount();
    }
  }, [user, isAuthenticated]);

  // Handle loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-cream">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary-rose border-t-primary-maroon rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-primary-maroon">Loading...</p>
        </div>
      </div>
    );
  }

  // Handle unauthenticated state
  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-neutral-cream pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[9px] lg:text-[10px] uppercase tracking-[0.3em] text-neutral-dark/50 mb-2">
            Account
          </p>
          <h1 className="display-font text-3xl lg:text-5xl text-primary-dark font-bold border-b-2 border-primary-dark inline-block pb-1">
            My Profile
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white border border-neutral-gray/20 p-6">
              <div className="text-center mb-6">
                {/* Improved Avatar */}
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="w-full h-full bg-primary-dark flex items-center justify-center border-2 border-neutral-gray/20">
                    <span className="text-5xl font-bold text-white">
                      {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  {/* Edit button */}
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-white border border-neutral-gray/30 flex items-center justify-center hover:bg-primary-dark hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                </div>
                <h2 className="text-xl font-bold text-primary-dark mb-1">{user?.name || 'User'}</h2>
                <p className="text-sm text-neutral-dark/60">{user?.email}</p>
              </div>

              <nav className="space-y-2">
                <button className="w-full text-left px-4 py-3 bg-primary-dark text-white font-medium text-sm tracking-wide">
                  PROFILE
                </button>
                <Link
                  href="/orders"
                  className="block w-full text-left px-4 py-3 text-neutral-dark hover:bg-neutral-gray/10 transition-colors text-sm font-medium tracking-wide border border-transparent hover:border-neutral-gray/20"
                >
                  ORDERS
                </Link>
                <Link
                  href="/wishlist"
                  className="block w-full text-left px-4 py-3 text-neutral-dark hover:bg-neutral-gray/10 transition-colors text-sm font-medium tracking-wide border border-transparent hover:border-neutral-gray/20"
                >
                  WISHLIST
                </Link>
                <Link
                  href="/addresses"
                  className="block w-full text-left px-4 py-3 text-neutral-dark hover:bg-neutral-gray/10 transition-colors text-sm font-medium tracking-wide border border-transparent hover:border-neutral-gray/20"
                >
                  ADDRESSES
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium tracking-wide border border-transparent hover:border-red-200"
                >
                  LOGOUT
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white border border-neutral-gray/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-primary-dark tracking-tight">Personal Information</h3>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-sm text-primary-dark hover:text-primary-burgundy transition-colors font-medium tracking-wide"
                >
                  {isEditing ? 'CANCEL' : 'EDIT'}
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-dark/60 mb-2 uppercase tracking-wider">Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full px-4 py-3 border border-neutral-gray/30 focus:outline-none focus:border-primary-dark"
                    />
                  ) : (
                    <p className="text-neutral-dark">{user?.name || 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-dark/60 mb-2 uppercase tracking-wider">Email Address</label>
                  <p className="text-neutral-dark">{user?.email}</p>
                  <p className="text-xs text-neutral-dark/50 mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-dark/60 mb-2 uppercase tracking-wider">Phone Number</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 border border-neutral-gray/30 focus:outline-none focus:border-primary-dark"
                    />
                  ) : (
                    <p className="text-neutral-dark">Not set</p>
                  )}
                </div>

                {isEditing && (
                  <button className="w-full bg-primary-dark text-white py-3 hover:bg-primary-burgundy transition-colors font-bold text-sm tracking-widest">
                    SAVE CHANGES
                  </button>
                )}
              </div>
            </div>

            {/* Account Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white border border-neutral-gray/20 p-4 text-center">
                <p className="text-3xl font-bold text-primary-dark">{orders.length}</p>
                <p className="text-xs text-neutral-dark/60 mt-1 uppercase tracking-wider">Orders</p>
              </div>
              <div className="bg-white border border-neutral-gray/20 p-4 text-center">
                <p className="text-3xl font-bold text-primary-dark">{wishlistCount}</p>
                <p className="text-xs text-neutral-dark/60 mt-1 uppercase tracking-wider">Wishlist</p>
              </div>
              <div className="bg-white border border-neutral-gray/20 p-4 text-center">
                <p className="text-3xl font-bold text-primary-dark">₹{totalSpent.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                <p className="text-xs text-neutral-dark/60 mt-1 uppercase tracking-wider">Spent</p>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white border border-neutral-gray/20 p-6">
              <h3 className="text-xl font-bold text-primary-dark mb-6 tracking-tight">Recent Orders</h3>
              
              {ordersLoading ? (
                <div className="text-center py-8">
                  <div className="w-8 h-8 border-2 border-primary-dark border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                  <p className="text-sm text-neutral-dark/60">Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="w-16 h-16 text-neutral-gray/40 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <p className="text-neutral-dark/60 mb-4">No orders yet</p>
                  <Link
                    href="/products"
                    className="inline-block px-6 py-2 bg-forground text-white hover:border-b transition-colors text-sm font-medium tracking-wide"
                  >
                    START SHOPPING
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.slice(0, 3).map((order) => (
                    <div key={order.id} className="border border-neutral-gray/20 p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-sm font-bold text-neutral-dark">Order #{order.id.slice(0, 8)}</p>
                          <p className="text-xs text-neutral-dark/60 mt-1">
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary-dark">₹{parseFloat(order.totalAmount).toLocaleString('en-IN')}</p>
                          <span className={`inline-block px-2 py-1 text-xs font-bold tracking-wider mt-1 ${
                            order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
                            order.orderStatus === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            order.orderStatus === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.orderStatus.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      
                      {/* Order Items */}
                      <div className="flex gap-2 mt-3 overflow-x-auto">
                        {order.orderItems.map((item) => (
                          <div key={item.id} className="flex-shrink-0">
                            <div className="relative w-16 h-16 bg-neutral-gray/20">
                              {item.products?.productImages?.[0]?.url && (
                                <Image
                                  src={item.products.productImages[0].url}
                                  alt={item.products.name}
                                  fill
                                  className="object-cover"
                                />
                              )}
                            </div>
                            <p className="text-xs text-neutral-dark/60 mt-1">×{item.quantity}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  {orders.length > 3 && (
                    <Link
                      href="/orders"
                      className="block text-center py-3 text-sm text-primary-dark hover:text-primary-burgundy transition-colors font-medium tracking-wide"
                    >
                      VIEW ALL ORDERS →
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Security */}
            <div className="bg-white border border-neutral-gray/20 p-6">
              <h3 className="text-xl font-bold text-primary-dark mb-6 tracking-tight">Security</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-neutral-dark">Password</p>
                    <p className="text-sm text-neutral-dark/60">Last changed 30 days ago</p>
                  </div>
                  <Link
                    href="/reset-password"
                    className="text-sm text-primary-dark hover:text-primary-burgundy transition-colors font-medium tracking-wide"
                  >
                    CHANGE
                  </Link>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-gray/20">
                  <div>
                    <p className="font-medium text-neutral-dark">Two-Factor Authentication</p>
                    <p className="text-sm text-neutral-dark/60">Add an extra layer of security</p>
                  </div>
                  <button className="text-sm text-primary-dark hover:text-primary-burgundy transition-colors font-medium tracking-wide">
                    ENABLE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
