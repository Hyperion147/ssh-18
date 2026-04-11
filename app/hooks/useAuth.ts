import { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Custom hook for authentication
 * Automatically checks auth status on mount
 */
export const useAuth = () => {
  const { user, isAuthenticated, isLoading, error, checkAuth, logout, clearError } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    logout,
    clearError,
  };
};
