import { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { supabase } from '../lib/supabase';

/**
 * Subscribes to Supabase auth state changes as the single source of truth.
 * Safe to call in multiple components — the listener is idempotent via the
 * _initialized flag and the Supabase subscription is cleaned up on unmount.
 */
export const useAuth = () => {
  const store = useAuthStore();

  useEffect(() => {
    // Sync immediately from the live Supabase session on first mount
    store.checkAuth();

    // Then keep in sync with any auth events (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT' || !session) {
          useAuthStore.setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            _initialized: true,
          });
          return;
        }

        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
          const u = session.user;
          useAuthStore.setState({
            user: {
              id: u.id,
              email: u.email!,
              name: u.user_metadata?.name,
              avatar: u.user_metadata?.avatar,
              createdAt: u.created_at,
              updatedAt: u.updated_at || u.created_at,
            },
            isAuthenticated: true,
            isLoading: false,
            _initialized: true,
          });
        }
      }
    );

    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    error: store.error,
    logout: store.logout,
    clearError: store.clearError,
  };
};
