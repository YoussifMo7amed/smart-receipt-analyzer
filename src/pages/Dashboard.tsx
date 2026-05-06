import React from 'react';
import { useReceipts } from '../hooks/useReceipts';
import DashboardCards from '../components/DashboardCards';
import HistoryList from '../components/HistoryList';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { TrendingUp, ArrowRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { receipts, loading, deleteReceipt, getStats } = useReceipts();
  const stats = getStats();

  if (loading) return <LoadingState message="Loading dashboard..." />;

  const recentReceipts = receipts.slice(0, 3);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Financial Overview</h1>
        <p className="text-gray-500 mt-1">Track your spending and manage your receipts in one place.</p>
      </div>

      <DashboardCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recent Receipts</h2>
            {receipts.length > 0 && (
              <button className="text-primary-600 font-semibold text-sm flex items-center gap-1 hover:text-primary-700 transition-colors">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {receipts.length === 0 ? (
            <EmptyState 
              title="No receipts yet" 
              description="Upload your first receipt to start tracking your spending."
            />
          ) : (
            <HistoryList receipts={recentReceipts} onDelete={deleteReceipt} />
          )}
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Spending Trends</h2>
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center justify-center text-center min-h-[300px]">
            <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 mb-4">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-gray-900">Visual Insights</h3>
            <p className="text-sm text-gray-500 mt-2">
              Charts and detailed analytics will appear here as you add more receipts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
