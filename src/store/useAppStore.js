import { create } from 'zustand';

const initialTransactions = [
  { id: '1', date: '2026-04-01', description: 'Monthly Rent', category: 'Housing', type: 'Expense', amount: 1200 },
  { id: '2', date: '2026-04-02', description: 'Salary', category: 'Income', type: 'Income', amount: 4500 },
  { id: '3', date: '2026-03-28', description: 'Wholefoods Market', category: 'Food', type: 'Expense', amount: 150.50 },
  { id: '4', date: '2026-03-25', description: 'Comcast Internet', category: 'Utilities', type: 'Expense', amount: 80 },
  { id: '5', date: '2026-03-24', description: 'Netflix Subscription', category: 'Entertainment', type: 'Expense', amount: 15.99 },
  { id: '6', date: '2026-03-20', description: 'Freelance Design', category: 'Income', type: 'Income', amount: 850 },
  { id: '7', date: '2026-03-18', description: 'Shell Gas Station', category: 'Transport', type: 'Expense', amount: 45 },
  { id: '8', date: '2026-03-15', description: 'Ramen Restaurant', category: 'Food', type: 'Expense', amount: 65 },
  { id: '9', date: '2026-03-10', description: 'Equinox Gym', category: 'Health', type: 'Expense', amount: 150 },
  { id: '10', date: '2026-03-05', description: 'Starbucks', category: 'Food', type: 'Expense', amount: 5.50 },
];

export const useAppStore = create((set) => ({
  role: 'Viewer',
  activeView: 'Transactions',
  transactions: initialTransactions,

  setRole: (role) => set({ role }),
  setActiveView: (activeView) => set({ activeView }),
  
  deleteTransaction: (id) => set((state) => ({
    transactions: state.transactions.filter(t => t.id !== id)
  })),
  
  addTransaction: (newTx) => set((state) => ({
    transactions: [{ ...newTx, id: Date.now().toString() }, ...state.transactions]
  })),

  updateTransaction: (updatedTx) => set((state) => ({
    transactions: state.transactions.map(t => t.id === updatedTx.id ? updatedTx : t)
  })),
}));
