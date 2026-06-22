import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Transaction } from '@/shared/types';
import { getCurrentMonth } from '@/shared/lib/utils';

const API_BASE = '/api';

interface TransactionsResponse {
  data: Transaction[];
  total: number;
  page: number;
  limit: number;
}

export const useTransactions = (page: number = 1, limit: number = 10) => {
  const month = getCurrentMonth();
  
  return useQuery({
    queryKey: ['transactions', month, page, limit],
    queryFn: async (): Promise<TransactionsResponse> => {
      const response = await fetch(
        `${API_BASE}/transactions?month=${month}&page=${page}&limit=${limit}`
      );
      if (!response.ok) throw new Error('Failed to fetch transactions');
      return response.json();
    },
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: {
      title: string;
      amount: number;
      categoryId: string;
      date: string;
    }): Promise<Transaction> => {
      const response = await fetch(`${API_BASE}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create transaction');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};
