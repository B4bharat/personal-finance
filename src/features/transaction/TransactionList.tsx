import React from 'react';
import styled from 'styled-components';
import { formatCurrency, formatDate } from '@/shared/lib/utils';
import { Transaction } from '@/shared/types';
import { Category } from '@/shared/types';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TransactionItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f9f9f9;
  border-radius: 8px;
  transition: background 0.2s;

  &:hover {
    background: #f0f0f0;
  }
`;

const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const TransactionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
`;

const TransactionDate = styled.span`
  font-size: 14px;
  color: #666;
`;

const Amount = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #dc3545;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-style: italic;
`;

interface TransactionListProps {
  transactions: Transaction[];
  categories: Category[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, categories }) => {
  if (transactions.length === 0) {
    return <EmptyState>No transactions yet. Add your first transaction!</EmptyState>;
  }

  return (
    <List>
      {transactions.map((transaction) => (
        <TransactionItem key={transaction.id}>
          <LeftSection>
            <TransactionTitle>{transaction.title}</TransactionTitle>
            <TransactionDate>{formatDate(transaction.date)}</TransactionDate>
          </LeftSection>
          <Amount>-{formatCurrency(transaction.amount)}</Amount>
        </TransactionItem>
      ))}
    </List>
  );
};
