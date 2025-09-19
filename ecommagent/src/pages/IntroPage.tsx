import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useVoice } from '../contexts/VoiceContext';
import { useUser } from '../contexts/UserContext';
import { ShoppingBag, Mic, ArrowRight } from 'lucide-react';

const IntroPage: React.FC = () => {
  const { speak } = useVoice();
  const { userInfo, isReturningUser } = useUser();

  // Welcome returning users by name
  useEffect(() => {
    if (isReturningUser && userInfo?.name) {
      setTimeout(() => {
        speak(`Welcome back, ${userInfo.name}! Ready to continue shopping?`);
      }, 1000);
    }
  }, [isReturningUser, userInfo, speak]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero section */}
      <section className="bg-indigo-900 text-white pt-24 pb-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 mb-10 md:mb-0">
              {isReturningUser && userInfo?.name ? (
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Welcome back, <span className="text-blue-300">{userInfo.name}!</span>
                </h1>
              ) : (
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Shop with your voice using <span className="text-blue-300">Nova</span>
                </h1>
              )}
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Experience a new way to shop for premium fitness apparel with our AI-powered voice assistant that understands your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/categories" className="group">
                  <button className="bg-white text-indigo-900 hover:bg-blue-50 px-8 py-6 rounded-xl font-semibold text-lg w-full sm:w-auto flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <ShoppingBag className="w-5 h-5" />
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </Link>
                <button 
                  className="bg-transparent border-2 border-white hover:bg-white/10 px-8 py-6 rounded-xl font-semibold text-lg w-full sm:w-auto flex items-center justify-center gap-2 transition-all duration-300"
                  onClick={() => speak("Try saying: Show me yoga products, or Take me to the running category.")}
                >
                  <Mic className="w-5 h-5" />
                  <span>Voice Commands</span>
                </button>
              </div>
            </div>
            
            <div className="md:w-1/2">
              <div className="bg-indigo-800/50 backdrop-blur-md rounded-2xl p-8 text-center border border-indigo-700/50 shadow-2xl">
                <div className="w-24 h-24 bg-indigo-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <Mic className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Meet Nova</h3>
                <p className="text-blue-100 mb-6 leading-relaxed">
                  Your AI shopping assistant that helps you browse, filter, and purchase products using just your voice.
                </p>
                <div className="bg-indigo-800/50 rounded-xl p-5">
                  <p className="mb-3 font-medium text-blue-200">Try saying:</p>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <h4 className="font-medium text-sm text-blue-300 mb-1">Navigation</h4>
                      <ul className="space-y-1 text-left ml-1">
                        <li className="flex items-center gap-2">
                          <span>•</span>
                          <span>"Show me yoga products"</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span>•</span>
                          <span>"Go to my cart"</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span>•</span>
                          <span>"Take me to categories"</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-blue-300 mb-1">Shopping</h4>
                      <ul className="space-y-1 text-left ml-1">
                        <li className="flex items-center gap-2">
                          <span>•</span>
                          <span>"Filter by size medium"</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span>•</span>
                          <span>"Add this to my cart"</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span>•</span>
                          <span>"Checkout now"</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured categories */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our premium selection of fitness apparel and equipment for your active lifestyle
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/categories/yoga" className="group">
              <div className="bg-purple-50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="h-64 bg-purple-100 flex items-end justify-center p-6">
                  <div className="bg-white/80 backdrop-blur-sm w-full py-4 px-6 rounded-lg text-center">
                    <span className="text-2xl font-bold text-purple-800">Yoga</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-2 text-purple-800">Yoga Equipment</h3>
                  <p className="text-gray-600">Mats, blocks, apparel and more for your practice.</p>
                </div>
              </div>
            </Link>
            
            <Link to="/categories/running" className="group">
              <div className="bg-blue-50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="h-64 bg-blue-100 flex items-end justify-center p-6">
                  <div className="bg-white/80 backdrop-blur-sm w-full py-4 px-6 rounded-lg text-center">
                    <span className="text-2xl font-bold text-blue-800">Running</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-2 text-blue-800">Running Gear</h3>
                  <p className="text-gray-600">High-performance shoes, clothing and accessories.</p>
                </div>
              </div>
            </Link>
            
            <Link to="/categories/gym" className="group">
              <div className="bg-red-50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="h-64 bg-red-100 flex items-end justify-center p-6">
                  <div className="bg-white/80 backdrop-blur-sm w-full py-4 px-6 rounded-lg text-center">
                    <span className="text-2xl font-bold text-red-800">Gym</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-2 text-red-800">Gym Essentials</h3>
                  <p className="text-gray-600">Everything you need for strength training and more.</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Voice assistant info */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How to Use Voice Shopping</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nova makes shopping hands-free and effortless. Here's how to get started.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <span className="text-white font-bold text-2xl">1</span>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Click the Mic Icon</h3>
              <p className="text-gray-600 leading-relaxed">
                Find the microphone button in the bottom right corner of any page and click it to activate Nova's voice mode.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <span className="text-white font-bold text-2xl">2</span>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Speak Your Command</h3>
              <p className="text-gray-600 leading-relaxed">
                Ask to see products, apply filters, add items to your cart, or navigate to different sections of the site.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <span className="text-white font-bold text-2xl">3</span>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Complete Your Purchase</h3>
              <p className="text-gray-600 leading-relaxed">
                Use voice commands to check out, fill in your details, and finalize your order without touching a button.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IntroPage;