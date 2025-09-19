import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { useVoice } from '../contexts/VoiceContext';
import MainLayout from '../components/layout/MainLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Sliders, X } from 'lucide-react';
import { Category } from '../types';

const ProductListingPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const { filteredProducts, filters, updateFilters, resetFilters } = useProducts();
  const { speak } = useVoice();

  // Set category filter when the category parameter changes
  useEffect(() => {
    if (category) {
      updateFilters({ category: category as Category });
    } else {
      updateFilters({ category: 'all' });
    }
  }, [category, updateFilters]);

  // Provide voice guidance
  useEffect(() => {
    const productCount = filteredProducts.length;
    const categoryName = category || 'all products';
    
    setTimeout(() => {
      speak(`Showing ${productCount} ${categoryName} items. You can filter by color, size, or price.`);
    }, 1000);
  }, [filteredProducts.length, category, speak]);

  // Available filter options
  const colors = ['black', 'blue', 'red', 'gray', 'purple', 'navy', 'maroon', 'neon yellow', 'silver', 'natural'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];
  const priceRanges = [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25-$50', min: 25, max: 50 },
    { label: '$50-$100', min: 50, max: 100 },
    { label: 'Over $100', min: 100, max: 1000 },
  ];

  // Handler for color filter
  const handleColorFilter = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    
    updateFilters({ colors: newColors });
  };

  // Handler for size filter
  const handleSizeFilter = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    
    updateFilters({ sizes: newSizes });
  };

  // Handler for price range filter
  const handlePriceFilter = (min: number, max: number) => {
    updateFilters({ priceRange: [min, max] });
  };

  // Format price
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products` : 'All Products'}
            </h1>
            <p className="text-gray-600">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            </p>
          </div>
          
          <Button 
            variant="outline" 
            className="mt-4 md:mt-0 flex items-center"
            onClick={() => resetFilters()}
          >
            <X size={16} className="mr-2" />
            Clear Filters
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white border rounded-lg p-6 sticky top-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg">Filters</h2>
                <Sliders size={18} />
              </div>

              {/* Color filters */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      className={`px-3 py-1 text-sm rounded-full border ${
                        filters.colors.includes(color)
                          ? 'bg-black text-white'
                          : 'bg-white text-gray-800'
                      }`}
                      onClick={() => handleColorFilter(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size filters */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      className={`w-12 h-10 flex items-center justify-center text-sm rounded border ${
                        filters.sizes.includes(size)
                          ? 'bg-black text-white'
                          : 'bg-white text-gray-800'
                      }`}
                      onClick={() => handleSizeFilter(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price filters */}
              <div>
                <h3 className="font-medium mb-3">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.label}
                      className={`block w-full text-left px-3 py-2 text-sm rounded ${
                        filters.priceRange[0] === range.min && filters.priceRange[1] === range.max
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                      }`}
                      onClick={() => handlePriceFilter(range.min, range.max)}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product grid */}
          <div className="lg:w-3/4">
            {filteredProducts.length === 0 ? (
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">No products found</h2>
                <p className="text-gray-600 mb-6">Try adjusting your filters or browse all products</p>
                <Button onClick={() => resetFilters()}>Clear All Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link key={product.id} to={`/product/${product.id}`}>
                    <Card className="h-full transition-transform hover:scale-[1.02] overflow-hidden">
                      <div className="h-48 bg-gray-100 flex items-center justify-center">
                        <span className="text-gray-400">[Product Image]</span>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold">{product.name}</h3>
                          <span className="font-medium">{formatPrice(product.price)}</span>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{product.brand}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="flex items-center">
                            {'★'.repeat(Math.round(product.rating))}
                            {'☆'.repeat(5 - Math.round(product.rating))}
                          </span>
                          <span className="ml-2">({product.reviews})</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Voice shopping tips */}
        <div className="mt-12 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Voice Shopping Tips</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Filtering Commands</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Filter by black color" - Apply color filters</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show me size medium" - Filter by size</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Products under $50" - Filter by price</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Clear all filters" - Reset all filters</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Navigation Commands</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Open [product name]" - View product details</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Go to cart" - View your shopping cart</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show [yoga/running/gym] products" - Switch categories</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Take me home" - Return to home page</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductListingPage;
