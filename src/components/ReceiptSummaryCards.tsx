import React from 'react';
import { formatCurrency } from '../utils/helpers';

interface ReceiptSummaryCardsProps {
  subtotal: number;
  tax: number;
  total: number;
}

const ReceiptSummaryCards: React.FC<ReceiptSummaryCardsProps> = ({ subtotal, tax, total }) => {
  return (
    <div className="space-y-3 pt-6 border-t border-gray-100">
      <div className="flex justify-between items-center text-gray-600">
        <span className="text-sm">Subtotal</span>
        <span className="font-medium tabular-nums">{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex justify-between items-center text-gray-600">
        <span className="text-sm">Tax (8%)</span>
        <span className="font-medium tabular-nums">{formatCurrency(tax)}</span>
      </div>
      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="text-lg font-bold text-gray-900">Total</span>
        <span className="text-2xl font-black text-primary-600 tabular-nums">{formatCurrency(total)}</span>
      </div>
    </div>
  );
};

export default ReceiptSummaryCards;
