import { useEffect } from 'react';
import { useProductStore } from '../store/useProductStore';

export const useProducts = (autoFetch = true) => {
  const { products, logo, isLoading, error, fetchProducts } = useProductStore();

  useEffect(() => {
    if (autoFetch && products.length === 0 && !isLoading) {
      fetchProducts();
    }
  }, [autoFetch, products.length, isLoading, fetchProducts]);

  return {
    products,
    logo,
    isLoading,
    error,
    refetch: fetchProducts,
  };
};
