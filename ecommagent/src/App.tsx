import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import './index.css';

// Mock product data
const products = [
  {
    id: 'yoga-mat-premium',
    name: 'Premium Yoga Mat',
    category: 'yoga',
    price: 49.99,
    description: 'High-quality yoga mat with excellent grip and cushioning. Perfect for all types of yoga practices.'
  },
  {
    id: 'running-shoes-pro',
    name: 'Pro Running Shoes',
    category: 'running',
    price: 89.99,
    description: 'Professional running shoes with advanced cushioning and support for long-distance runs.'
  },
  {
    id: 'gym-dumbbells',
    name: 'Adjustable Dumbbells',
    category: 'gym',
    price: 149.99,
    description: 'Versatile adjustable dumbbells for all your strength training needs.'
  },
  {
    id: 'gym-resistance-bands',
    name: 'Resistance Bands Set',
    category: 'gym',
    price: 29.99,
    description: 'Complete set of resistance bands for home workouts and strength training.'
  },
  {
    id: 'gym-kettlebell',
    name: 'Cast Iron Kettlebell',
    category: 'gym',
    price: 59.99,
    description: 'Premium cast iron kettlebell for diverse strength and cardio workouts.'
  }
];

// Main App Component
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

// App Content with Routes
function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [showTranscript, setShowTranscript] = useState(false);
  
  // Function to handle voice recognition
  const toggleListening = () => {
    if (!isListening) {
      startListening();
    } else {
      stopListening();
    }
  };
  
  // Start the speech recognition
  const startListening = () => {
    setIsListening(true);
    setTranscript('');
    
    // Check if browser supports speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        console.log('Voice recognition started');
      };
      
      recognition.onresult = (event) => {
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          }
        }
        
        if (finalTranscript) {
          setTranscript(finalTranscript.trim());
          setShowTranscript(true);
          setTimeout(() => {
            setShowTranscript(false);
          }, 5000);
          
          // Process voice command
          processVoiceCommand(finalTranscript);
        }
      };
      
      recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        console.log('Voice recognition ended');
        setIsListening(false);
      };
      
      try {
        recognition.start();
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
      
      // Store recognition instance in window to access it later
      window.recognition = recognition;
    } else {
      alert('Your browser does not support speech recognition');
      setIsListening(false);
    }
  };
  
  // Stop the speech recognition
  const stopListening = () => {
    setIsListening(false);
    if (window.recognition) {
      window.recognition.stop();
    }
  };
  
  // Process voice commands
  const processVoiceCommand = (command) => {
    const commandLower = command.toLowerCase().trim();
    
    console.log('Processing command:', commandLower);
    
    // Navigation commands
    if (commandLower.includes('go to home') || commandLower === 'home') {
      speak("Going to home page");
      navigate('/');
    } 
    // Category commands
    else if (commandLower.includes('show yoga') || commandLower.includes('yoga products')) {
      speak("Here are yoga products");
      navigate('/categories/yoga');
    } 
    else if (commandLower.includes('show running') || commandLower.includes('running products') || commandLower.includes('running gear')) {
      speak("Here are running products");
      navigate('/categories/running');
    } 
    else if (commandLower.includes('show gym') || commandLower.includes('gym products')) {
      speak("Here are gym products");
      navigate('/categories/gym');
    }
    else if (commandLower.includes('show all products') || commandLower.includes('all products')) {
      speak("Showing all products");
      navigate('/products');
    }
    // Product commands - this requires more sophisticated logic in a real app
    else if (commandLower.includes('show me') || commandLower.includes('open')) {
      // Check if the command mentions any specific product
      let foundProduct = null;
      
      for (const product of products) {
        if (commandLower.includes(product.name.toLowerCase()) || 
            commandLower.includes(product.id.toLowerCase())) {
          foundProduct = product;
          break;
        }
      }
      
      if (foundProduct) {
        speak(`Opening ${foundProduct.name}`);
        navigate(`/product/${foundProduct.id}`);
      } 
      else if (commandLower.includes('kettlebell') || commandLower.includes('kettle bell')) {
        speak("Opening Cast Iron Kettlebell");
        navigate(`/product/gym-kettlebell`);
      }
      else if (commandLower.includes('dumbbells')) {
        speak("Opening Adjustable Dumbbells");
        navigate(`/product/gym-dumbbells`);
      }
      else if (commandLower.includes('resistance') || commandLower.includes('bands')) {
        speak("Opening Resistance Bands Set");
        navigate(`/product/gym-resistance-bands`);
      }
      else if (commandLower.includes('yoga mat')) {
        speak("Opening Premium Yoga Mat");
        navigate(`/product/yoga-mat-premium`);
      }
      else if (commandLower.includes('running shoes') || commandLower.includes('shoes')) {
        speak("Opening Pro Running Shoes");
        navigate(`/product/running-shoes-pro`);
      }
    }
    // Cart commands
    else if (commandLower.includes('cart') || commandLower.includes('shopping cart')) {
      speak("Here's your shopping cart");
      navigate('/cart');
    } 
    // Help commands
    else if (commandLower.includes('help')) {
      speak("You can ask me to show products, go to categories, view your cart, or check out. For example, try saying 'Show me gym products' or 'Open resistance bands'.");
    } 
    else {
      speak("I heard you say: " + command + ". How can I help you with that?");
    }
  };
  
  // Speak text using speech synthesis
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      // Create a new utterance
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 1;
      utterance.pitch = 1;
      
      // Speak the utterance
      window.speechSynthesis.speak(utterance);
    } else {
      console.error("Browser doesn't support speech synthesis");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="header">
        <div className="container flex justify-between items-center">
          <Link to="/" className="header-logo">
            <span style={{ color: '#818cf8', marginRight: '8px' }}>Nova</span>Fit
          </Link>
          <nav className="header-nav">
            <Link to="/">Home</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/products">All Products</Link>
            <Link to="/cart">Cart</Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:category" element={<CategoryProductsPage />} />
          <Route path="/products" element={<AllProductsPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4" style={{ gap: '2rem' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <div className="header-logo" style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>
                NovaFit
              </div>
              <p>
                Experience the future of fitness shopping with our voice-activated assistant. 
                Premium gym and fitness apparel for your active lifestyle.
              </p>
            </div>
            
            <div>
              <h4>Shop</h4>
              <ul>
                <li><Link to="/categories/yoga">Yoga</Link></li>
                <li><Link to="/categories/running">Running</Link></li>
                <li><Link to="/categories/gym">Gym</Link></li>
                <li><Link to="/products">All Products</Link></li>
              </ul>
            </div>
            
      <div>
              <h4>Support</h4>
              <ul>
                <li><Link to="#">FAQ</Link></li>
                <li><Link to="#">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} NovaFit. All rights reserved.
          </div>
      </div>
      </footer>

      {/* Voice control button */}
      <div className="voice-control">
        <button 
          className={`voice-button ${isListening ? 'active' : ''}`} 
          onClick={toggleListening}
        >
          {isListening ? '🔴' : '🎤'}
        </button>

        {/* Transcript popup */}
        {showTranscript && transcript && (
          <div className="voice-transcript">
            <p>{transcript}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Home Page Component
function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div style={{ maxWidth: '600px' }}>
            <h1>Shop with your voice using Nova</h1>
            <p>Experience a new way to shop for premium fitness apparel with our AI-powered voice assistant.</p>
            <div className="flex" style={{ gap: '1rem', marginTop: '2rem' }}>
              <Link to="/products"><button className="btn-primary">Shop Now</button></Link>
              <button className="btn-secondary" onClick={() => alert("Try saying: Show me yoga products, or Show me gym equipment.")}>
                Voice Commands
              </button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Shop by Category</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '2rem' }}>
            <Link to="/categories/yoga" className="card">
              <div style={{ height: '200px', backgroundColor: '#f3e8ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Yoga</span>
              </div>
              <div className="card-body">
                <h3>Yoga Equipment</h3>
                <p>Mats, blocks, apparel and more for your practice.</p>
              </div>
            </Link>
            
            <Link to="/categories/running" className="card">
              <div style={{ height: '200px', backgroundColor: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Running</span>
              </div>
              <div className="card-body">
                <h3>Running Gear</h3>
                <p>High-performance shoes, clothing and accessories.</p>
              </div>
            </Link>
            
            <Link to="/categories/gym" className="card">
              <div style={{ height: '200px', backgroundColor: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Gym</span>
              </div>
              <div className="card-body">
                <h3>Gym Essentials</h3>
                <p>Everything you need for strength training and more.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0', backgroundColor: '#f9fafb' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>How to Use Voice Shopping</h2>
          <p style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto' }}>
            Nova makes shopping hands-free and effortless. Here's how to get started.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '2rem' }}>
            <div className="card">
              <div className="card-body">
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', backgroundColor: 'var(--color-primary)', color: 'white', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', fontWeight: 'bold' }}>
                  1
                </div>
                <h3>Click the Mic Icon</h3>
                <p>Find the microphone button in the bottom right corner of any page and click it to activate Nova's voice mode.</p>
              </div>
            </div>
            
            <div className="card">
              <div className="card-body">
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', backgroundColor: 'var(--color-primary)', color: 'white', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', fontWeight: 'bold' }}>
                  2
                </div>
                <h3>Speak Your Command</h3>
                <p>Try saying "Show me gym products" or "Open resistance bands" to navigate to specific pages.</p>
              </div>
            </div>
            
            <div className="card">
              <div className="card-body">
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', backgroundColor: 'var(--color-primary)', color: 'white', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', fontWeight: 'bold' }}>
                  3
                </div>
                <h3>Complete Your Purchase</h3>
                <p>Use voice commands to check out, fill in your details, and finalize your order without touching a button.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Categories Page Component
function CategoriesPage() {
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
      <div className="container">
        <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Product Categories</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '2rem' }}>
          <Link to="/categories/yoga" className="card">
            <div style={{ height: '200px', backgroundColor: '#f3e8ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Yoga</span>
            </div>
            <div className="card-body">
              <h3>Yoga Equipment</h3>
              <p>Mats, blocks, apparel and more for your practice.</p>
            </div>
          </Link>
          
          <Link to="/categories/running" className="card">
            <div style={{ height: '200px', backgroundColor: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Running</span>
            </div>
            <div className="card-body">
              <h3>Running Gear</h3>
              <p>High-performance shoes, clothing and accessories.</p>
            </div>
          </Link>
          
          <Link to="/categories/gym" className="card">
            <div style={{ height: '200px', backgroundColor: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Gym</span>
            </div>
            <div className="card-body">
              <h3>Gym Essentials</h3>
              <p>Everything you need for strength training and more.</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Category Products Page Component
function CategoryProductsPage() {
  const { category } = useLocation().pathname.split('/').pop();
  const filteredProducts = products.filter(product => 
    product.category === category
  );
  
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>{category?.charAt(0).toUpperCase() + category?.slice(1)} Products</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '2rem' }}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <Link key={product.id} to={`/product/${product.id}`} className="card">
                <div className="card-body">
                  <h3>{product.name}</h3>
                  <p style={{ fontWeight: 'bold', margin: '0.5rem 0' }}>${product.price.toFixed(2)}</p>
                  <p>{product.description}</p>
                </div>
              </Link>
            ))
          ) : (
            <p>No products found in this category.</p>
          )}
        </div>
      </div>
    </section>
  );
}

// All Products Page Component
function AllProductsPage() {
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>All Products</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '2rem' }}>
          {products.map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="card">
              <div className="card-body">
                <h3>{product.name}</h3>
                <p style={{ fontWeight: 'bold', margin: '0.5rem 0' }}>${product.price.toFixed(2)}</p>
                <p>{product.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Product Detail Page Component
function ProductDetailPage() {
  const { productId } = useLocation().pathname.split('/').pop();
  const product = products.find(p => p.id === productId);
  const navigate = useNavigate();
  
  if (!product) {
    return (
      <section style={{ padding: '4rem 0', backgroundColor: 'white', textAlign: 'center' }}>
        <div className="container">
          <h1>Product Not Found</h1>
          <p>Sorry, we couldn't find the product you're looking for.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      </section>
    );
  }
  
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h1 style={{ marginBottom: '1rem' }}>{product.name}</h1>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              ${product.price.toFixed(2)}
            </p>
            <p style={{ marginBottom: '2rem' }}>{product.description}</p>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-primary">Add to Cart</button>
              <button className="btn-secondary" onClick={() => navigate('/products')}>
                Back to Products
              </button>
            </div>
          </div>
          
          <div>
            <h2 style={{ marginBottom: '1rem' }}>Product Details</h2>
            <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '0.5rem' }}>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>ID:</strong> {product.id}</p>
            </div>
          </div>
          
          <div>
            <h2 style={{ marginBottom: '1rem' }}>Voice Command Tips</h2>
            <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '0.5rem' }}>
              <p>Try saying:</p>
              <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                <li>"Add to cart" - Add this product to your cart</li>
                <li>"Go back to products" - Return to product listing</li>
                <li>"Show me gym products" - View more products in this category</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Cart Page Component
function CartPage() {
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>Your Cart</h1>
        
        <div style={{ background: '#f9fafb', padding: '2rem', borderRadius: '0.5rem', textAlign: 'center' }}>
          <p>Your cart is currently empty.</p>
          <Link to="/products">
            <button className="btn-primary" style={{ marginTop: '1rem' }}>
              Start Shopping
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Add type definitions for Speech Recognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
    recognition: any;
  }
}

export default App;