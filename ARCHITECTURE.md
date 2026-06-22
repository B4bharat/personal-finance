# Application Architecture & Flow

## Component Hierarchy

```
App.tsx
├── QueryClientProvider (TanStack Query)
├── BrowserRouter (React Router)
└── Routes
    ├── Route: "/" → SettingsPage
    │   ├── BudgetForm
    │   │   ├── Input (monthly budget)
    │   │   └── Button (set budget)
    │   └── CategoryManager
    │       ├── Input (category name)
    │       ├── Button (add category)
    │       └── CategoryList
    │           └── CategoryPill[]
    │               ├── CategoryName
    │               └── DeleteButton
    │
    └── Route: "/dashboard" → DashboardPage
        ├── Header
        │   ├── MonthTitle
        │   └── SettingsButton
        ├── DashboardCard
        │   ├── CircularProgress
        │   │   ├── SVG Circle (background)
        │   │   ├── SVG Circle (progress)
        │   │   └── CenterContent
        │   │       ├── SpentAmount (₹)
        │   │       └── Percentage (%)
        │   └── BudgetStats
        │       ├── Budget Column
        │       └── Safe to Spend Column
        └── TransactionsSection
            ├── SectionHeader
            │   ├── SubTitle
            │   └── AddButton
            ├── TransactionList
            │   └── TransactionItem[]
            │       ├── Title
            │       ├── Date
            │       └── Amount
            └── Pagination
                ├── Previous Button
                ├── Page Info
                └── Next Button

AddTransactionModal (overlay)
├── Modal
│   ├── Header
│   │   ├── Title
│   │   └── CloseButton
│   └── Form
│       ├── Title Input
│       ├── Amount Input
│       ├── Category Select
│       ├── Date Input
│       └── Buttons
│           ├── Cancel
│           └── Add Transaction
```

## Data Flow

### 1. Budget Flow
```
User Input → BudgetForm → useBudget Hook → 
TanStack Query → MSW API → POST /api/budget →
Budget State Updated → UI Re-renders
```

### 2. Category Flow
```
User Input → CategoryManager → useCreateCategory Hook →
TanStack Query → MSW API → POST /api/categories →
Category List Updated → New Pill Rendered with Random Color
```

### 3. Transaction Flow
```
User Click "Add Transaction" → Modal Opens →
User Fills Form → useCreateTransaction Hook →
TanStack Query → MSW API → POST /api/transactions →
Transaction List Updated → Chart Re-calculates → UI Updates
```

## State Management

### TanStack Query Cache Keys
- `['budget', month]` - Current month's budget
- `['categories']` - All categories
- `['transactions', month, page, limit]` - Paginated transactions

### Local Component State
- `SettingsPage`: None (managed by child components)
- `DashboardPage`: 
  - `isModalOpen: boolean` (transaction modal)
  - `currentPage: number` (pagination)
- `CategoryManager`: `categoryName: string` (form input)
- `BudgetForm`: `amount: string` (form input)
- `AddTransactionModal`: Form field states

## API Structure (MSW Mocks)

### Endpoints

```
GET  /api/budget
POST /api/budget
     Body: { amount: number, month: string }

GET  /api/categories
POST /api/categories
     Body: { name: string, color: string }
DELETE /api/categories/:id

GET  /api/transactions?month=YYYY-MM&page=1&limit=10
POST /api/transactions
     Body: { title: string, amount: number, categoryId: string, date: string }
DELETE /api/transactions/:id
```

### Data Models

```typescript
interface Budget {
  id: string;
  amount: number;
  month: string; // "YYYY-MM"
}

interface Category {
  id: string;
  name: string;
  color: string; // hex color
}

interface Transaction {
  id: string;
  title: string;
  amount: number;
  categoryId: string;
  date: string; // ISO string
  month: string; // "YYYY-MM"
}
```

## Calculation Logic

### Safe to Spend
```typescript
const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
const remaining = budget - totalSpent;
const daysLeft = getDaysRemaining(currentMonth);
const safeToSpend = remaining / daysLeft;
```

### Progress Percentage
```typescript
const percentage = (totalSpent / budget) * 100;
```

### Progress Color
```typescript
if (percentage >= 90) return 'red';
if (percentage >= 70) return 'yellow';
return 'green';
```

## User Journey

### First Time User
1. Lands on Settings page
2. Sets monthly budget
3. Creates 3-5 categories
4. Navigates to Dashboard
5. Sees empty state with instructions
6. Clicks "Add Transaction"
7. Fills form and submits
8. Sees transaction in list
9. Observes chart update
10. Continues adding transactions

### Returning User
1. Opens Dashboard directly (or via Settings)
2. Sees current month's data
3. Checks circular chart
4. Reviews safe-to-spend amount
5. Adds new transactions
6. Browses transaction history
7. Adjusts budget if needed

## Feature-Sliced Design Layers

### 1. App Layer
- Application initialization
- Global providers (Query, Router)
- Global styles

### 2. Pages Layer
- Route-level components
- Page layouts
- Navigation logic

### 3. Widgets Layer  
- Complex, self-contained UI blocks
- CircularProgress (chart logic)
- BudgetStats (statistics display)

### 4. Features Layer
- Business features
- Budget management
- Category CRUD
- Transaction CRUD

### 5. Entities Layer
- Business entities
- API integration hooks
- Data fetching logic

### 6. Shared Layer
- Reusable utilities
- UI components
- Type definitions
- Helper functions

## Styling Strategy

### Global Styles
- CSS reset
- Base typography
- Color palette
- Default spacing

### Component Styles
- Styled-components for all styling
- Theme-able via props
- Responsive by default
- Consistent spacing/sizing

### Design Tokens
```typescript
Colors:
- Primary: #007bff
- Secondary: #6c757d
- Success: #28a745
- Warning: #ffc107
- Danger: #dc3545
- Background: #f5f5f5
- Text: #333

Spacing:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px

Border Radius:
- sm: 8px
- md: 12px
- lg: 20px
```

## Performance Optimizations

1. **TanStack Query Caching**
   - Automatic caching of API responses
   - Smart invalidation on mutations
   - Background refetching

2. **Pagination**
   - Load only 10 transactions at a time
   - Reduce initial load time
   - Better UX for large datasets

3. **Component Separation**
   - Small, focused components
   - Easy to optimize individually
   - Better tree-shaking

4. **MSW in Development Only**
   - No overhead in production
   - Fast mocked responses
   - No real API calls needed

## Future Enhancements

### Phase 1: Persistence
- LocalStorage integration
- Data persistence across sessions
- Import/Export functionality

### Phase 2: Analytics
- Monthly/yearly reports
- Category-wise breakdown charts
- Spending trends over time
- Budget vs actual comparisons

### Phase 3: Advanced Features
- Recurring transactions
- Budget templates
- Multiple accounts
- Savings goals
- Budget alerts/notifications

### Phase 4: Backend Integration
- Replace MSW with real API
- User authentication
- Cloud sync
- Multi-device support
- Data backup

## Testing Strategy (Future)

### Unit Tests
- Utility functions
- Color generation
- Date formatting
- Calculations

### Integration Tests
- API hooks
- Form submissions
- State updates

### E2E Tests
- User flows
- Navigation
- Data persistence
- Error handling

## Deployment

### Static Hosting Options
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

### Build Command
```bash
npm run build
```

### Output
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── mockServiceWorker.js
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies Overview

### Production
- react: UI library
- react-dom: DOM rendering
- react-router-dom: Routing
- styled-components: Styling
- @tanstack/react-query: Data fetching
- lucide-react: Icons

### Development
- vite: Build tool
- typescript: Type checking
- msw: API mocking
- @vitejs/plugin-react: React support

## Summary

This architecture provides:
✅ Clear separation of concerns
✅ Scalable folder structure
✅ Type-safe development
✅ Efficient state management
✅ Modern React patterns
✅ Easy to test and maintain
✅ Production-ready code
