import React from 'react';
import { FileSearch } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center p-16 bg-white rounded-xl border border-gray-200 text-center">
      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-6">
        <FileSearch className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <p className="text-gray-500 mt-2 max-w-xs mx-auto">
        {description}
      </p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
};

export default EmptyState;
