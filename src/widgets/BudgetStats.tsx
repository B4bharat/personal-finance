import React from 'react';
import styled from 'styled-components';
import { formatCurrency } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/styles';

const StatsCard = styled(Card)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin: 24px 0;
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #666;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
`;

interface BudgetStatsProps {
  budget: number;
  safeToSpend: number;
}

export const BudgetStats: React.FC<BudgetStatsProps> = ({ budget, safeToSpend }) => {
  return (
    <StatsCard>
      <StatItem>
        <StatLabel>Budget</StatLabel>
        <StatValue>{formatCurrency(budget)}</StatValue>
      </StatItem>
      <StatItem>
        <StatLabel>Safe to Spend</StatLabel>
        <StatValue>{formatCurrency(safeToSpend)} / day</StatValue>
      </StatItem>
    </StatsCard>
  );
};
