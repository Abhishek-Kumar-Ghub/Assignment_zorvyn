import React from 'react';
import { LayoutDashboard, Receipt, PieChart, Wallet, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Transactions', icon: Receipt },
  { name: 'Insights', icon: PieChart },
];

export function Sidebar({ isOpen, onClose }) {
  const { activeView, setActiveView } = useAppStore();

  const handleNavClick = (name) => {
    setActiveView(name);
    if (onClose) onClose(); // Close mobile menu after clicking
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 h-full bg-slate-900 border-r border-slate-800 text-slate-300 transition-transform duration-300 ease-in-out flex flex-col
        md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">FinDash</span>
          </div>
          {/* Mobile Close Button */}
          <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white p-1 cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navigation.map((item) => {
            const isActive = activeView === item.name;
            const Icon = item.icon;
            
            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`flex items-center w-full gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-indigo-500/10 text-indigo-400' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 mt-auto">
          <div className="px-4 py-3 rounded-xl bg-slate-800/50 flex items-center gap-3 hover:bg-slate-800 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold text-white shrink-0">
              U
            </div>
            <div className="flex flex-col text-left overflow-hidden w-full">
              <span className="text-sm font-medium text-white truncate">Guest User</span>
              <span className="text-xs text-slate-400 truncate">demo@findash.app</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
