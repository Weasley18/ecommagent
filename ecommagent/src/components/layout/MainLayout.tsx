import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Home, Grid, ShoppingBag, Mic } from 'lucide-react';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-900 text-white py-4 shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold flex items-center">
            <Mic className="w-7 h-7 mr-2 text-blue-300" />
            <span className="text-blue-300 font-extrabold">Nova</span>
            <span className="font-light">Fit</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/categories" className="hover:text-blue-300 transition">Categories</Link>
            <Link to="/products" className="hover:text-blue-300 transition">All Products</Link>
            <Link to="/cart" className="hover:text-blue-300 transition flex items-center">
              <ShoppingCart className="h-5 w-5 mr-1" />
              Cart
            </Link>
          </nav>
          
          {/* Mobile Navigation Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-indigo-800 shadow-xl absolute top-full left-0 right-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-3">
                <Link to="/" className="flex items-center p-2 hover:bg-indigo-700 rounded-md">
                  <Home className="w-5 h-5 mr-3" />
                  <span>Home</span>
                </Link>
                <Link to="/categories" className="flex items-center p-2 hover:bg-indigo-700 rounded-md">
                  <Grid className="w-5 h-5 mr-3" />
                  <span>Categories</span>
                </Link>
                <Link to="/products" className="flex items-center p-2 hover:bg-indigo-700 rounded-md">
                  <ShoppingBag className="w-5 h-5 mr-3" />
                  <span>All Products</span>
                </Link>
                <Link to="/cart" className="flex items-center p-2 hover:bg-indigo-700 rounded-md">
                  <ShoppingCart className="w-5 h-5 mr-3" />
                  <span>Cart</span>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      
      <footer className="bg-gray-100 py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <Mic className="w-7 h-7 mr-2 text-indigo-600" />
                <span className="text-2xl font-bold text-indigo-600">NovaFit</span>
              </div>
              <p className="text-gray-600 mb-6 max-w-md">
                Experience the future of fitness shopping with our voice-activated assistant. Premium gym and fitness apparel for your active lifestyle.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Shop</h4>
              <ul className="space-y-2">
                <li><Link to="/categories/yoga" className="text-gray-600 hover:text-indigo-600 transition-colors">Yoga</Link></li>
                <li><Link to="/categories/running" className="text-gray-600 hover:text-indigo-600 transition-colors">Running</Link></li>
                <li><Link to="/categories/gym" className="text-gray-600 hover:text-indigo-600 transition-colors">Gym</Link></li>
                <li><Link to="/products" className="text-gray-600 hover:text-indigo-600 transition-colors">All Products</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2">
                <li><Link to="/faq" className="text-gray-600 hover:text-indigo-600 transition-colors">FAQ</Link></li>
                <li><Link to="/contact" className="text-gray-600 hover:text-indigo-600 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="text-sm text-gray-500 text-center">&copy; {new Date().getFullYear()} NovaFit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;