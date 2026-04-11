'use client';

import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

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

  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-light to-neutral-cream pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif text-primary-maroon mb-2">My Profile</h1>
          <p className="text-primary-burgundy">Manage your account and preferences</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-neutral-light rounded-2xl shadow-lg border border-neutral-gray p-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-secondary-rose to-accent-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-serif text-white">
                    {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h2 className="text-xl font-serif text-primary-maroon">{user?.name || 'User'}</h2>
                <p className="text-sm text-primary-burgundy mt-1">{user?.email}</p>
              </div>

              <nav className="space-y-2">
                <button className="w-full text-left px-4 py-3 rounded-lg bg-primary-maroon text-neutral-light font-medium">
                  Profile
                </button>
                <Link
                  href="/orders"
                  className="block w-full text-left px-4 py-3 rounded-lg text-primary-dark hover:bg-neutral-cream transition-colors"
                >
                  Orders
                </Link>
                <Link
                  href="/wishlist"
                  className="block w-full text-left px-4 py-3 rounded-lg text-primary-dark hover:bg-neutral-cream transition-colors"
                >
                  Wishlist
                </Link>
                <Link
                  href="/addresses"
                  className="block w-full text-left px-4 py-3 rounded-lg text-primary-dark hover:bg-neutral-cream transition-colors"
                >
                  Addresses
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-neutral-light rounded-2xl shadow-lg border border-neutral-gray p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-serif text-primary-maroon">Personal Information</h3>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-sm text-secondary-rose hover:text-primary-burgundy transition-colors"
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-primary-dark mb-2">Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full px-4 py-3 border border-neutral-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-rose"
                    />
                  ) : (
                    <p className="text-primary-burgundy">{user?.name || 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary-dark mb-2">Email Address</label>
                  <p className="text-primary-burgundy">{user?.email}</p>
                  <p className="text-xs text-secondary-tan mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary-dark mb-2">Phone Number</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 border border-neutral-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-rose"
                    />
                  ) : (
                    <p className="text-primary-burgundy">Not set</p>
                  )}
                </div>

                {isEditing && (
                  <button className="w-full bg-primary-maroon text-neutral-light py-3 rounded-lg hover:bg-primary-burgundy transition-all duration-300 hover:scale-105 shadow-md font-medium">
                    Save Changes
                  </button>
                )}
              </div>
            </div>

            {/* Account Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-neutral-light rounded-xl shadow-md border border-neutral-gray p-4 text-center">
                <p className="text-3xl font-bold text-primary-maroon">0</p>
                <p className="text-sm text-primary-burgundy mt-1">Orders</p>
              </div>
              <div className="bg-neutral-light rounded-xl shadow-md border border-neutral-gray p-4 text-center">
                <p className="text-3xl font-bold text-primary-maroon">0</p>
                <p className="text-sm text-primary-burgundy mt-1">Wishlist</p>
              </div>
              <div className="bg-neutral-light rounded-xl shadow-md border border-neutral-gray p-4 text-center">
                <p className="text-3xl font-bold text-primary-maroon">₹0</p>
                <p className="text-sm text-primary-burgundy mt-1">Spent</p>
              </div>
            </div>

            {/* Security */}
            <div className="bg-neutral-light rounded-2xl shadow-lg border border-neutral-gray p-6">
              <h3 className="text-2xl font-serif text-primary-maroon mb-6">Security</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-primary-dark">Password</p>
                    <p className="text-sm text-primary-burgundy">Last changed 30 days ago</p>
                  </div>
                  <Link
                    href="/reset-password"
                    className="text-sm text-secondary-rose hover:text-primary-burgundy transition-colors"
                  >
                    Change
                  </Link>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-gray">
                  <div>
                    <p className="font-medium text-primary-dark">Two-Factor Authentication</p>
                    <p className="text-sm text-primary-burgundy">Add an extra layer of security</p>
                  </div>
                  <button className="text-sm text-secondary-rose hover:text-primary-burgundy transition-colors">
                    Enable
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
