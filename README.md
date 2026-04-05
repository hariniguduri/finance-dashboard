# Finance Dashboard UI

A frontend-only finance dashboard built with React + Vite to demonstrate dashboard design, component structure, state management, and interaction handling.

## Assignment Fit Summary

This project covers the requested requirements:

- Dashboard overview with summary cards (Balance, Income, Expense)
- Time-based visualization (cashflow line chart)
- Category-based visualization (expense pie chart)
- Transactions table with search, filtering, and sorting
- Simulated role-based UI (Viewer vs Admin)
- Insights section with highest spending category and month-over-month expense comparison
- Context-based state management for transactions, filters, role, sorting, and theme
- Responsive layout for desktop and mobile
- Empty state handling for charts, table, and insights
- Dark mode and local persistence for theme and transactions

## Tech Stack

- React 19
- Vite 8
- Recharts
- Plain CSS (custom design system)

## Features

### 1. Dashboard Overview

- Colorful summary cards for financial totals
- Cashflow trend chart for date-wise amount changes
- Expense breakdown pie chart by category

### 2. Transactions Section

- Transaction list with Date, Amount, Category, Type
- Search by category
- Filter by transaction type (All/Income/Expense)
- Sort by newest, oldest, highest amount, lowest amount

### 3. Role-Based UI (Simulated)

- `Viewer`: read-only access
- `Admin`: can add and delete transactions
- Role switcher available in the header

### 4. Insights Section

- Highest spending category
- Total expenses
- Current month vs previous month expense delta
- Total number of transactions

### 5. State Management

Uses React Context (`AppContext`) for:

- Transactions
- Role
- Filter state
- Search state
- Sorting state
- Theme state

### 6. UI/UX

- Responsive grid layout
- Glassmorphism-like card style and gradient backgrounds
- Dark/light theme toggle
- Empty-state UI messages when no data is available

## Project Structure

```text
src/
  components/
    Charts/
      LineChartComp.jsx
      PieChartComp.jsx
    AddTransaction.jsx
    Filters.jsx
    Insights.jsx
    RoleSwitcher.jsx
    SummaryCard.jsx
    ThemeToggle.jsx
    TransactionTable.jsx
  context/
    AppContext.jsx
  data/
    mockData.js
  pages/
    Dashboard.jsx
  App.jsx
  styles.css
```

## Setup and Run

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview build

```bash
npm run preview
```
