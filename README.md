# Personal Finance Tracker

A React-based personal finance tracking application built with modern web technologies.

## Features

- **Budget Management**: Set monthly budgets
- **Categories**: Create custom spending categories with unique colors
- **Transaction Tracking**: Add and monitor expenses with detailed information
- **Visual Analytics**: Circular progress chart showing budget consumption
- **Smart Insights**: Safe-to-spend calculation based on remaining days

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Styled Components** - Styling
- **TanStack Query** - API state management
- **React Router** - Navigation
- **MSW** - API mocking
- **Feature-Sliced Design** - Architecture pattern

## Project Structure

```
src/
├── app/              # Application initialization
├── pages/            # Page components
│   ├── SettingsPage.tsx
│   └── DashboardPage.tsx
├── widgets/          # Complex UI components
│   ├── CircularProgress.tsx
│   └── BudgetStats.tsx
├── features/         # Feature-specific components
│   ├── budget/
│   ├── category/
│   └── transaction/
├── entities/         # Business entities
│   ├── budget/
│   ├── category/
│   └── transaction/
├── shared/           # Shared utilities and components
│   ├── types/
│   ├── lib/
│   └── ui/
└── mocks/            # MSW API mocks
```

## Installation & Running

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

**Note**: If you encounter permission errors (EPERM) on Windows, try one of the following:
- Run your terminal/IDE as Administrator
- Temporarily disable antivirus software
- Use the command: `npm install --legacy-peer-deps --force`
- Or manually delete `node_modules` and try again

2. Start the development server:
```bash
npm run dev
```

**Alternative if `npm run dev` fails with EPERM**:
You can try running Vite directly:
```bash
npx vite --host
```

3. Open your browser to `http://localhost:5173`

## Usage

### Settings Page (Home)
1. Set your monthly budget using the input field
2. Add categories for your expenses (each gets a unique color)
3. Navigate to Dashboard to start tracking

### Dashboard Page
1. View your budget consumption in a circular progress chart
2. See safe-to-spend amount per day based on remaining budget
3. Add transactions with title, amount, category, and date
4. Browse through paginated transaction history

## Features Overview

### Budget Setting
- Simple input to set/update monthly budget
- Budget is stored per month
- Visual confirmation of current budget

### Category Management  
- Create unlimited categories
- Each category gets a unique random color
- Delete categories when no longer needed
- Categories displayed as colored pills

### Transaction Management
- Add transactions via modal form
- Required fields: title, amount, category, date
- Transactions automatically associated with current month
- Paginated list view (10 items per page)
- Each transaction shows title, amount, and formatted date

### Analytics & Insights
- **Circular Progress**: Visual representation of budget spent
  - Green: < 70% spent
  - Yellow: 70-90% spent
  - Red: > 90% spent
- **Budget Stats**: Shows total budget and safe daily spending
- **Safe to Spend**: Calculates remaining budget divided by days left in month

## API Mocking

The application uses MSW (Mock Service Worker) for API mocking in development:

- Budget endpoints: GET, POST `/api/budget`
- Category endpoints: GET, POST, DELETE `/api/categories`
- Transaction endpoints: GET, POST, DELETE `/api/transactions`

All data is stored in-memory and resets on page reload.

## Development Notes

- Redux Toolkit was included in dependencies but not implemented as TanStack Query proved sufficient for state management
- The app uses Feature-Sliced Design for maintainability and scalability
- All currency is displayed in Indian Rupees (₹)
- Dates are formatted in Indian locale

## Troubleshooting

### EPERM Errors
If you encounter "EPERM: operation not permitted" errors:
1. Close all applications that might lock files (editors, file explorers)
2. Run your terminal/IDE as Administrator (Windows)
3. Check if antivirus is blocking npm operations
4. Try deleting `node_modules` and `package-lock.json`, then reinstall

### Dev Server Won't Start
1. Make sure port 5173 is not in use
2. Try clearing Vite cache: `rm -rf node_modules/.vite`
3. Use `npx vite` directly instead of `npm run dev`

### MSW Not Working
1. Make sure the service worker is in the `public/` directory
2. Check browser console for MSW initialization messages
3. MSW only works in development mode

## Future Enhancements

Potential features to add:
- Monthly/yearly reports and trends
- Budget templates
- Recurring transactions
- Export data (CSV, PDF)
- Multiple budget accounts
- Category-wise spending breakdown
- Budget alerts and notifications
- Data persistence (localStorage or backend API)

## License

This project is created for educational purposes.
