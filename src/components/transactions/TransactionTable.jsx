import React from 'react';
import { ArrowUpRight, ArrowDownRight, Edit2, Trash2, ArrowUpDown, Search } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function TransactionTable({ transactions, sortField, sortDirection, handleSort, onEditClick }) {
  const { role, deleteTransaction } = useAppStore();

  const SortIcon = ({ field }) => {
    return <ArrowUpDown className={`w-4 h-4 inline-block ml-1 ${sortField === field ? 'text-indigo-400' : 'text-slate-600 opacity-50 group-hover:opacity-100'}`} />;
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-12 text-center h-64 mt-6 pointer-events-none">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-500">
          <Search className="w-8 h-8 pointer-events-none" />
        </div>
        <h3 className="text-xl font-medium text-white mb-2">No Transactions Found</h3>
        <p className="text-slate-400">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden mt-6 shadow-xl overflow-x-auto">
      <table className="w-full text-sm text-left text-slate-400 min-w-[700px]">
        <thead className="text-xs text-slate-300 uppercase bg-slate-800/50 border-b border-slate-700">
          <tr>
            <th scope="col" className="px-6 py-4 cursor-pointer group hover:text-white transition-colors" onClick={() => handleSort('date')}>
              Date <SortIcon field="date" />
            </th>
            <th scope="col" className="px-6 py-4 cursor-pointer group hover:text-white transition-colors" onClick={() => handleSort('description')}>
              Description <SortIcon field="description" />
            </th>
            <th scope="col" className="px-6 py-4">Category</th>
            <th scope="col" className="px-6 py-4">Status</th>
            <th scope="col" className="px-6 py-4 text-right cursor-pointer group hover:text-white transition-colors" onClick={() => handleSort('amount')}>
              Amount <SortIcon field="amount" />
            </th>
            {role === 'Admin' && <th scope="col" className="px-6 py-4 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, index) => (
            <tr key={t.id} className={`border-b border-slate-800 hover:bg-slate-800/30 transition-colors ${index === transactions.length - 1 ? 'border-none' : ''}`}>
              <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </td>
              <td className="px-6 py-4 font-medium text-white">
                {t.description}
              </td>
              <td className="px-6 py-4">
                <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md text-xs border border-slate-700">
                  {t.category}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className={`flex items-center gap-1.5 text-xs font-medium ${t.type === 'Income' ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {t.type === 'Income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4 text-rose-400" />}
                  {t.type}
                </div>
              </td>
              <td className={`px-6 py-4 text-right font-medium ${t.type === 'Income' ? 'text-emerald-400' : 'text-white'}`}>
                {t.type === 'Income' ? '+' : '-'}${t.amount.toFixed(2)}
              </td>
              {role === 'Admin' && (
                <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                  <button 
                    onClick={() => onEditClick(t)}
                    className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors cursor-pointer" title="Edit"
                  >
                    <Edit2 className="w-4 h-4 pointer-events-none" />
                  </button>
                  <button 
                    onClick={() => deleteTransaction(t.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors cursor-pointer" title="Delete"
                  >
                    <Trash2 className="w-4 h-4 pointer-events-none" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
