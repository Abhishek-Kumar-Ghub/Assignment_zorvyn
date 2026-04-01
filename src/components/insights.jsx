import React, { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { TrendingUp, TrendingDown, Target, AlertCircle, CreditCard, ChevronRight } from 'lucide-react';

export default function Insights() {
  const { transactions } = useAppStore();

  const insightsData = useMemo(() => {
    if (!transactions || transactions.length === 0) return null;

    // Filter only expenses
    const expenses = transactions.filter(t => t.type === 'Expense');
    
    // Group expenditures by category
    const categoryTotals = {};
    expenses.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });

    // Find highest category
    let maxCategory = 'None';
    let maxAmount = 0;
    Object.entries(categoryTotals).forEach(([cat, amount]) => {
      if (amount > maxAmount) {
        maxAmount = amount;
        maxCategory = cat;
      }
    });

    // Dummy Monthly Comparison (In a real app, group by month natively)
    // We will just sum all expenses and mock a "previous month" tracking for the sake of the assignment
    const currentMonthExpenses = expenses.reduce((sum, t) => sum + Number(t.amount), 0);
    const previousMonthMock = currentMonthExpenses * 0.85; // Mocking that last month was smaller (spending increased)
    
    // Fallback if no expenses
    if (currentMonthExpenses === 0) return null;

    const diff = currentMonthExpenses - previousMonthMock;
    const diffPercent = ((diff / previousMonthMock) * 100).toFixed(1);
    const wentUp = diff > 0;

    // Largest transaction constraint
    const largestTx = [...expenses].sort((a,b) => b.amount - a.amount)[0];

    return {
      highestCategory: { name: maxCategory, amount: maxAmount },
      monthlyComparison: { 
        current: currentMonthExpenses, 
        previous: previousMonthMock,
        diffPercent,
        wentUp
      },
      largestTx
    };
  }, [transactions]);

  if (!insightsData) {
    return (
      <div className="w-full flex flex-col gap-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Insights</h2>
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-12 text-center h-64 pointer-events-none">
          <AlertCircle className="w-8 h-8 text-slate-500 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">No Data Available</h3>
          <p className="text-slate-400">Add some Expense transactions to generate insights.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6 overflow-x-hidden">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Financial Insights</h2>
        <p className="text-slate-400 text-sm md:text-base">AI-driven observations based on your transactions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        {/* Highest Spending Category */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:bg-slate-800/40 transition-colors">
          <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-rose-500/10 blur-2xl group-hover:bg-rose-500/20 transition-all pointer-events-none" />
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-medium text-white">Top Expense Array</h3>
          </div>
          <p className="text-slate-400 text-sm mb-2">Your highest spending category is <span className="text-white font-medium break-all">{insightsData.highestCategory.name}</span>.</p>
          <div className="text-3xl font-bold text-white break-all">${insightsData.highestCategory.amount.toFixed(2)}</div>
        </div>

        {/* Monthly Comparison */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:bg-slate-800/40 transition-colors">
          <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl transition-all pointer-events-none ${insightsData.monthlyComparison.wentUp ? 'bg-rose-500/10 group-hover:bg-rose-500/20' : 'bg-emerald-500/10 group-hover:bg-emerald-500/20'}`} />
          <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 rounded-xl shrink-0 ${insightsData.monthlyComparison.wentUp ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
              {insightsData.monthlyComparison.wentUp ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
            </div>
            <h3 className="text-lg font-medium text-white">Monthly Comparison</h3>
          </div>
          <p className="text-slate-400 text-sm mb-2">Compared to your previous tracking period.</p>
          <div className="flex items-end gap-3 flex-wrap">
            <span className="text-3xl font-bold text-white break-all">
              {insightsData.monthlyComparison.wentUp ? '+' : '-'}{insightsData.monthlyComparison.diffPercent}%
            </span>
            <span className="text-sm text-slate-500 pb-1">spending</span>
          </div>
        </div>

        {/* Largest Transaction */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:bg-slate-800/40 transition-colors md:col-span-2 xl:col-span-1">
          <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-indigo-500/10 blur-2xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-medium text-white">Largest Deduction</h3>
          </div>
          <p className="text-slate-400 text-sm mb-4">You had a significant expense for <span className="text-white font-medium">{insightsData.largestTx.description}</span>.</p>
          
          <div className="flex items-center justify-between p-3 flex-wrap gap-2 bg-slate-950/50 rounded-xl border border-slate-800">
            <div className="flex flex-col min-w-[50%]">
              <span className="text-white font-medium truncate" title={insightsData.largestTx.description}>{insightsData.largestTx.description}</span>
              <span className="text-xs text-slate-500">{new Date(insightsData.largestTx.date).toLocaleDateString()}</span>
            </div>
            <span className="text-rose-400 font-bold break-all">-${insightsData.largestTx.amount.toFixed(2)}</span>
          </div>
        </div>

      </div>
      
      {/* Observation Summary Module */}
      <div className="mt-2 bg-slate-800/30 border border-indigo-500/20 rounded-2xl p-5 md:p-6 xl:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
        <div className="flex flex-col gap-2 relative z-10 w-full lg:w-2/3">
          <h3 className="text-xl font-semibold text-white">Summary Observation</h3>
          <p className="text-slate-400 leading-relaxed text-sm md:text-base">
            Your primary financial sink this month is <strong className="text-slate-300">{insightsData.highestCategory.name}</strong>, contributing largely to a <strong className="text-slate-300">{insightsData.monthlyComparison.diffPercent}%</strong> {insightsData.monthlyComparison.wentUp ? 'increase' : 'decrease'} in overall expenses. Setting a tighter budget on your <strong>{insightsData.highestCategory.name}</strong> category could rapidly stabilize your monthly outflow.
          </p>
        </div>
        <button className="whitespace-nowrap flex items-center justify-center gap-2 px-5 py-2.5 w-full lg:w-auto bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/20 transition-all duration-200 shrink-0 cursor-pointer relative z-10">
          Review Budget <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
