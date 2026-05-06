import React from 'react';

interface ReceiptPreviewProps {
  imageUrl: string;
}

const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({ imageUrl }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm overflow-hidden h-full flex flex-col">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Receipt Image</h3>
      <div className="flex-1 min-h-[400px] relative rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
        <img 
          src={imageUrl} 
          alt="Receipt" 
          className="max-h-full max-w-full object-contain shadow-inner"
        />
      </div>
    </div>
  );
};

export default ReceiptPreview;
