import React, { useState } from 'react';
import styled from 'styled-components';
import { X } from 'lucide-react';
import { useCategories, useCreateCategory, useDeleteCategory } from '@/entities/category/api';
import { Input, Button, Card, Label, SubTitle } from '@/shared/ui/styles';
import { generateRandomColor } from '@/shared/lib/utils';

const CategoryCard = styled(Card)`
  margin-bottom: 24px;
`;

const Form = styled.form`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  align-items: flex-end;
`;

const InputGroup = styled.div`
  flex: 1;
`;

const CategoryList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const CategoryPill = styled.div<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: ${props => props.$color};
  color: white;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 0;
  
  &:hover {
    opacity: 0.8;
  }
`;

const EmptyState = styled.p`
  color: #999;
  font-style: italic;
`;

export const CategoryManager: React.FC = () => {
  const [categoryName, setCategoryName] = useState('');
  const { data: categories = [] } = useCategories();
  const { mutate: createCategory, isPending } = useCreateCategory();
  const { mutate: deleteCategory } = useDeleteCategory();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (categoryName.trim()) {
      createCategory(
        {
          name: categoryName.trim(),
          color: generateRandomColor(),
        },
        {
          onSuccess: () => {
            setCategoryName('');
          },
        }
      );
    }
  };

  return (
    <CategoryCard>
      <SubTitle>Categories</SubTitle>
      
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Label htmlFor="category">Category Name</Label>
          <Input
            id="category"
            type="text"
            placeholder="Enter category name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            required
          />
        </InputGroup>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Adding...' : 'Add Category'}
        </Button>
      </Form>

      {categories.length > 0 ? (
        <CategoryList>
          {categories.map((category) => (
            <CategoryPill key={category.id} $color={category.color}>
              {category.name}
              <DeleteButton
                onClick={() => deleteCategory(category.id)}
                aria-label={`Delete ${category.name}`}
              >
                <X size={16} />
              </DeleteButton>
            </CategoryPill>
          ))}
        </CategoryList>
      ) : (
        <EmptyState>No categories yet. Add your first category!</EmptyState>
      )}
    </CategoryCard>
  );
};
