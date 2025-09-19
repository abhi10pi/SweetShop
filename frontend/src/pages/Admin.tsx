import React, { useState } from 'react';
import { useSweets } from '../hooks/useSweets';
import { sweetAPI } from '../services/api';
import SweetCard from '../components/SweetCard';
import SweetModal from '../components/SweetModal';
import SearchBar from '../components/SearchBar';
import type { Sweet, CreateSweetData } from '../types';
import { PlusIcon } from '@heroicons/react/24/outline';

const Admin: React.FC = () => {
  const { sweets, loading, error, searchSweets, fetchSweets, deleteSweet, restockSweet } = useSweets();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [restockId, setRestockId] = useState('');
  const [restockQuantity, setRestockQuantity] = useState(0);

  const handleSearch = (query: string, category?: string, minPrice?: number, maxPrice?: number) => {
    if (query || category || minPrice || maxPrice) {
      searchSweets(query, category, minPrice, maxPrice);
    } else {
      fetchSweets();
    }
  };

  const handleCreateSweet = async (data: CreateSweetData) => {
    await sweetAPI.create(data);
    fetchSweets();
  };

  const handleUpdateSweet = async (data: CreateSweetData) => {
    if (editingSweet) {
      await sweetAPI.update(editingSweet.id, data);
      fetchSweets();
    }
  };

  const handleEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSweet(null);
  };

  const handleRestock = async (id: string, quantity: number) => {
    try {
      await restockSweet(id, quantity);
      alert('Restock successful!');
    } catch (error) {
      alert('Failed to restock sweet');
    }
  };

  const handlePurchase = async (id: string, quantity: number) => {
    // Admin can also purchase for testing
    try {
      await sweetAPI.purchase(id, quantity);
      fetchSweets();
      alert('Purchase successful!');
    } catch (error) {
      alert('Failed to purchase sweet');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
          <p className="mt-4 text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button onClick={fetchSweets} className="mt-4 btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600">Manage your sweet inventory</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add Sweet</span>
          </button>
        </div>

        {/* Quick Restock Section */}
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-4">Quick Restock</h3>
          <div className="flex space-x-4">
            <select
              value={restockId}
              onChange={(e) => setRestockId(e.target.value)}
              className="input-field flex-1"
            >
              <option value="">Select sweet to restock</option>
              {sweets.map(sweet => (
                <option key={sweet.id} value={sweet.id}>
                  {sweet.name} (Current: {sweet.quantity})
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={restockQuantity}
              onChange={(e) => setRestockQuantity(parseInt(e.target.value) || 0)}
              className="input-field w-32"
              placeholder="Qty"
            />
            <button
              onClick={() => {
                if (restockId && restockQuantity > 0) {
                  handleRestock(restockId, restockQuantity);
                  setRestockId('');
                  setRestockQuantity(0);
                }
              }}
              disabled={!restockId || restockQuantity <= 0}
              className="btn-primary disabled:opacity-50"
            >
              Restock
            </button>
          </div>
        </div>
      </div>

      <SearchBar onSearch={handleSearch} />

      {sweets.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No sweets found</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 btn-primary"
          >
            Add Your First Sweet
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sweets.map((sweet) => (
            <SweetCard
              key={sweet.id}
              sweet={sweet}
              onPurchase={handlePurchase}
              onEdit={handleEdit}
              onDelete={deleteSweet}
            />
          ))}
        </div>
      )}

      <SweetModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={editingSweet ? handleUpdateSweet : handleCreateSweet}
        sweet={editingSweet}
        title={editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
      />
    </div>
  );
};

export default Admin;