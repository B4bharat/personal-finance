import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Budget } from '@/shared/types';
import { getCurrentMonth } from '@/shared/lib/utils';

const API_BASE = '/api';

export const useBudget = () => {
  return useQuery({
    queryKey: ['budget', getCurrentMonth()],
    queryFn: async (): Promise<Budget | null> => {
      const response = await fetch(`${API_BASE}/budget`);
      if (!response.ok) throw new Error('Failed to fetch budget');
      return response.json();
    },
  });
};

export const useSetBudget = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (amount: number): Promise<Budget> => {
      const response = await fetch(`${API_BASE}/budget`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, month: getCurrentMonth() }),
      });
      if (!response.ok) throw new Error('Failed to set budget');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budget'] });
    },
  });
};
