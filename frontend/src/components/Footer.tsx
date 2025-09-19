import React from 'react';
import { HeartIcon } from '@heroicons/react/24/solid';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Sweet Shop</h3>
            <p className="text-gray-300">
              Your one-stop destination for the sweetest treats and candies.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/dashboard" className="hover:text-white">Browse Sweets</a></li>
              <li><a href="/login" className="hover:text-white">Login</a></li>
              <li><a href="/register" className="hover:text-white">Register</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="text-gray-300 space-y-2">
              <p>Email: info@sweetshop.com</p>
              <p>Phone: (555) 123-4567</p>
              <p>Address: 123 Sweet Street, Candy City</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <HeartIcon className="h-4 w-4 text-red-500" />
            <span>by Sweet Shop Team</span>
          </p>
          <p className="mt-2">&copy; 2024 Sweet Shop Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;