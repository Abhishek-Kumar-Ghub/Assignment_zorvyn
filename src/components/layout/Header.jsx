import React from 'react';
import { Shield, Bell, Menu } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function Header({ onOpenMobileMenu }) {
  const { role, setRole, activeView } = useAppStore();

  return (
    <header className="h-16 md:h-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 w-full transition-all shrink-0">
      <div className="flex items-center gap-3">
        {/* Hamburger Menu Icon for Mobile */}
        <button 
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 -ml-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl md:text-2xl font-semibold text-white tracking-tight">{activeView}</h1>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <button className="text-slate-400 hover:text-white transition-colors relative hidden sm:block">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full border border-slate-900"></span>
        </button>

        <div className="h-8 w-px bg-slate-800 hidden sm:block"></div>

        <div className="flex flex-col text-right">
          <label className="text-[10px] md:text-xs text-slate-500 mb-0.5 uppercase tracking-wider hidden sm:block">Role</label>
          <div className="flex items-center gap-1 md:gap-2 bg-slate-800/80 border border-slate-700 rounded-lg px-2 py-1 md:px-3 md:py-1.5 hover:border-slate-600 transition-colors">
            <Shield className={`w-3 h-3 md:w-4 md:h-4 ${role === 'Admin' ? 'text-indigo-400' : 'text-slate-400'}`} />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="bg-transparent text-xs md:text-sm font-medium text-white border-none outline-none focus:ring-0 cursor-pointer appearance-none md:pr-4 relative"
            >
              <option value="Viewer" className="bg-slate-800 text-white">Viewer</option>
              <option value="Admin" className="bg-slate-800 text-white">Admin</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
