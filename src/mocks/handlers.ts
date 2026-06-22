import { http, HttpResponse, delay } from 'msw';
import { Budget, Category, Transaction } from '../shared/types';
import { defaultValues } from '../shared/localizations/localisations';

// In-memory storage
let budgets: Budget[] = [];
let categories: Category[] = [];
let transactions: Transaction[] = [];

export const handlers = [
  // Localization (mock service)
  http.get('/api/localization', async ({ request }) => {
    await delay(150);
    const url = new URL(request.url);
    const key = url.searchParams.get('key');
    if (!key) {
      return HttpResponse.json({ value: '' }, { status: 400 });
    }
    const fromDefaults = defaultValues[key as keyof typeof defaultValues];
    const value =
      fromDefaults !== undefined
        ? fromDefaults
        : key;
    return HttpResponse.json({ value });
  }),

  // Budget endpoints
  http.get('/api/budget', async () => {
    await delay(300);
    const currentMonth = new Date().toISOString().slice(0, 7);
    const budget = budgets.find(b => b.month === currentMonth);
    return HttpResponse.json(budget || null);
  }),

  http.post('/api/budget', async ({ request }) => {
    await delay(300);
    const data = await request.json() as { amount: number; month: string };
    const existingIndex = budgets.findIndex(b => b.month === data.month);
    
    const budget: Budget = {
      id: existingIndex >= 0 ? budgets[existingIndex].id : Date.now().toString(),
      amount: data.amount,
      month: data.month,
    };

    if (existingIndex >= 0) {
      budgets[existingIndex] = budget;
    } else {
      budgets.push(budget);
    }

    return HttpResponse.json(budget, { status: 201 });
  }),

  // Category endpoints
  http.get('/api/categories', async () => {
    await delay(300);
    return HttpResponse.json(categories);
  }),

  http.post('/api/categories', async ({ request }) => {
    await delay(300);
    const data = await request.json() as { name: string; color: string };
    
    const category: Category = {
      id: Date.now().toString(),
      name: data.name,
      color: data.color,
    };

    categories.push(category);
    return HttpResponse.json(category, { status: 201 });
  }),

  http.delete('/api/categories/:id', async ({ params }) => {
    await delay(300);
    const { id } = params;
    categories = categories.filter(c => c.id !== id);
    return HttpResponse.json({ success: true });
  }),

  // Transaction endpoints
  http.get('/api/transactions', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const month = url.searchParams.get('month');
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');

    let filtered = transactions;
    if (month) {
      filtered = transactions.filter(t => t.month === month);
    }

    // Sort by date descending
    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginated = filtered.slice(start, end);

    return HttpResponse.json({
      data: paginated,
      total: filtered.length,
      page,
      limit,
    });
  }),

  http.post('/api/transactions', async ({ request }) => {
    await delay(300);
    const data = await request.json() as { title: string; amount: number; categoryId: string; date: string };
    
    const transaction: Transaction = {
      id: Date.now().toString(),
      title: data.title,
      amount: data.amount,
      categoryId: data.categoryId,
      date: data.date,
      month: data.date.slice(0, 7),
    };

    transactions.push(transaction);
    return HttpResponse.json(transaction, { status: 201 });
  }),

  http.delete('/api/transactions/:id', async ({ params }) => {
    await delay(300);
    const { id } = params;
    transactions = transactions.filter(t => t.id !== id);
    return HttpResponse.json({ success: true });
  }),
];
