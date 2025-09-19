import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useVoice } from '../contexts/VoiceContext';
import MainLayout from '../components/layout/MainLayout';
import { Card, CardContent } from '../components/ui/card';

const CategoryPage: React.FC = () => {
  const { speak } = useVoice();

  useEffect(() => {
    // Provide voice guidance when the page loads
    setTimeout(() => {
      speak("Browse our fitness categories. Try saying: Show me yoga products, or Take me to the running gear.");
    }, 1000);
  }, [speak]);

  const categories = [
    {
      id: 'yoga',
      name: 'Yoga',
      description: 'High-quality mats, blocks, apparel and accessories for your yoga practice.',
      image: '/src/assets/images/yoga.jpg',
      bgColor: 'bg-purple-100',
    },
    {
      id: 'running',
      name: 'Running',
      description: 'Performance shoes, clothing and gear for runners of all levels.',
      image: '/src/assets/images/running.jpg',
      bgColor: 'bg-blue-100',
    },
    {
      id: 'gym',
      name: 'Gym',
      description: 'Equipment, apparel and accessories for strength training and workouts.',
      image: '/src/assets/images/gym.jpg',
      bgColor: 'bg-red-100',
    }
  ];

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Shop by Category</h1>
        <p className="text-gray-600 mb-8">
          Browse our premium selection of fitness apparel and equipment
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.id} to={`/categories/${category.id}`}>
              <Card className="h-full transition-transform hover:scale-[1.02]">
                <div className={`h-48 ${category.bgColor} flex items-center justify-center`}>
                  <span className="text-3xl font-bold">{category.name}</span>
                </div>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-2">{category.name} Collection</h2>
                  <p className="text-gray-600">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Voice Shopping Tips</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Category Navigation</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show me yoga products" - Browse yoga category</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Take me to running gear" - Browse running category</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show gym equipment" - Browse gym category</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">General Navigation</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Show me all products" - Browse entire catalog</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Go to my cart" - View shopping cart</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>"Take me home" - Return to home page</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/products" className="text-blue-600 hover:underline font-medium">
            View All Products →
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};

export default CategoryPage;
