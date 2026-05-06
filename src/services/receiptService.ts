import { Receipt } from '../types';

const STORAGE_KEY = 'smart_receipts';

export const receiptService = {
  saveReceipt: (receipt: Receipt): void => {
    const receipts = receiptService.getReceipts();
    receipts.unshift(receipt);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(receipts));
  },

  getReceipts: (): Receipt[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  deleteReceipt: (id: string): void => {
    const receipts = receiptService.getReceipts();
    const filtered = receipts.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  }
};
