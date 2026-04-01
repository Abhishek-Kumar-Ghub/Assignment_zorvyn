# FinDash: Interactive Finance Dashboard

A premium, interactive finance dashboard application demonstrating robust frontend architecture, responsive design, and localized state management.

## 🚀 Overview

This dashboard allows users to intuitively track and understand their financial activity. It features:
- **Dashboard Overview:** Comprehensive summary cards and data visualizations (Balance Trends, Spending Breakdowns).
- **Interactive Transactions:** A detailed transaction ledger featuring dynamic filtering (Search, Category, Type) and multi-column sorting capabilities.
- **Role-Based Access Control (RBAC):** Simulated authentication roles (Admin vs Viewer) that securely toggle UI elements and condition interaction logic.
- **Data Insights Engine:** An analytical digest page that automatically computes the highest financial drain and calculates comparative monthly spending metrics.

## 🛠️ Technology Stack
- **Core Framework:** React 19 (Powered by Vite)
- **Styling:** Tailwind CSS v4 for scalable, precise, and beautiful utility classes.
- **State Management:** `zustand` to act as a lightweight, centralized "Mock Database".
- **Icons & Data Graphics:** `lucide-react` for scalable SVGs and `recharts` for interactive charting.

## ⚙️ Setup Instructions

To establish and run this project locally:

1. Extract/Clone the project folder.
2. Navigate into the application root directory via terminal:
   ```bash
   cd finance-dashboard
   ```
3. Install the required Node dependencies:
   ```bash
   npm install
   ```
4. Start the interactive development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the localhost URL provided (typically `http://localhost:5173`).

## 🔑 Features & Architectural Approach

### 1. Centralized State Engine (Mock Backend)
Instead of relying on disorganized, isolated fake data arrays or deep prop-drilling, the application utilizes a lightweight global store (`src/store/useAppStore.js`). This allows the dataset to act as a single source of truth. If you add, edit, or delete a new record on the Transactions page, the mathematical functions on the Insights page instantly recognize and adapt to the modifications.

### 2. Role-Based Access Control (RBAC) Approach
To demonstrate UI security and conditional frontend logic, a tracker parameter (`role`) manages the active user state. When set to **Admin** (via the dropdown in the Header), critical functionality such as adding, editing, and deleting transitions is exposed in the DOM. Toggling directly back to **Viewer** securely locks down the forms by completely removing those DOM elements. 

### 3. Responsive, "Premium" UI/UX
The front-end design was constructed emphasizing layout clarity, interactive feedback, and high visual excellence:
- Clean aesthetics adopting "Glassmorphism" design philosophies, dark themes, and subtle gradient glows. 
- Fully responsive Tailwind grids ensuring everything reorganizes flawlessly for laptop and tablet views.
- Mobile-first approach utilizing an off-canvas Hamburger Menu to handle the Sidebar navigation on ultra-small viewport screens.
- Empty states are thoroughly considered (try clearing out all transactions or loading raw tables!).
- Reusable, functional forms mapped meticulously to generic state controllers (see `TransactionModal.jsx`).

## 📋 Evaluation Notes
This project was constructed sequentially to satisfy all core assignments requirements with an overarching emphasis on structural logic, code scannability (breaking down components into explicit `/layout` and `/transactions` trees), and premium user interaction.
