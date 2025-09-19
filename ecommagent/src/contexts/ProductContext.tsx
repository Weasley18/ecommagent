import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product, Category } from '../types';
import { products } from '../data/products';

interface ProductFilters {
  category: Category | 'all';
  search: string;
  priceRange: [number, number];
  brands: string[];
  colors: string[];
  sizes: string[];
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

interface ProductContextType {
  products: Product[];
  filteredProducts: Product[];
  filters: ProductFilters;
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (category: Category | 'all') => Product[];
  updateFilters: (newFilters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
}

const initialFilters: ProductFilters = {
  category: 'all',
  search: '',
  priceRange: [0, 1000],
  brands: [],
  colors: [],
  sizes: [],
  sortBy: 'newest'
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [filters, setFilters] = useState<ProductFilters>(initialFilters);

  // Apply filters and sorting to products
  const filteredProducts = applyFilters(products, filters);

  // Get a product by ID
  const getProductById = (id: string) => {
    return products.find(product => product.id === id);
  };

  // Get products by category
  const getProductsByCategory = (category: Category | 'all') => {
    if (category === 'all') {
      return products;
    }
    return products.filter(product => product.category === category);
  };

  // Update filters
  const updateFilters = (newFilters: Partial<ProductFilters>) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters
    }));
  };

  // Reset filters to initial state
  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        filteredProducts,
        filters,
        getProductById,
        getProductsByCategory,
        updateFilters,
        resetFilters
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

// Helper function to apply filters
function applyFilters(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products];
  
  // Filter by category
  if (filters.category !== 'all') {
    result = result.filter(product => product.category === filters.category);
  }
  
  // Filter by search term
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    result = result.filter(product => 
      product.name.toLowerCase().includes(searchLower) || 
      product.description.toLowerCase().includes(searchLower) ||
      product.brand.toLowerCase().includes(searchLower)
    );
  }
  
  // Filter by price range
  result = result.filter(product => 
    product.price >= filters.priceRange[0] && 
    product.price <= filters.priceRange[1]
  );
  
  // Filter by brands
  if (filters.brands.length > 0) {
    result = result.filter(product => filters.brands.includes(product.brand));
  }
  
  // Filter by colors
  if (filters.colors.length > 0) {
    result = result.filter(product => 
      product.colors.some(color => filters.colors.includes(color))
    );
  }
  
  // Filter by sizes
  if (filters.sizes.length > 0) {
    result = result.filter(product => 
      product.sizes.some(size => filters.sizes.includes(size))
    );
  }
  
  // Apply sorting
  result = sortProducts(result, filters.sortBy);
  
  return result;
}

// Helper function to sort products
function sortProducts(products: Product[], sortBy: ProductFilters['sortBy']): Product[] {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
    default:
      // For simplicity, we'll just return the original order as "newest"
      return sorted;
  }
}

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
