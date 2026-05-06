import React from 'react';
import { Trash2, Calendar, FileText, ChevronRight } from 'lucide-react';
import { Receipt } from '../types';
import { formatDate } from '../utils/helpers';

interface HistoryListProps {
  receipts: Receipt[];
  onDelete: (id: string) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ receipts, onDelete }) => {
  return (
    <div className="space-y-4">
      {receipts.map((receipt) => (
        <div 
          key={receipt.id}
          className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-primary-600 border border-gray-100 overflow-hidden">
                {receipt.image ? (
                  <img src={receipt.image} alt="Receipt" className="w-full h-full object-cover" />
                ) : (
                  <FileText className="w-6 h-6" />
                )}
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 truncate max-w-[200px]">
                  Receipt {receipt.id.substring(0, 8)}
                </h4>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(receipt.createdAt)}
                  </span>
                  <span>•</span>
                  <span>{receipt.items.length} items</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <button
                onClick={() => onDelete(receipt.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete receipt"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryList;
