'use client';

import { useProducts } from '../hooks/useProducts';
import type { Product } from '../types';

export default function ProductsSection() {
  const { products, isLoading, error, refetch } = useProducts();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-cream">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary-rose border-t-primary-maroon rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-primary-maroon">Loading our collection...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-neutral-cream px-4">
        <p className="text-primary-maroon text-lg">Unable to load products</p>
        <button
          onClick={refetch}
          className="bg-primary-maroon text-neutral-light px-8 py-3 rounded-lg hover:bg-primary-burgundy transition-all duration-300 hover:scale-105 shadow-md"
        >
          Try Again
        </button>
      </div>
    );
  }

  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="bg-neutral-cream">
      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-primary-maroon mb-4">
                Featured Collection
              </h2>
              <p className="text-primary-burgundy text-lg max-w-2xl mx-auto">
                Handpicked pieces that embody elegance and timeless beauty
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products */}
      <section className="py-20 px-4 bg-neutral-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary-maroon mb-4">
              Our Complete Collection
            </h2>
            <p className="text-primary-burgundy text-lg max-w-2xl mx-auto">
              Explore our full range of exquisite handcrafted jewellery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-neutral-light rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-neutral-gray group hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isFeatured && (
          <div className="absolute top-4 right-4 bg-secondary-rose text-neutral-light px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-primary-dark/60 flex items-center justify-center">
            <span className="text-neutral-light text-xl font-serif">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="font-serif text-xl text-primary-maroon mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-primary-burgundy text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-primary-maroon">
            ₹{product.price.toLocaleString()}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-secondary-rose">★</span>
            <span className="text-primary-maroon font-medium">{product.rating}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center text-sm mb-4">
          <span className="text-secondary-tan capitalize">{product.category}</span>
          <span className={`${product.stock > 5 ? 'text-primary-burgundy' : product.stock > 0 ? 'text-secondary-rose' : 'text-neutral-dark'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>
        
        <button 
          disabled={product.stock === 0}
          className={`w-full py-3 rounded-lg transition-all duration-300 shadow-sm font-medium ${
            product.stock === 0 
              ? 'bg-neutral-gray text-neutral-dark cursor-not-allowed' 
              : 'bg-primary-maroon text-neutral-light hover:bg-primary-burgundy hover:scale-105'
          }`}
        >
          {product.stock === 0 ? 'Out of Stock' : 'View Details'}
        </button>
      </div>
    </div>
  );
}
