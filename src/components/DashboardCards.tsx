import React from 'react';
import { Receipt as ReceiptIcon, ListChecks, Calendar } from 'lucide-react';
import { DashboardStats } from '../types';

interface DashboardCardsProps {
  stats: DashboardStats;
}

const DashboardCards: React.FC<DashboardCardsProps> = ({ stats }) => {
  const cards = [
    {
      label: 'Total Receipts',
      value: stats.receiptCount.toString(),
      icon: ReceiptIcon,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Total Items Scanned',
      value: Math.round(stats.averageValue * stats.receiptCount).toString(),
      icon: ListChecks,
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Avg Items per Receipt',
      value: stats.averageValue.toFixed(1),
      icon: Calendar,
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${card.color}`}>
              <Icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{card.label}</p>
              <p className="text-2xl font-black text-gray-900 mt-1">{card.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardCards;
