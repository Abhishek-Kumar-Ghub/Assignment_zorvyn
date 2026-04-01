import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { TransactionFilters } from './transactions/TransactionFilters';
import { TransactionTable } from './transactions/TransactionTable';
import { TransactionModal } from './transactions/TransactionModal';

export default function Transactions() {
  const { transactions, role, addTransaction, updateTransaction } = useAppStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc'); 

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const categories = useMemo(() => {
    const rawCats = transactions.map(t => t.category);
    return [...new Set(rawCats)].sort();
  }, [transactions]);

  const filteredAndSortedData = useMemo(() => {
    let result = [...transactions];
    if (searchTerm) {
      const lowerQuery = searchTerm.toLowerCase();
      result = result.filter(
        t => t.description.toLowerCase().includes(lowerQuery) || 
             t.category.toLowerCase().includes(lowerQuery)
      );
    }
    if (filterType !== 'All') result = result.filter(t => t.type === filterType);
    if (filterCategory !== 'All') result = result.filter(t => t.category === filterCategory);
    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (sortField === 'date') return (new Date(valA).getTime() - new Date(valB).getTime()) * (sortDirection === 'asc' ? 1 : -1);
      if (sortField === 'amount') return (Number(valA) - Number(valB)) * (sortDirection === 'asc' ? 1 : -1);
      if (typeof valA === 'string') return valA.localeCompare(valB) * (sortDirection === 'asc' ? 1 : -1);
      return 0;
    });
    return result;
  }, [transactions, searchTerm, filterType, filterCategory, sortField, sortDirection]);

  const handleSort = (field) => {
    if (sortField === field) setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDirection(field === 'description' ? 'asc' : 'desc'); }
  };

  const openAddModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const openEditModal = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSaveModal = (data) => {
    if (editingTransaction) {
      updateTransaction(data);
    } else {
      addTransaction(data);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-semibold text-white tracking-tight">Transactions</h2>
          <p className="text-slate-400">Manage and view your financial history.</p>
        </div>

        {role === 'Admin' && (
          <button 
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 cursor-pointer active:bg-indigo-700 text-white text-sm font-medium rounded-xl shadow-lg shadow-indigo-500/20 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </button>
        )}
      </div>
      
      <TransactionFilters 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        filterType={filterType}
        setFilterType={setFilterType}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        categories={categories}
      />
      
      <TransactionTable 
        transactions={filteredAndSortedData} 
        sortField={sortField}
        sortDirection={sortDirection}
        handleSort={handleSort}
        onEditClick={openEditModal}
      />

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveModal}
        initialData={editingTransaction}
      />
    </div>
  );
}
