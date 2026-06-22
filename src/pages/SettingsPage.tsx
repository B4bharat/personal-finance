import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Container, Title, Button } from '@/shared/ui/styles';
import { BudgetForm } from '@/features/budget/BudgetForm';
import { CategoryManager } from '@/features/category/CategoryManager';

const PageContainer = styled(Container)`
  max-width: 800px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`;

const NavigationButton = styled(Button)`
  background-color: #28a745;

  &:hover {
    background-color: #218838;
  }
`;

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <Header>
        <Title>Budget Settings</Title>
        <NavigationButton onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </NavigationButton>
      </Header>
      
      <BudgetForm />
      <CategoryManager />
    </PageContainer>
  );
};
