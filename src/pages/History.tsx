import React, { useState, useMemo } from 'react';
import { useReceipts } from '../hooks/useReceipts';
import HistoryList from '../components/HistoryList';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const History: React.FC = () => {
  const { receipts, loading, deleteReceipt } = useReceipts();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReceipts = useMemo(() => {
    return receipts.filter(r => 
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.items.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [receipts, searchTerm]);

  if (loading) return <LoadingState message="Loading history..." />;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Receipt History</h1>
          <p className="text-gray-500 mt-1">Manage and search through all your scanned receipts.</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by merchant or amount..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {receipts.length === 0 ? (
        <EmptyState 
          title="History is empty" 
          description="You haven't uploaded any receipts yet. Start by uploading an image of a receipt."
        />
      ) : filteredReceipts.length === 0 ? (
        <EmptyState 
          title="No matches found" 
          description={`We couldn't find any receipts matching "${searchTerm}".`}
        />
      ) : (
        <HistoryList receipts={filteredReceipts} onDelete={deleteReceipt} />
      )}
    </div>
  );
};

export default History;
