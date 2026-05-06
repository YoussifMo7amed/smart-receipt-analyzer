import { useState, useEffect, useCallback } from 'react';
import { Receipt, DashboardStats } from '../types';
import { receiptService } from '../services/receiptService';

export const useReceipts = () => {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshReceipts = useCallback(() => {
    setLoading(true);
    const data = receiptService.getReceipts();
    setReceipts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshReceipts();
  }, [refreshReceipts]);

  const deleteReceipt = (id: string) => {
    receiptService.deleteReceipt(id);
    refreshReceipts();
  };

  const getStats = (): DashboardStats => {
    // Note: The new API doesn't return prices, so stats are limited to counts
    const receiptCount = receipts.length;
    const totalItems = receipts.reduce((acc, r) => acc + r.items.length, 0);

    return {
      totalSpent: 0, // No longer available
      receiptCount,
      averageValue: totalItems / (receiptCount || 1), // Using items count as a proxy for now
    };
  };

  return {
    receipts,
    loading,
    deleteReceipt,
    refreshReceipts,
    getStats,
  };
};
