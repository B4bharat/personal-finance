import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Container, Title, Button, Card, SubTitle } from '@/shared/ui/styles';
import { useBudget } from '@/entities/budget/api';
import { useCategories } from '@/entities/category/api';
import { useTransactions } from '@/entities/transaction/api';
import { CircularProgress } from '@/widgets/CircularProgress';
import { BudgetStats } from '@/widgets/BudgetStats';
import { TransactionList } from '@/features/transaction/TransactionList';
import { AddTransactionModal } from '@/features/transaction/AddTransactionModal';
import { getMonthName, getCurrentMonth, getDaysRemaining } from '@/shared/lib/utils';

const PageContainer = styled(Container)`
  max-width: 800px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const MonthTitle = styled(Title)`
  margin-bottom: 0;
`;

const SettingsButton = styled(Button)`
  background-color: #6c757d;

  &:hover {
    background-color: #5a6268;
  }
`;

const DashboardCard = styled(Card)`
  margin-bottom: 24px;
`;

const TransactionsSection = styled(Card)`
  margin-top: 24px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const AddButton = styled(Button)`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #28a745;

  &:hover {
    background-color: #218838;
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
`;

const PageInfo = styled.div`
  display: flex;
  align-items: center;
  color: #666;
`;

const EmptyStateCard = styled(Card)`
  text-align: center;
  padding: 40px;
  background: #fff3cd;
  border: 2px dashed #ffc107;
`;

const EmptyStateText = styled.p`
  font-size: 18px;
  color: #856404;
  margin-bottom: 20px;
`;

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const { data: budget } = useBudget();
  const { data: categories = [] } = useCategories();
  const { data: transactionsData } = useTransactions(currentPage, ITEMS_PER_PAGE);

  const transactions = transactionsData?.data || [];
  const totalTransactions = transactionsData?.total || 0;
  const totalPages = Math.ceil(totalTransactions / ITEMS_PER_PAGE);

  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const budgetAmount = budget?.amount || 0;
  const daysRemaining = getDaysRemaining(getCurrentMonth());
  const safeToSpend = daysRemaining > 0 && budgetAmount > 0 
    ? Math.max((budgetAmount - totalSpent) / daysRemaining, 0) 
    : 0;

  if (!budget) {
    return (
      <PageContainer>
        <Header>
          <MonthTitle>{getMonthName(getCurrentMonth())}</MonthTitle>
        </Header>
        <EmptyStateCard>
          <EmptyStateText>Welcome! Please set up your monthly budget first.</EmptyStateText>
          <Button onClick={() => navigate('/')}>Go to Settings</Button>
        </EmptyStateCard>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Header>
        <MonthTitle>{getMonthName(getCurrentMonth())}</MonthTitle>
        <SettingsButton onClick={() => navigate('/')}>
          Settings
        </SettingsButton>
      </Header>

      <DashboardCard>
        <CircularProgress spent={totalSpent} budget={budgetAmount} />
        <BudgetStats budget={budgetAmount} safeToSpend={safeToSpend} />
      </DashboardCard>

      <TransactionsSection>
        <SectionHeader>
          <SubTitle>Recent Transactions</SubTitle>
          <AddButton onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            Add Transaction
          </AddButton>
        </SectionHeader>

        <TransactionList transactions={transactions} categories={categories} />

        {totalPages > 1 && (
          <Pagination>
            <Button
              $variant="secondary"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <PageInfo>
              Page {currentPage} of {totalPages}
            </PageInfo>
            <Button
              $variant="secondary"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </Pagination>
        )}
      </TransactionsSection>

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </PageContainer>
  );
};
