import { useState, useEffect } from 'react';
import type { Sweet } from '../types';
import { sweetAPI } from '../services/api';

export const useSweets = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetAPI.getAll();
      setSweets(response.sweets);
      setError(null);
    } catch (err) {
      setError('Failed to fetch sweets');
      console.error('Error fetching sweets:', err);
    } finally {
      setLoading(false);
    }
  };

  const searchSweets = async (query: string, category?: string, minPrice?: number, maxPrice?: number) => {
    try {
      setLoading(true);
      const response = await sweetAPI.search(query, category, minPrice, maxPrice);
      setSweets(response.sweets);
      setError(null);
    } catch (err) {
      setError('Failed to search sweets');
      console.error('Error searching sweets:', err);
    } finally {
      setLoading(false);
    }
  };

  const purchaseSweet = async (id: string, quantity: number) => {
    try {
      const response = await sweetAPI.purchase(id, quantity);
      setSweets(prev => prev.map(sweet => 
        sweet.id === id ? response.sweet : sweet
      ));
      return response.sweet;
    } catch (err) {
      throw new Error('Failed to purchase sweet');
    }
  };

  const restockSweet = async (id: string, quantity: number) => {
    try {
      const response = await sweetAPI.restock(id, quantity);
      setSweets(prev => prev.map(sweet => 
        sweet.id === id ? response.sweet : sweet
      ));
      return response.sweet;
    } catch (err) {
      throw new Error('Failed to restock sweet');
    }
  };

  const deleteSweet = async (id: string) => {
    try {
      await sweetAPI.delete(id);
      setSweets(prev => prev.filter(sweet => sweet.id !== id));
    } catch (err) {
      throw new Error('Failed to delete sweet');
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  return {
    sweets,
    loading,
    error,
    fetchSweets,
    searchSweets,
    purchaseSweet,
    restockSweet,
    deleteSweet,
  };
};