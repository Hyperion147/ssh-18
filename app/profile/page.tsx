'use client';

import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useProfile';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

type Tab = 'profile' | 'orders' | 'wishlist';

const STATUS_STYLES: Record<string, string> = {
  delivered: 'bg-green-100 text-green-800',
  shipped: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800',
  cancelled: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800',
};

function formatINR(amount: number) {
  return '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const { orders, wishlistItems, stats, isLoading, updateProfile, removeFromWishlist } =
    useProfile(user?.id);

  // Move redirect into effect — never call router.push during render
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleEditStart = () => {
    setEditName(user?.name || '');
    setEditPhone((user as any)?.phone || '');
    setSaveError(null);
    setIsEditing(true);
  };

  const handleSave = async () => {
    setSaveLoading(true);
    setSaveError(null);
    try {
      await updateProfile({ name: editName, phone: editPhone });
      setIsEditing(false);
    } catch (err: any) {
      setSaveError(err.message || 'Failed to save');
    } finally {
      setSaveLoading(false);
    }
  };

  // Show spinner while auth resolves or while waiting for redirect
  if (authLoading || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-cream">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary-rose border-t-primary-maroon rounded-full animate-spin mx-auto mb-4" />
          <p className="text-lg text-primary-maroon">Loading...</p>
        </div>
      </div>
    );
  }

  const initials =
    user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || '?';

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
    : null;

  return (
    <div className="min-h-screen bg-neutral-cream pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Page header */}
        <div className="mb-8">
          <p className="text-[9px] lg:text-[10px] uppercase tracking-[0.3em] text-neutral-dark/50 mb-2">
            Account
          </p>
          <h1 className="display-font text-3xl lg:text-5xl text-primary-dark font-bold border-b-2 border-primary-dark inline-block pb-1">
            My Profile
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* ── Sidebar ── */}
          <aside className="md:col-span-1 space-y-4">
            {/* Avatar card */}
            <div className="bg-white border border-neutral-gray/20 p-6 text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="w-full h-full bg-primary-dark flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">{initials}</span>
                </div>
              </div>
              <h2 className="text-lg font-bold text-primary-dark">{user?.name || 'User'}</h2>
              <p className="text-xs text-neutral-dark/60 mt-1">{user?.email}</p>
              {memberSince && (
                <p className="text-xs text-neutral-dark/40 mt-1">Member since {memberSince}</p>
              )}
            </div>

            {/* Stats card */}
            <div className="bg-white border border-neutral-gray/20 p-4 grid grid-cols-2 gap-3">
              <StatTile label="Orders" value={String(stats.totalOrders)} loading={isLoading} />
              <StatTile label="Wishlist" value={String(stats.wishlistCount)} loading={isLoading} />
              <StatTile
                label="Total Spent"
                value={isLoading ? '—' : formatINR(stats.totalSpent)}
                loading={false}
                wide
              />
              {stats.walletBalance > 0 && (
                <StatTile
                  label="Wallet"
                  value={isLoading ? '—' : formatINR(stats.walletBalance)}
                  loading={false}
                  wide
                />
              )}
            </div>

            {/* Nav */}
            <nav className="bg-white border border-neutral-gray/20 overflow-hidden">
              {(['profile', 'orders', 'wishlist'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium tracking-wide transition-colors ${
                    activeTab === tab
                      ? 'bg-primary-dark text-white'
                      : 'text-neutral-dark hover:bg-neutral-gray/10'
                  }`}
                >
                  {tab.toUpperCase()}
                  {tab === 'orders' && stats.totalOrders > 0 && (
                    <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab ? 'bg-white/20' : 'bg-neutral-gray/20'}`}>
                      {stats.totalOrders}
                    </span>
                  )}
                  {tab === 'wishlist' && stats.wishlistCount > 0 && (
                    <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab ? 'bg-white/20' : 'bg-neutral-gray/20'}`}>
                      {stats.wishlistCount}
                    </span>
                  )}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium tracking-wide border-t border-neutral-gray/10"
              >
                LOGOUT
              </button>
            </nav>
          </aside>

          {/* ── Main content ── */}
          <div className="md:col-span-2 space-y-6">
            {/* ── PROFILE TAB ── */}
            {activeTab === 'profile' && (
              <>
                {/* Personal info */}
                <div className="bg-white border border-neutral-gray/20 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-primary-dark tracking-tight">
                      Personal Information
                    </h3>
                    {!isEditing ? (
                      <button
                        onClick={handleEditStart}
                        className="text-sm text-primary-dark hover:text-primary-burgundy font-medium tracking-wide"
                      >
                        EDIT
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsEditing(false)}
                        className="text-sm text-neutral-dark/60 hover:text-neutral-dark font-medium tracking-wide"
                      >
                        CANCEL
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <Field label="Full Name">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-4 py-3 border border-neutral-gray/30 focus:outline-none focus:border-primary-dark text-sm"
                        />
                      ) : (
                        <p className="text-neutral-dark">{user?.name || 'Not set'}</p>
                      )}
                    </Field>

                    <Field label="Email Address">
                      <p className="text-neutral-dark">{user?.email}</p>
                      <p className="text-xs text-neutral-dark/40 mt-1">Email cannot be changed</p>
                    </Field>

                    <Field label="Phone Number">
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 border border-neutral-gray/30 focus:outline-none focus:border-primary-dark text-sm"
                        />
                      ) : (
                        <p className="text-neutral-dark">
                          {(user as any)?.phone || 'Not set'}
                        </p>
                      )}
                    </Field>

                    {saveError && (
                      <p className="text-sm text-red-600">{saveError}</p>
                    )}

                    {isEditing && (
                      <button
                        onClick={handleSave}
                        disabled={saveLoading}
                        className="w-full bg-primary-dark text-white py-3 hover:bg-primary-burgundy transition-colors font-bold text-sm tracking-widest disabled:opacity-60"
                      >
                        {saveLoading ? 'SAVING...' : 'SAVE CHANGES'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Order status breakdown */}
                {stats.totalOrders > 0 && !isLoading && (
                  <div className="bg-white border border-neutral-gray/20 p-6">
                    <h3 className="text-xl font-bold text-primary-dark mb-4 tracking-tight">
                      Order Summary
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {Object.entries(stats.ordersByStatus).map(([status, count]) => (
                        <div
                          key={status}
                          className="flex items-center gap-3 p-3 border border-neutral-gray/20"
                        >
                          <span
                            className={`text-xs font-bold px-2 py-1 ${STATUS_STYLES[status] || 'bg-gray-100 text-gray-700'}`}
                          >
                            {status.toUpperCase()}
                          </span>
                          <span className="text-lg font-bold text-primary-dark">{count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Security */}
                <div className="bg-white border border-neutral-gray/20 p-6">
                  <h3 className="text-xl font-bold text-primary-dark mb-6 tracking-tight">
                    Security
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-neutral-dark">Password</p>
                        <p className="text-sm text-neutral-dark/60">Change your account password</p>
                      </div>
                      <Link
                        href="/reset-password"
                        className="text-sm text-primary-dark hover:text-primary-burgundy font-medium tracking-wide"
                      >
                        CHANGE
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── ORDERS TAB ── */}
            {activeTab === 'orders' && (
              <div className="bg-white border border-neutral-gray/20 p-6">
                <h3 className="text-xl font-bold text-primary-dark mb-6 tracking-tight">
                  Order History
                </h3>

                {isLoading ? (
                  <LoadingSpinner />
                ) : orders.length === 0 ? (
                  <EmptyState
                    icon={
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    }
                    message="No orders yet"
                    cta={{ href: '/products', label: 'START SHOPPING' }}
                  />
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-neutral-gray/20 p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="text-sm font-bold text-neutral-dark">
                              Order #{order.id.slice(0, 8).toUpperCase()}
                            </p>
                            <p className="text-xs text-neutral-dark/60 mt-1">
                              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </p>
                            <p className="text-xs text-neutral-dark/40 mt-0.5">
                              {order.orderItems.length} item{order.orderItems.length !== 1 ? 's' : ''}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-primary-dark">
                              {formatINR(parseFloat(order.totalAmount))}
                            </p>
                            <span
                              className={`inline-block px-2 py-1 text-xs font-bold tracking-wider mt-1 ${STATUS_STYLES[order.orderStatus] || 'bg-gray-100 text-gray-700'}`}
                            >
                              {order.orderStatus.toUpperCase()}
                            </span>
                            <p className={`text-xs mt-1 ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                              {order.paymentStatus.toUpperCase()}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                          {order.orderItems.map((item) => (
                            <div key={item.id} className="shrink-0 text-center">
                              <div className="relative w-14 h-14 bg-neutral-gray/20">
                                {item.products?.productImages?.[0]?.url ? (
                                  <Image
                                    src={item.products.productImages[0].url}
                                    alt={item.products.name}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-neutral-dark/30 text-xs">
                                    No img
                                  </div>
                                )}
                              </div>
                              <p className="text-xs text-neutral-dark/50 mt-1">×{item.quantity}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── WISHLIST TAB ── */}
            {activeTab === 'wishlist' && (
              <div className="bg-white border border-neutral-gray/20 p-6">
                <h3 className="text-xl font-bold text-primary-dark mb-6 tracking-tight">
                  Wishlist
                </h3>

                {isLoading ? (
                  <LoadingSpinner />
                ) : wishlistItems.length === 0 ? (
                  <EmptyState
                    icon={
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    }
                    message="Your wishlist is empty"
                    cta={{ href: '/products', label: 'BROWSE PRODUCTS' }}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistItems.map((item) => (
                      <WishlistCard
                        key={item.id}
                        item={item}
                        onRemove={() => removeFromWishlist(item.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Small reusable components ── */

function StatTile({
  label,
  value,
  loading,
  wide,
}: {
  label: string;
  value: string;
  loading: boolean;
  wide?: boolean;
}) {
  return (
    <div className={`text-center p-3 border border-neutral-gray/10 ${wide ? 'col-span-2' : ''}`}>
      <p className="text-xl font-bold text-primary-dark">
        {loading ? <span className="inline-block w-8 h-5 bg-neutral-gray/20 animate-pulse rounded" /> : value}
      </p>
      <p className="text-[10px] text-neutral-dark/50 mt-1 uppercase tracking-wider">{label}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-bold text-neutral-dark/60 mb-2 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="text-center py-10">
      <div className="w-8 h-8 border-2 border-primary-dark border-t-transparent rounded-full animate-spin mx-auto mb-2" />
      <p className="text-sm text-neutral-dark/60">Loading...</p>
    </div>
  );
}

function EmptyState({
  icon,
  message,
  cta,
}: {
  icon: React.ReactNode;
  message: string;
  cta: { href: string; label: string };
}) {
  return (
    <div className="text-center py-12">
      <svg className="w-14 h-14 text-neutral-gray/40 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {icon}
      </svg>
      <p className="text-neutral-dark/60 mb-4">{message}</p>
      <Link
        href={cta.href}
        className="inline-block px-6 py-2 bg-primary-dark text-white hover:bg-primary-burgundy transition-colors text-sm font-medium tracking-wide"
      >
        {cta.label}
      </Link>
    </div>
  );
}

function WishlistCard({
  item,
  onRemove,
}: {
  item: import('../hooks/useProfile').WishlistItem;
  onRemove: () => void;
}) {
  const product = item.products;
  if (!product) return null;

  return (
    <div className="border border-neutral-gray/20 p-3 flex gap-3 group">
      <div className="relative w-20 h-20 shrink-0 bg-neutral-gray/10">
        {product.productImages?.[0]?.url ? (
          <Image
            src={product.productImages[0].url}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-dark/30 text-xs">
            No img
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-primary-dark truncate">{product.name}</p>
        <p className="text-xs text-neutral-dark/50 capitalize mt-0.5">{product.category}</p>
        <p className="text-sm font-bold text-primary-dark mt-1">
          {formatINR(parseFloat(product.price))}
        </p>
        <div className="flex gap-2 mt-2">
          <Link
            href={`/products/${product.id}`}
            className="text-xs text-primary-dark hover:underline font-medium"
          >
            VIEW
          </Link>
          <button
            onClick={onRemove}
            className="text-xs text-red-500 hover:text-red-700 font-medium"
          >
            REMOVE
          </button>
        </div>
      </div>
    </div>
  );
}
