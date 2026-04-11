// Product Types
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

// API Response Types
export interface ProductsResponse {
  products: Product[];
  logo: string;
}

// Store Types
export interface ProductStore {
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

// Component Props Types
export interface ProductCardProps {
  product: Product;
}

// Category Types
export type ProductCategory = 
  | 'choker'
  | 'necklace'
  | 'mangalsutra'
  | 'watch'
  | 'bracelet'
  | 'earrings'
  | 'ring';

// Filter Types
export interface ProductFilters {
  category?: ProductCategory;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  featured?: boolean;
  minRating?: number;
}

// Sort Types
export type SortOption = 
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'name-asc'
  | 'newest';
