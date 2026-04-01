import React from 'react';
import { Search, Filter } from 'lucide-react';

export function TransactionFilters({ searchTerm, setSearchTerm, filterType, setFilterType, filterCategory, setFilterCategory, categories }) {
  return (
    <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-lg">
      <div className="relative w-full md:w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="text-slate-500 w-5 h-5" />
        </div>
        <input
          type="text"
          className="bg-slate-950 border border-slate-700 text-white text-sm rounded-xl focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5 placeholder-slate-500 transition-colors"
          placeholder="Search descriptions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex gap-3 w-full md:w-auto">
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 focus-within:border-indigo-500 transition-colors flex-1 md:flex-none">
          <Filter className="w-4 h-4 text-slate-500" />
          <select 
            className="bg-transparent text-sm text-slate-300 border-none outline-none w-full"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 focus-within:border-indigo-500 transition-colors flex-1 md:flex-none">
          <select 
            className="bg-transparent text-sm text-slate-300 border-none outline-none w-full"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
