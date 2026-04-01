import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = ['Housing', 'Income', 'Food', 'Utilities', 'Entertainment', 'Health', 'Transport', 'Shopping', 'Other'];

export function TransactionModal({ isOpen, onClose, onSave, initialData }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: 'Other',
    type: 'Expense',
    amount: ''
  });

  // Effect to load initialData when editing
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          ...initialData,
          amount: initialData.amount.toString() // String for input
        });
      } else {
        // Reset for valid "new" state
        setFormData({
          date: new Date().toISOString().split('T')[0],
          description: '',
          category: 'Other',
          type: 'Expense',
          amount: ''
        });
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;

    onSave({
      ...formData,
      amount: parseFloat(formData.amount) || 0
    });
    onClose();
  };

  const isEditing = !!initialData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <label className="absolute -z-10 -right-20 -top-20 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl opacity-50 pointer-events-none" />
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/50">
          <h2 className="text-xl font-semibold text-white tracking-tight">
            {isEditing ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button 
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-1.5 cursor-pointer">Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700/60 text-white rounded-xl focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
              >
                <option value="Expense">Expense</option>
                <option value="Income">Income</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-1.5 cursor-pointer">Date</label>
              <input 
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700/60 text-white rounded-xl focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5 cursor-pointer">Description</label>
            <input 
              type="text"
              required
              placeholder="e.g. Weekly Groceries"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full bg-slate-950/50 border border-slate-700/60 text-white rounded-xl focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-1.5 cursor-pointer">Amount ($)</label>
              <input 
                type="number"
                step="0.01"
                min="0"
                required
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700/60 text-white rounded-xl focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-1.5 cursor-pointer">Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700/60 text-white rounded-xl focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 mt-2 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-95 cursor-pointer"
            >
              {isEditing ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
