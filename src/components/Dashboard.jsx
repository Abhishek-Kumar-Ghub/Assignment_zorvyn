import React from 'react';
import { Wallet, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// --- Mock Data ---
const balanceData = [
  { name: 'Jan', balance: 14000 },
  { name: 'Feb', balance: 16000 },
  { name: 'Mar', balance: 15500 },
  { name: 'Apr', balance: 18000 },
  { name: 'May', balance: 19500 },
  { name: 'Jun', balance: 24562 },
];

const spendingData = [
  { name: 'Housing', value: 1200 },
  { name: 'Food', value: 600 },
  { name: 'Transport', value: 300 },
  { name: 'Entertainment', value: 400 },
  { name: 'Shopping', value: 250 },
];
const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6'];

function SummaryCard({ title, amount, trend, trendValue, icon: Icon, colorClass }) {
  return (
    <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between hover:bg-slate-800/50 transition-colors">
      {/* Decorative gradient blob */}
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20 ${colorClass}`} />
      
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10 mb-4`}>
          <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
        </div>
        <button className="text-slate-500 hover:text-slate-300 transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div>
        <h3 className="text-slate-400 font-medium mb-1">{title}</h3>
        <span className="text-3xl font-bold text-white tracking-tight">{amount}</span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm">
        <span className={`font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
          {trend === 'up' ? '+' : '-'}{trendValue}%
        </span>
        <span className="text-slate-500">vs last month</span>
      </div>
    </div>
  );
}

// Custom Tooltip for Line Chart
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-xl shadow-xl backdrop-blur-md">
        <p className="text-slate-300 text-sm mb-1">{label}</p>
        <p className="text-white font-bold">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Total Balance" 
          amount="$24,562.00" 
          trend="up" 
          trendValue="12.5" 
          icon={Wallet} 
          colorClass="bg-indigo-500 text-indigo-400" 
        />
        <SummaryCard 
          title="Total Income" 
          amount="$8,240.50" 
          trend="up" 
          trendValue="8.2" 
          icon={TrendingUp} 
          colorClass="bg-emerald-500 text-emerald-400" 
        />
        <SummaryCard 
          title="Total Expenses" 
          amount="$3,420.25" 
          trend="down" 
          trendValue="4.1" 
          icon={TrendingDown} 
          colorClass="bg-rose-500 text-rose-400" 
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
        {/* Balance Trend Line Chart */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-white">Balance Trend</h2>
            <select className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={balanceData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="#818cf8" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#818cf8', strokeWidth: 2, stroke: '#1e293b' }} 
                  activeDot={{ r: 6, strokeWidth: 0 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending Breakdown Pie Chart */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 flex flex-col">
          <h2 className="text-xl font-semibold text-white mb-6">Spending</h2>
          <div className="flex-1 w-full min-h-[220px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingData}
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label inside Pie */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-slate-400 text-xs">Total</span>
              <span className="text-white font-bold text-lg">$2,750</span>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
            {spendingData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span className="text-slate-300 truncate" title={item.name}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
