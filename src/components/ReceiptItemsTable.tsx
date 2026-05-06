import React from 'react';

interface ReceiptItemsTableProps {
  items: string[];
}

const ReceiptItemsTable: React.FC<ReceiptItemsTableProps> = ({ items }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="py-3 text-sm font-semibold text-gray-500 uppercase tracking-wider">Item Name</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {items.map((item, index) => (
            <tr key={index} className="hover:bg-gray-50 transition-colors">
              <td className="py-3 text-gray-900 font-medium">{item}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReceiptItemsTable;
