import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { useVoice } from '../contexts/VoiceContext';
import MainLayout from '../components/layout/MainLayout';
import { Button } from '../components/ui/button';
import { CheckCircle } from 'lucide-react';

const ConfirmationPage: React.FC = () => {
  const { userInfo } = useUser();
  const { speak } = useVoice();
  
  // Generate random order number
  const orderNumber = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
  
  // Estimated delivery date (7 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);
  
  const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  
  // Provide voice confirmation
  useEffect(() => {
    setTimeout(() => {
      speak(`Thank you for your order! Your order number is ${orderNumber.replace('-', ' dash ')}. Your items will be delivered by ${formattedDeliveryDate}.`);
    }, 1000);
  }, [orderNumber, formattedDeliveryDate, speak]);
  
  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>
        
        <h1 className="text-3xl font-bold mb-3">Order Confirmed!</h1>
        <p className="text-gray-600 text-lg mb-8">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
        
        <div className="bg-white border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-left">
              <h2 className="font-semibold text-lg mb-2">Order Details</h2>
              <p className="text-gray-600 mb-1">Order Number: <span className="font-medium">{orderNumber}</span></p>
              <p className="text-gray-600">Date: <span className="font-medium">{new Date().toLocaleDateString()}</span></p>
            </div>
            
            <div className="text-left md:text-right">
              <h2 className="font-semibold text-lg mb-2">Estimated Delivery</h2>
              <p className="text-gray-600 mb-1">{formattedDeliveryDate}</p>
              <p className="text-gray-600">Via Standard Shipping</p>
            </div>
          </div>
        </div>
        
        {userInfo && (
          <div className="bg-white border rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-left">
                <h2 className="font-semibold text-lg mb-2">Shipping Address</h2>
                <p className="text-gray-600 mb-1">{userInfo.name}</p>
                <p className="text-gray-600 mb-1">{userInfo.address?.street}</p>
                <p className="text-gray-600 mb-1">
                  {userInfo.address?.city}, {userInfo.address?.state} {userInfo.address?.zipCode}
                </p>
                <p className="text-gray-600">{userInfo.address?.country}</p>
              </div>
              
              <div className="text-left md:text-right">
                <h2 className="font-semibold text-lg mb-2">Contact Information</h2>
                <p className="text-gray-600 mb-1">{userInfo.name}</p>
                <p className="text-gray-600">{userInfo.email}</p>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link to="/">
            <Button variant="outline" size="lg">
              Return to Home
            </Button>
          </Link>
          <Link to="/products">
            <Button size="lg">
              Continue Shopping
            </Button>
          </Link>
        </div>
        
        {/* Voice tips */}
        <div className="mt-12 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Voice Commands</h2>
          <p className="text-gray-600 mb-4">
            Try saying one of these commands to continue:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto text-left">
            <div>
              <h3 className="font-medium text-sm uppercase text-gray-500 mb-2">Continue Shopping</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Take me home" - Return to the home page</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Continue shopping" - Browse more products</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show me yoga products" - Browse by category</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-sm uppercase text-gray-500 mb-2">Other Options</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"View my order" - See order details again</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Go to my cart" - Check your cart</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Help" - Get assistance with voice commands</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ConfirmationPage;
