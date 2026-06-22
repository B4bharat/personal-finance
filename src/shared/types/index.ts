export interface Budget {
  id: string;
  amount: number;
  month: string; // Format: "YYYY-MM"
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  categoryId: string;
  date: string; // ISO string
  month: string; // Format: "YYYY-MM"
}
