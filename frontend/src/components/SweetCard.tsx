import React, { useState } from 'react';
import type { Sweet } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToastContext } from '../context/ToastContext';
import { ShoppingCartIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase: (id: string, quantity: number) => Promise<void>;
  onEdit?: (sweet: Sweet) => void;
  onDelete?: (id: string) => Promise<void>;
}

const SweetCard: React.FC<SweetCardProps> = ({ sweet, onPurchase, onEdit, onDelete }) => {
  const { isAdmin } = useAuth();
  const { success, error } = useToastContext();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    if (quantity > sweet.quantity) {
      error('Not enough stock available');
      return;
    }

    try {
      setLoading(true);
      await onPurchase(sweet.id, quantity);
      success(`Successfully purchased ${quantity} ${sweet.name}(s)`);
      setQuantity(1);
    } catch (err) {
      error('Failed to purchase sweet');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await onDelete?.(sweet.id);
        success(`Successfully deleted ${sweet.name}`);
      } catch (err) {
        error('Failed to delete sweet');
      }
    }
  };

  return (
    <div className="card">
      <div className="aspect-w-16 aspect-h-9 mb-4">
        <img
          src={sweet.imageUrl || 'https://via.placeholder.com/300x200?text=Sweet'}
          alt={sweet.name}
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>
      
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900">{sweet.name}</h3>
        <p className="text-sm text-gray-600">{sweet.category}</p>
        {sweet.description && (
          <p className="text-sm text-gray-500">{sweet.description}</p>
        )}
        
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-primary-600">${sweet.price.toFixed(2)}</span>
          <span className={`text-sm ${sweet.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            Stock: {sweet.quantity}
          </span>
        </div>

        <div className="flex items-center space-x-2 mt-4">
          <input
            type="number"
            min="1"
            max={sweet.quantity}
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            className="w-16 input-field text-center"
            disabled={sweet.quantity === 0}
          />
          
          <button
            onClick={handlePurchase}
            disabled={sweet.quantity === 0 || loading}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <ShoppingCartIcon className="h-4 w-4" />
            <span>{loading ? 'Purchasing...' : 'Purchase'}</span>
          </button>
        </div>

        {isAdmin && (
          <div className="flex space-x-2 mt-2">
            <button
              onClick={() => onEdit?.(sweet)}
              className="flex-1 btn-secondary flex items-center justify-center space-x-2"
            >
              <PencilIcon className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <TrashIcon className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SweetCard;