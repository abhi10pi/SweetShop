import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBagIcon, StarIcon, HeartIcon } from '@heroicons/react/24/solid';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: ShoppingBagIcon,
      title: 'Wide Selection',
      description: 'Choose from hundreds of delicious sweets and candies'
    },
    {
      icon: StarIcon,
      title: 'Premium Quality',
      description: 'Only the finest ingredients in all our products'
    },
    {
      icon: HeartIcon,
      title: 'Made with Love',
      description: 'Each sweet is crafted with care and attention to detail'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Sweet Shop
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Your one-stop destination for the sweetest treats
            </p>
            <div className="space-x-4">
              {isAuthenticated ? (
                <Link to="/dashboard" className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                  Browse Sweets
                </Link>
              ) : (
                <>
                  <Link to="/register" className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                    Get Started
                  </Link>
                  <Link to="/login" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Sweet Shop?
            </h2>
            <p className="text-xl text-gray-600">
              We're committed to bringing you the best sweet experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <feature.icon className="h-16 w-16 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to satisfy your sweet tooth?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of happy customers who trust Sweet Shop for their candy needs
          </p>
          {!isAuthenticated && (
            <Link to="/register" className="btn-primary text-lg py-3 px-8">
              Start Shopping Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;