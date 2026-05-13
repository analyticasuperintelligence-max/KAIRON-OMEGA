import { ViewState } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { Menu } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ currentView, onNavigate, isOpen, setIsOpen }: SidebarProps) {
  const navItems: { id: ViewState; category: string; label: string }[] = [
    { id: 'guidelines', category: 'Welcome', label: 'How to Use' },
    { id: 'dashboard', category: 'Data', label: 'Upload Health Data' },
    { id: 'simulation', category: 'Testing', label: 'Find Treatments' },
    { id: 'portal', category: 'Community', label: 'Global Network' },
  ];

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="md:hidden fixed top-3 left-3 z-50 p-1.5 bg-slate-900 rounded border border-slate-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu className="w-4 h-4 text-slate-300" />
      </button>

      {/* Sidebar navigation */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-48 bg-slate-950 border-r border-slate-800 flex flex-col gap-2 p-2 transition-transform duration-300 ease-in-out md:relative md:border-none md:p-0 md:bg-transparent md:translate-x-0 overflow-y-auto",
          isOpen ? "translate-x-0 mt-14 pt-2 pb-4 md:mt-0 md:py-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "p-3 rounded-lg flex flex-col gap-1 cursor-pointer transition-colors border",
                  isActive
                    ? "bg-slate-900 border-indigo-500/30 text-indigo-400"
                    : "hover:bg-slate-900 border-transparent text-slate-400"
                )}
              >
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">
                  {item.category}
                </span>
                <div className="text-sm py-1 font-medium">{item.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-auto p-3 bg-slate-900/30 rounded border border-slate-800 hidden md:block">
          <div className="text-[10px] text-slate-500 mb-2 font-medium">COMPUTER POWER</div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div className="bg-indigo-500 w-3/4 h-full" />
          </div>
          <div className="flex justify-between mt-1 text-[9px] font-mono text-slate-400">
            <span>75%</span>
            <span>12.4 TB/s</span>
          </div>
        </div>
      </aside>
    </>
  );
}
