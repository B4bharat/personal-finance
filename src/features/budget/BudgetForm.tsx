import React, { useState } from 'react';
import styled from 'styled-components';
import { useSetBudget, useBudget } from '@/entities/budget/api';
import { Input, Button, Card, Label } from '@/shared/ui/styles';
import { formatCurrency } from '@/shared/lib/utils';
import { useLocalizedText } from '@/shared/hooks/useLocalizations';
import { GOALS_COMMON, defaultValues } from '@personal-finance/src/shared/localizations/localisations';

const BudgetCard = styled(Card)`
  margin-bottom: 24px;
`;

const Form = styled.form`
  display: flex;
  gap: 12px;
  align-items: flex-end;
`;

const InputGroup = styled.div`
  flex: 1;
`;

const CurrentBudget = styled.div`
  margin-top: 16px;
  padding: 16px;
  background: #f0f8ff;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #007bff;
`;

export const BudgetForm: React.FC = () => {
  const [amount, setAmount] = useState('');
  const { data: budget } = useBudget();
  const { mutate: setBudget, isPending } = useSetBudget();

  // Localized strings
  const monthlyBudgetLabel = useLocalizedText(
    GOALS_COMMON.MONTHLY_BUDGET,
    defaultValues[GOALS_COMMON.MONTHLY_BUDGET]
  );
  const amountPlaceholder = useLocalizedText(
    GOALS_COMMON.AMOUNT_PLACEHOLDER || GOALS_COMMON.DROPDOWN_PLACEHOLDER,
    defaultValues[GOALS_COMMON.AMOUNT_PLACEHOLDER || GOALS_COMMON.DROPDOWN_PLACEHOLDER]
  );
  const setBudgetLabel = useLocalizedText(
    GOALS_COMMON.SET_BUDGET_BUTTON,
    defaultValues[GOALS_COMMON.SET_BUDGET_BUTTON]
  );
  const settingLabel = useLocalizedText(
    GOALS_COMMON.SETTING,
    defaultValues[GOALS_COMMON.SETTING]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (numAmount > 0) {
      setBudget(numAmount, {
        onSuccess: () => {
          setAmount('');
        },
      });
    }
  };

  return (
    <BudgetCard>
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Label htmlFor="budget">{monthlyBudgetLabel}</Label>
          <Input
            id="budget"
            type="number"
            placeholder={amountPlaceholder}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
            required
          />
        </InputGroup>
        <Button type="submit" disabled={isPending}>
          {isPending ? settingLabel : setBudgetLabel}
        </Button>
      </Form>
      
      {budget && (
        <CurrentBudget>
          Current Budget: {formatCurrency(budget.amount)}
        </CurrentBudget>
      )}
    </BudgetCard>
  );
};
