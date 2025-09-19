import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';
import { useVoice } from '../contexts/VoiceContext';
import MainLayout from '../components/layout/MainLayout';
import { Button } from '../components/ui/button';
import { ProductSize } from '../types';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { speak } = useVoice();
  
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  
  const product = productId ? getProductById(productId) : undefined;
  
  // Provide voice guidance and redirect if product not found
  useEffect(() => {
    if (!product) {
      speak("Sorry, I couldn't find that product. Let's go back to all products.");
      setTimeout(() => navigate('/products'), 2000);
      return;
    }
    
    // Set default selections
    if (product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
    
    if (product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
    
    // Speak product info
    setTimeout(() => {
      speak(`${product.name}. ${product.price.toFixed(2)} dollars. Select a size and color, then add to cart.`);
    }, 1000);
  }, [product, navigate, speak]);
  
  const handleAddToCart = () => {
    if (product && selectedSize && selectedColor) {
      addToCart(product, quantity, selectedSize, selectedColor);
      speak(`Added ${quantity} ${product.name} to your cart.`);
    } else {
      speak("Please select a size and color before adding to cart.");
    }
  };
  
  // Format price
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };
  
  if (!product) {
    return (
      <MainLayout>
        <div className="text-center py-16">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/products')}>Back to Products</Button>
        </div>
      </MainLayout>
    );
  }
  
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Product image */}
          <div className="lg:w-1/2">
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <span className="text-gray-400 text-lg">[Product Image: {product.name}]</span>
            </div>
          </div>
          
          {/* Product details */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center mb-4">
              <span className="text-yellow-500 mr-2">
                {'★'.repeat(Math.round(product.rating))}
                {'☆'.repeat(5 - Math.round(product.rating))}
              </span>
              <span className="text-gray-600">({product.reviews} reviews)</span>
            </div>
            <p className="text-2xl font-semibold mb-6">{formatPrice(product.price)}</p>
            
            <div className="mb-6">
              <p className="text-gray-700">{product.description}</p>
            </div>
            
            {/* Color selection */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Color: {selectedColor}</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`w-10 h-10 rounded-full border-2 ${
                      selectedColor === color 
                        ? 'border-black ring-2 ring-offset-2 ring-gray-200' 
                        : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color === 'natural' ? '#f5efe0' : color }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>
            
            {/* Size selection */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Size: {selectedSize}</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`w-14 h-12 flex items-center justify-center text-sm rounded-md border ${
                      selectedSize === size
                        ? 'bg-black text-white'
                        : 'bg-white text-gray-800 border-gray-300'
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Quantity selection */}
            <div className="mb-8">
              <h3 className="font-medium mb-2">Quantity:</h3>
              <div className="flex items-center">
                <button
                  className="w-10 h-10 rounded-l border border-gray-300 flex items-center justify-center"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >
                  -
                </button>
                <div className="w-14 h-10 border-t border-b border-gray-300 flex items-center justify-center">
                  {quantity}
                </div>
                <button
                  className="w-10 h-10 rounded-r border border-gray-300 flex items-center justify-center"
                  onClick={() => setQuantity(q => q + 1)}
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Add to cart button */}
            <Button
              className="w-full py-3 text-lg"
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor}
            >
              Add to Cart
            </Button>
            
            {/* Brand info */}
            <div className="mt-8 pt-6 border-t">
              <p className="text-gray-600">
                <span className="font-medium">Brand:</span> {product.brand}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Category:</span> {product.category}
              </p>
            </div>
          </div>
        </div>
        
        {/* Voice shopping tips */}
        <div className="mt-12 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Voice Shopping Tips</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Product Actions</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Select size medium" - Choose a product size</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"I want the black one" - Select a color</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Set quantity to 3" - Change quantity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Add to cart" - Add the product to your cart</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Navigation Commands</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Go to cart" - View your shopping cart</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show me all products" - View all products</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Take me home" - Go to the home page</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show [category] products" - Browse category</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductDetailPage;
