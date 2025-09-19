import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useVoice } from './VoiceContext';
import { useProducts } from './ProductContext';
import { useCart } from './CartContext';
import { useUser } from './UserContext';
import { mockProcessVoiceCommand } from '../lib/geminiService';
import { AIResponse } from '../types';

interface AIContextType {
  isProcessing: boolean;
  lastResponse: AIResponse | null;
  currentPage: string;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

interface AIProviderProps {
  children: ReactNode;
}

// Default AI response if something fails
const defaultAIResponse: AIResponse = {
  intent: 'unknown',
  entities: {},
  response: 'I\'m having trouble understanding. Could you try again?'
};

export const AIProvider: React.FC<AIProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { transcript, speak, isListening } = useVoice();
  const { updateFilters, resetFilters, getProductById } = useProducts();
  const { addToCart, removeFromCart, updateQuantity } = useCart();
  const { updateUserInfo } = useUser();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastResponse, setLastResponse] = useState<AIResponse | null>(null);
  const [currentPage, setCurrentPage] = useState('home');
  
  // Update current page based on location
  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') {
      setCurrentPage('home');
    } else if (path === '/categories') {
      setCurrentPage('categories');
    } else if (path.includes('/products')) {
      setCurrentPage('products');
    } else if (path.includes('/product/')) {
      setCurrentPage('product-detail');
    } else if (path === '/cart') {
      setCurrentPage('cart');
    } else if (path === '/checkout') {
      setCurrentPage('checkout');
    } else if (path === '/confirmation') {
      setCurrentPage('confirmation');
    }
  }, [location]);
  
  // Process transcript when it changes
  useEffect(() => {
    const processTranscript = async () => {
      if (transcript && !isProcessing) {
        setIsProcessing(true);
        
        try {
          // Use mock function for now (replace with actual API call in production)
          const response = await mockProcessVoiceCommand(transcript, currentPage);
          setLastResponse(response);
          
          // Speak the response
          speak(response.response);
          
          // Handle the intent
          handleIntent(response);
        } catch (error) {
          console.error('Error processing transcript:', error);
          // Use default response if there's an error
          setLastResponse(defaultAIResponse);
          speak(defaultAIResponse.response);
        } finally {
          setIsProcessing(false);
        }
      }
    };
    
    // Only process if we have a transcript and we're still listening
    if (transcript && isListening) {
      processTranscript();
    }
  }, [transcript, isListening, isProcessing, currentPage, speak]);
  
  // Handle the AI response based on intent
  const handleIntent = (response: AIResponse) => {
    if (!response || !response.intent) return;
    
    const { intent, entities } = response;
    
    try {
      switch (intent) {
        case 'navigate':
          handleNavigationIntent(entities);
          break;
          
        case 'filter':
          handleFilterIntent(entities);
          break;
          
        case 'product_action':
          handleProductActionIntent(entities);
          break;
          
        case 'cart_action':
          handleCartActionIntent(entities);
          break;
          
        case 'user_info':
          handleUserInfoIntent(entities);
          break;
          
        case 'checkout':
          navigate('/checkout');
          break;
          
        default:
          // Unknown intent, no action needed
          break;
      }
    } catch (error) {
      console.error('Error handling intent:', error);
    }
  };
  
  // Handle navigation intents
  const handleNavigationIntent = (entities: any) => {
    if (!entities) return;
    
    const { page, category } = entities;
    
    try {
      if (page === 'home') {
        navigate('/');
      } else if (page === 'categories') {
        navigate('/categories');
      } else if (page === 'products' || page === 'category') {
        if (category) {
          navigate(`/categories/${category}`);
        } else {
          navigate('/products');
        }
      } else if (page === 'cart') {
        navigate('/cart');
      } else if (page === 'checkout') {
        navigate('/checkout');
      } else if (page === 'product' && entities.product) {
        navigate(`/product/${entities.product}`);
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };
  
  // Handle filter intents
  const handleFilterIntent = (entities: any) => {
    if (!entities) return;
    
    try {
      if (entities.action === 'clear') {
        resetFilters();
        return;
      }
      
      const filters: any = {};
      
      if (entities.color) {
        filters.colors = [entities.color];
      }
      
      if (entities.size) {
        filters.sizes = [entities.size];
      }
      
      if (entities.brand) {
        filters.brands = [entities.brand];
      }
      
      if (entities.minPrice || entities.maxPrice) {
        filters.priceRange = [
          entities.minPrice || 0,
          entities.maxPrice || 1000
        ];
      }
      
      if (entities.category) {
        filters.category = entities.category;
      }
      
      if (entities.search) {
        filters.search = entities.search;
      }
      
      if (Object.keys(filters).length > 0) {
        updateFilters(filters);
      }
    } catch (error) {
      console.error('Filter error:', error);
    }
  };
  
  // Handle product action intents
  const handleProductActionIntent = (entities: any) => {
    if (!entities) return;
    
    try {
      const { productId, action } = entities;
      
      if (action === 'view' && productId) {
        navigate(`/product/${productId}`);
      }
    } catch (error) {
      console.error('Product action error:', error);
    }
  };
  
  // Handle cart action intents
  const handleCartActionIntent = (entities: any) => {
    if (!entities) return;
    
    try {
      const { action, productId, quantity, size, color } = entities;
      
      if (action === 'add' && productId) {
        const product = getProductById(productId);
        if (product) {
          addToCart(
            product,
            quantity || 1,
            size || product.sizes[0],
            color || product.colors[0]
          );
        }
      } else if (action === 'remove' && productId) {
        removeFromCart(productId);
      } else if (action === 'update' && productId && quantity) {
        updateQuantity(productId, quantity);
      }
    } catch (error) {
      console.error('Cart action error:', error);
    }
  };
  
  // Handle user info intents
  const handleUserInfoIntent = (entities: any) => {
    if (!entities) return;
    
    try {
      const userUpdates: any = {};
      
      if (entities.name) userUpdates.name = entities.name;
      if (entities.email) userUpdates.email = entities.email;
      
      if (entities.street || entities.city || entities.state || entities.zipCode || entities.country) {
        userUpdates.address = {
          street: entities.street || '',
          city: entities.city || '',
          state: entities.state || '',
          zipCode: entities.zipCode || '',
          country: entities.country || ''
        };
      }
      
      if (entities.cardType || entities.cardNumber) {
        userUpdates.paymentInfo = {
          cardType: entities.cardType || '',
          lastFourDigits: entities.cardNumber ? entities.cardNumber.slice(-4) : ''
        };
      }
      
      if (Object.keys(userUpdates).length > 0) {
        updateUserInfo(userUpdates);
      }
    } catch (error) {
      console.error('User info error:', error);
    }
  };
  
  return (
    <AIContext.Provider
      value={{
        isProcessing,
        lastResponse,
        currentPage
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = (): AIContextType => {
  const context = useContext(AIContext);
  if (context === undefined) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};