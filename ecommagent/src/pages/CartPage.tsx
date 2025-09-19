import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useVoice } from '../contexts/VoiceContext';
import MainLayout from '../components/layout/MainLayout';
import { Button } from '../components/ui/button';
import { Trash2, ChevronLeft } from 'lucide-react';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();
  const { speak } = useVoice();
  const navigate = useNavigate();
  
  // Provide voice guidance
  useEffect(() => {
    setTimeout(() => {
      if (cart.length === 0) {
        speak("Your cart is empty. Try adding some products before checking out.");
      } else {
        speak(`You have ${totalItems} ${totalItems === 1 ? 'item' : 'items'} in your cart. The total is ${totalPrice.toFixed(2)} dollars.`);
      }
    }, 1000);
  }, [cart.length, totalItems, totalPrice, speak]);
  
  // Format price
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };
  
  // Handle quantity change
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };
  
  // Handle proceed to checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      speak("Your cart is empty. Please add products before checking out.");
    } else {
      navigate('/checkout');
    }
  };
  
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
        
        {cart.length === 0 ? (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added any products to your cart yet.</p>
            <Link to="/products">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart items */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 text-gray-700">
                    <tr>
                      <th className="py-3 px-4 text-left">Product</th>
                      <th className="py-3 px-4 text-center">Quantity</th>
                      <th className="py-3 px-4 text-right">Price</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {cart.map(item => (
                      <tr key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`}>
                        <td className="py-4 px-4">
                          <div className="flex items-center">
                            <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center mr-4">
                              <span className="text-gray-400 text-xs">[Image]</span>
                            </div>
                            <div>
                              <h3 className="font-medium">{item.product.name}</h3>
                              <div className="text-sm text-gray-600">
                                <span className="mr-2">Size: {item.selectedSize}</span>
                                <span>Color: {item.selectedColor}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-center">
                            <button
                              className="w-8 h-8 rounded-l border border-gray-300 flex items-center justify-center"
                              onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                            >
                              -
                            </button>
                            <div className="w-10 h-8 border-t border-b border-gray-300 flex items-center justify-center">
                              {item.quantity}
                            </div>
                            <button
                              className="w-8 h-8 rounded-r border border-gray-300 flex items-center justify-center"
                              onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-medium">
                          {formatPrice(item.product.price * item.quantity)}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            className="text-gray-500 hover:text-red-500 transition"
                            onClick={() => removeFromCart(item.productId)}
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6">
                <Link to="/products" className="inline-flex items-center text-blue-600 hover:underline">
                  <ChevronLeft size={16} />
                  <span className="ml-1">Continue Shopping</span>
                </Link>
              </div>
            </div>
            
            {/* Order summary */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg border p-6">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span>{formatPrice(totalPrice * 0.1)}</span>
                  </div>
                </div>
                
                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(totalPrice * 1.1)}</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full py-3 text-lg"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>
              </div>
              
              {/* Voice shopping tips */}
              <div className="mt-6 p-4 bg-gray-100 rounded-lg">
                <h3 className="font-medium mb-2">Voice Shopping Tips</h3>
                <ul className="space-y-1 text-sm">
                  <li>"Update quantity to 2" - Change item quantity</li>
                  <li>"Remove [product name]" - Delete an item</li>
                  <li>"Go to checkout" - Proceed to payment</li>
                  <li>"Continue shopping" - Return to products page</li>
                  <li>"Go to home" - Navigate to home page</li>
                  <li>"Show yoga products" - View yoga category</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default CartPage;
