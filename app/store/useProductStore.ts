import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  rating: number;
  stock: number;
  isFeatured: boolean;
  createdAt: string;
}

interface ProductStore {
  products: Product[];
  logo: string;
  isLoading: boolean;
  error: string | null;
  setProducts: (products: Product[]) => void;
  setLogo: (logo: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  logo: '',
  isLoading: false,
  error: null,
  
  setProducts: (products) => set({ products }),
  setLogo: (logo) => set({ logo }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  
  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API || process.env.API;
      
      if (!apiUrl) {
        throw new Error('API URL not configured');
      }
      
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      set({
        products: data.products || [],
        logo: data.logo || '',
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch products',
      });
    }
  },
}));
