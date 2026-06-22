# Quick Start Guide

## Installation

The application is fully developed and ready to use. Due to Windows permission issues during initial setup, please try the following steps:

### Method 1: Administrator Mode (Recommended)

1. **Open PowerShell or Command Prompt as Administrator**
   - Right-click on PowerShell/CMD
   - Select "Run as Administrator"

2. **Navigate to project directory**
   ```powershell
   cd e:\Tutorials\Frontend\personal-finance
   ```

3. **Install dependencies**
   ```powershell
   npm install --legacy-peer-deps
   ```

4. **Start the application**
   ```powershell
   npm run dev
   ```

5. **Open browser**
   - Navigate to `http://localhost:5173`

### Method 2: Using Yarn

If npm continues to have issues, try Yarn:

```powershell
# Install Yarn globally (if not already installed)
npm install -g yarn

# Install dependencies
yarn install

# Start the app
yarn dev
```

### Method 3: Clean Installation

If you encounter errors:

```powershell
# Remove existing node_modules
Remove-Item node_modules -Recurse -Force

# Remove package lock
Remove-Item package-lock.json -Force

# Clear npm cache
npm cache clean --force

# Reinstall
npm install --legacy-peer-deps

# Run
npm run dev
```

## Troubleshooting

### EPERM Errors
- Close all file explorers and editors pointing to the project
- Temporarily disable antivirus
- Run terminal as Administrator

### Port Already in Use
```powershell
# Kill process on port 5173
npx kill-port 5173

# Or use a different port
npx vite --port 3000
```

### Dev Server Won't Start
Try running Vite directly:
```powershell
npx vite
```

## Using the Application

### First Time Setup

1. **Set Your Budget**
   - On the Settings page (default page)
   - Enter your monthly budget amount
   - Click "Set Budget"

2. **Create Categories**
   - Add expense categories (e.g., "Food", "Transport", "Entertainment")
   - Each category gets a unique random color
   - Categories appear as colored pills

3. **Go to Dashboard**
   - Click "Go to Dashboard" button
   - View your budget overview

### Adding Transactions

1. **Click "Add Transaction"** button
2. **Fill in the form**:
   - Title: Description of the expense
   - Amount: How much you spent
   - Category: Select from your created categories
   - Date: When the expense occurred
3. **Click "Add Transaction"**
4. **Watch the chart update** automatically!

### Understanding the Dashboard

- **Month Name**: Current month displayed at top
- **Circular Chart**: Visual progress of budget spent
  - Green: Under 70% spent (safe zone)
  - Yellow: 70-90% spent (warning)
  - Red: Over 90% spent (danger)
- **Budget**: Your total monthly budget
- **Safe to Spend**: How much you can spend per day with remaining budget
- **Recent Transactions**: List of your latest expenses (10 per page)

## Features

✅ Set monthly budget
✅ Create unlimited categories with unique colors
✅ Add transactions with title, amount, category, and date
✅ Visual circular progress chart
✅ Smart "safe to spend" calculation
✅ Paginated transaction history
✅ All amounts in Indian Rupees (₹)
✅ Responsive and modern UI

## Tips

- **Update Budget**: You can change your budget anytime from Settings
- **Delete Categories**: Click the X on any category pill to remove it
- **Navigation**: Switch between Settings and Dashboard freely
- **Pagination**: Use Previous/Next buttons to browse all transactions
- **Monthly Reset**: Data is per-month; start fresh each month

## Development

### Project Structure
- `src/app/` - Application setup
- `src/pages/` - Page components
- `src/widgets/` - Complex UI components
- `src/features/` - Feature modules
- `src/entities/` - Business logic & API
- `src/shared/` - Shared utilities
- `src/mocks/` - MSW API mocks

### Build for Production
```powershell
npm run build
```

### Preview Production Build
```powershell
npm run preview
```

## Notes

- All data is stored in-memory (resets on page refresh)
- MSW (Mock Service Worker) handles API calls in development
- To persist data, consider adding localStorage or backend API
- Currency format: Indian Rupees (₹)
- Date format: Indian locale

## Need Help?

Check the following files for more information:
- `README.md` - Comprehensive documentation
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- Source code comments for specific functionality

Enjoy tracking your finances! 💰
