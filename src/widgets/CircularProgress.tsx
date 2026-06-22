import React from 'react';
import styled from 'styled-components';
import { formatCurrency } from '@/shared/lib/utils';

const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 32px 0;
`;

const SVGContainer = styled.div`
  position: relative;
  width: 200px;
  height: 200px;
`;

const CenterContent = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
`;

const SpentAmount = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
`;

const Percentage = styled.div`
  font-size: 16px;
  color: #666;
  margin-top: 4px;
`;

interface CircularProgressProps {
  spent: number;
  budget: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({ spent, budget }) => {
  const percentage = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = () => {
    if (percentage >= 90) return '#dc3545';
    if (percentage >= 70) return '#ffc107';
    return '#28a745';
  };

  return (
    <ChartContainer>
      <SVGContainer>
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#e9ecef"
            strokeWidth="20"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth="20"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <CenterContent>
          <SpentAmount>{formatCurrency(spent)}</SpentAmount>
          <Percentage>{percentage.toFixed(1)}%</Percentage>
        </CenterContent>
      </SVGContainer>
    </ChartContainer>
  );
};
