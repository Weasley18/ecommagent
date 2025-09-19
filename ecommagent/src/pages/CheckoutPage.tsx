import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';
import { useVoice } from '../contexts/VoiceContext';
import MainLayout from '../components/layout/MainLayout';
import { Button } from '../components/ui/button';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const { userInfo, updateUserInfo } = useUser();
  const { speak } = useVoice();

  // Form states
  const [formData, setFormData] = useState({
    name: userInfo?.name || '',
    email: userInfo?.email || '',
    street: userInfo?.address?.street || '',
    city: userInfo?.address?.city || '',
    state: userInfo?.address?.state || '',
    zipCode: userInfo?.address?.zipCode || '',
    country: userInfo?.address?.country || 'United States',
    cardType: userInfo?.paymentInfo?.cardType || '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      speak("Your cart is empty. Let's go back to shopping.");
      navigate('/products');
    } else {
      // Provide voice guidance
      setTimeout(() => {
        speak("You're at the checkout page. Please fill in your shipping and payment information, or use voice commands like 'my name is John Doe'.");
      }, 1000);
    }
  }, [cart.length, navigate, speak]);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.street) newErrors.street = 'Street address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required';
    if (!formData.cardType) newErrors.cardType = 'Card type is required';
    if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
    if (!formData.cardExpiry) newErrors.cardExpiry = 'Expiration date is required';
    if (!formData.cardCvv) newErrors.cardCvv = 'Security code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      speak("Please fill in all required fields.");
      return;
    }
    
    setIsProcessing(true);
    
    // Save user info
    updateUserInfo({
      name: formData.name,
      email: formData.email,
      address: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country
      },
      paymentInfo: {
        cardType: formData.cardType,
        lastFourDigits: formData.cardNumber.slice(-4)
      }
    });
    
    // Simulate processing
    setTimeout(() => {
      speak("Your order has been placed successfully! Thank you for shopping with us.");
      clearCart();
      navigate('/confirmation');
    }, 2000);
  };

  // Format price
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit}>
              {/* Contact Information */}
              <div className="bg-white rounded-lg border p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="name">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className={`w-full px-3 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`w-full px-3 py-2 border rounded-md ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>
              
              {/* Shipping Address */}
              <div className="bg-white rounded-lg border p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="street">
                      Street Address
                    </label>
                    <input
                      type="text"
                      id="street"
                      name="street"
                      className={`w-full px-3 py-2 border rounded-md ${errors.street ? 'border-red-500' : 'border-gray-300'}`}
                      value={formData.street}
                      onChange={handleChange}
                    />
                    {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street}</p>}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="city">
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        className={`w-full px-3 py-2 border rounded-md ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                        value={formData.city}
                        onChange={handleChange}
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="state">
                        State
                      </label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        className={`w-full px-3 py-2 border rounded-md ${errors.state ? 'border-red-500' : 'border-gray-300'}`}
                        value={formData.state}
                        onChange={handleChange}
                      />
                      {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="zipCode">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        className={`w-full px-3 py-2 border rounded-md ${errors.zipCode ? 'border-red-500' : 'border-gray-300'}`}
                        value={formData.zipCode}
                        onChange={handleChange}
                      />
                      {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="country">
                      Country
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.country}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              
              {/* Payment Information */}
              <div className="bg-white rounded-lg border p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Payment Information</h2>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    Card Type
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['Visa', 'MasterCard', 'Amex', 'Discover'].map(card => (
                      <div key={card} className="flex items-center">
                        <input
                          type="radio"
                          id={card}
                          name="cardType"
                          value={card}
                          checked={formData.cardType === card}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        <label htmlFor={card}>{card}</label>
                      </div>
                    ))}
                  </div>
                  {errors.cardType && <p className="text-red-500 text-xs mt-1">{errors.cardType}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="cardNumber">
                      Card Number
                    </label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      placeholder="•••• •••• •••• ••••"
                      className={`w-full px-3 py-2 border rounded-md ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'}`}
                      value={formData.cardNumber}
                      onChange={handleChange}
                    />
                    {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="cardExpiry">
                        Expiration
                      </label>
                      <input
                        type="text"
                        id="cardExpiry"
                        name="cardExpiry"
                        placeholder="MM/YY"
                        className={`w-full px-3 py-2 border rounded-md ${errors.cardExpiry ? 'border-red-500' : 'border-gray-300'}`}
                        value={formData.cardExpiry}
                        onChange={handleChange}
                      />
                      {errors.cardExpiry && <p className="text-red-500 text-xs mt-1">{errors.cardExpiry}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="cardCvv">
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cardCvv"
                        name="cardCvv"
                        placeholder="•••"
                        className={`w-full px-3 py-2 border rounded-md ${errors.cardCvv ? 'border-red-500' : 'border-gray-300'}`}
                        value={formData.cardCvv}
                        onChange={handleChange}
                      />
                      {errors.cardCvv && <p className="text-red-500 text-xs mt-1">{errors.cardCvv}</p>}
                    </div>
                  </div>
                </div>
              </div>
              
              <Button
                type="submit"
                className="w-full py-3 text-lg"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Complete Purchase'}
              </Button>
            </form>
          </div>
          
          {/* Order summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg border p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              
              <div className="mb-4">
                {cart.map(item => (
                  <div key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`} className="flex justify-between mb-2">
                    <div>
                      <span className="font-medium">{item.product.name}</span>
                      <div className="text-sm text-gray-600">
                        {item.quantity} x {formatPrice(item.product.price)}
                      </div>
                    </div>
                    <span className="font-medium">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              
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
              
              {/* Voice shopping tips */}
              <div className="p-4 bg-gray-100 rounded-lg">
                <h3 className="font-medium mb-2">Voice Command Examples</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-gray-500 mb-1">Checkout Info</h4>
                    <ul className="space-y-1 text-sm">
                      <li>"My name is John Doe"</li>
                      <li>"My email is john@example.com"</li>
                      <li>"I live at 123 Main Street"</li>
                      <li>"My city is New York"</li>
                      <li>"Complete my purchase"</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-gray-500 mb-1">Navigation</h4>
                    <ul className="space-y-1 text-sm">
                      <li>"Return to cart" - Go back to your cart</li>
                      <li>"Go to home page" - Return to main page</li>
                      <li>"Cancel checkout" - Cancel the checkout process</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CheckoutPage;
