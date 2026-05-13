import { ViewState } from '@/src/types';
import { Bell, Search } from 'lucide-react';

interface HeaderProps {
  currentView: ViewState;
}

export function Header({ currentView }: HeaderProps) {
  return (
    <header className="flex items-center justify-between h-14 px-6 border-b border-slate-800 bg-slate-900/50">
      <div className="flex items-center gap-4">
        {/* Logo block */}
        <div className="w-8 h-8 flex items-center justify-center bg-indigo-600 rounded-md shadow-lg shadow-indigo-500/20 font-bold text-white text-xs">
          KΩ
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-wider text-slate-100 uppercase">
            Kairon-Omega <span className="text-slate-500 font-normal hidden sm:inline-block">Platform</span>
          </h1>
          <p className="text-[10px] text-indigo-400 font-mono hidden sm:block">
            SYSTEM STATUS: ONLINE | PRIVATE & SECURE MODE ACTIVE
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-800/50 border border-slate-700 rounded text-[11px] font-medium text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>LIVE SYNC</span>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-slate-900 border border-slate-800 rounded pl-8 pr-4 py-1 text-[11px] text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all w-48"
            />
          </div>
          <button className="relative p-1.5 rounded hover:bg-slate-800 text-slate-400 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full border border-slate-950" />
          </button>
        </div>

        <div className="text-right hidden sm:block font-medium">
          <p className="text-[10px] text-slate-500">CONNECTED SYSTEMS</p>
          <p className="text-xs font-mono text-slate-200">1,482 ACTIVE</p>
        </div>
      </div>
    </header>
  );
}
