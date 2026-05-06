import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingState: React.FC<{ message?: string }> = ({ message = 'Processing receipt...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border border-gray-200">
      <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
      <p className="text-lg font-medium text-gray-900">{message}</p>
      <p className="text-sm text-gray-500 mt-2">This may take a few seconds as we analyze the image.</p>
    </div>
  );
};

export default LoadingState;
