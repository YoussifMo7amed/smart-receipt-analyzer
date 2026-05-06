export interface Receipt {
  id: string;
  items: string[];
  image: string;
  createdAt: string;
}

export interface DashboardStats {
  totalSpent: number;
  receiptCount: number;
  averageValue: number;
}
