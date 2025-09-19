import React from 'react';
import { useSweets } from '../hooks/useSweets';
import SweetCard from '../components/SweetCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import type { Sweet } from '../types';

const Dashboard: React.FC = () => {
  const { sweets, loading, error, searchSweets, purchaseSweet, fetchSweets } = useSweets();

  const handleSearch = (query: string, category?: string, minPrice?: number, maxPrice?: number) => {
    if (query || category || minPrice || maxPrice) {
      searchSweets(query, category, minPrice, maxPrice);
    } else {
      fetchSweets();
    }
  };

  const handlePurchase = async (id: string, quantity: number) => {
    await purchaseSweet(id, quantity);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading sweets..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <ErrorMessage message={error} onRetry={fetchSweets} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sweet Shop Dashboard</h1>
        <p className="text-gray-600">Browse and purchase your favorite sweets</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      {sweets.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No sweets found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sweets.map((sweet) => (
            <SweetCard
              key={sweet.id}
              sweet={sweet}
              onPurchase={handlePurchase}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;