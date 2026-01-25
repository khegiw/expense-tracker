export interface Category {
  id: string;
  name: string;
  createdAt: number;
}

export interface Income {
  id: string;
  amount: number;
  date: number;
  notes: string | null;
  assetId: string | null;
  createdAt: number;
}

export interface Expense {
  id: string;
  amount: number;
  date: number;
  categoryId: string;
  notes: string | null;
  assetId: string | null;
  createdAt: number;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  updatedAt: number;
  createdAt: number;
}

export interface Transfer {
  id: string;
  fromAssetId: string;
  toAssetId: string;
  amount: number;
  date: number;
  createdAt: number;
}
