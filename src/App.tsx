import { useState } from 'react';
import { ViewState } from './types';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MultiOmicsDashboard } from './components/dashboard/MultiOmicsDashboard';
import { HealingProtocolSimulation } from './components/simulation/HealingProtocolSimulation';
import { GlobalCooperationPortal } from './components/portal/GlobalCooperationPortal';
import { PlatformGuidelines } from './components/guidelines/PlatformGuidelines';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('guidelines');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    setIsSidebarOpen(false); // Close sidebar on navigate in mobile
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <MultiOmicsDashboard />;
      case 'simulation':
        return <HealingProtocolSimulation />;
      case 'portal':
        return <GlobalCooperationPortal />;
      case 'guidelines':
        return <PlatformGuidelines />;
      default:
        return <MultiOmicsDashboard />;
    }
  };

  return (
    <div className="flex flex-col w-full h-screen bg-slate-950 font-sans text-slate-200 overflow-hidden">
      <Header currentView={currentView} />
      <main className="flex flex-1 overflow-hidden p-4 gap-4 relative">
        <Sidebar 
          currentView={currentView} 
          onNavigate={handleNavigate} 
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
        
        <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
          {/* Overlay for mobile sidebar */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-30 md:hidden transition-opacity"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          <div className="flex-1 overflow-auto scroll-smooth">
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both">
               {renderView()}
            </div>
          </div>
        </div>
      </main>

      {/* Footer Info Bar */}
      <footer className="h-8 px-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
        <div className="flex gap-4 hidden sm:flex">
          <span>ENCRYPTION: AES-256-Ω</span>
          <span>LATENCY: 12ms</span>
          <span>UPTIME: 324:14:55</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-indigo-500">OPEN SOURCE PROJECT - MIT LICENSE</span>
          <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden hidden sm:block">
            <div className="h-full bg-slate-600 w-1/2"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
