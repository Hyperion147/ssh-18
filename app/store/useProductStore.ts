import { create } from 'zustand';
import { supabase } from '../lib/supabase';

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
      // Fetch products + their images in parallel with site config
      const [{ data: rows, error: prodErr }, { data: images, error: imgErr }, { data: config, error: cfgErr }] =
        await Promise.all([
          supabase.from('products').select('*').order('created_at'),
          supabase.from('product_images').select('*').order('position'),
          supabase.from('site_config').select('value').eq('key', 'logo').single(),
        ]);

      if (prodErr) throw prodErr;
      if (imgErr) throw imgErr;

      // Group images by product_id
      const imageMap = (images ?? []).reduce<Record<string, string[]>>((acc, img) => {
        if (!acc[img.product_id]) acc[img.product_id] = [];
        acc[img.product_id].push(img.url);
        return acc;
      }, {});

      const products: Product[] = (rows ?? []).map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description ?? '',
        price: Number(p.price),
        category: p.category,
        rating: Number(p.rating),
        stock: p.stock,
        isFeatured: p.is_featured,
        createdAt: p.created_at,
        images: imageMap[p.id] ?? [],
      }));

      set({
        products,
        logo: config?.value ?? '',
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
