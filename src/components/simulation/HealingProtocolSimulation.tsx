import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function generateSimulationData(tick: number, running: boolean) {
  return Array.from({ length: 30 }).map((_, i) => {
    const x = tick + i;
    const pathogen = Math.max(0, 100 - (x * 2) + Math.sin(x) * 10);
    const immunity = Math.min(100, (x * 1.5) + Math.cos(x) * 5);
    const efficacy = running ? Math.min(95, 30 + (x * 1.8)) : 30;
    
    return { time: x, pathogen, immunity, efficacy };
  });
}

export function HealingProtocolSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const [data, setData] = useState(() => generateSimulationData(0, false));

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTick(t => {
          const nextTick = t + 1;
          setData(generateSimulationData(nextTick, true));
          return nextTick;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-6">
      <Card className="overflow-hidden border-indigo-900/30">
        <CardHeader className="bg-indigo-900/10 flex-row">
          <CardTitle className="flex items-center gap-2">
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            Treatment Simulation
          </CardTitle>
          <div className="text-[10px] font-mono text-slate-400 italic">Test Run #12</div>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3 flex items-center justify-center py-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
              <div className={`absolute inset-0 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 ${isRunning ? 'animate-spin' : 'rotate-45'}`}></div>
              <div className="text-center">
                <p className="text-2xl font-bold font-mono text-slate-200">
                  {Math.round(data[data.length - 1].efficacy)}%
                </p>
                <p className="text-[8px] uppercase tracking-widest text-slate-500 mt-1">Success Rate</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div>
              <div className="flex justify-between text-[10px] mb-1 font-medium">
                <span className="text-slate-300">Cell Recovery Speed</span>
                <span className="text-emerald-400 font-mono">+1.44x</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                 <div className="w-4/5 h-full bg-emerald-500 transition-all duration-500" style={{ width: `${Math.min(100, data[data.length-1].immunity)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1 font-medium">
                <span className="text-slate-300">Disease Reduction</span>
                <span className="text-indigo-400 font-mono">Tracking</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${Math.max(10, 100 - data[data.length-1].pathogen)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1 font-medium">
                <span className="text-slate-300">Immune System Health</span>
                <span className="text-amber-400 font-mono">{isRunning ? 'Stabilizing...' : 'Idle'}</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: isRunning ? '65%' : '33%' }}></div>
              </div>
            </div>
            
            <div className="mt-2 p-2 bg-slate-950 border border-slate-800 rounded flex flex-col sm:flex-row items-center justify-between gap-3">
               <span className="text-[10px] font-mono text-slate-500">
                 {isRunning ? 'TEST_IN_PROGRESS...' : 'SYSTEM_READY'}
               </span>
               <div className="flex gap-2 w-full sm:w-auto">
                 <button 
                  onClick={() => setIsRunning(!isRunning)}
                  className="flex-1 sm:flex-none px-4 py-1.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/40 hover:bg-indigo-500/30 text-[10px] font-medium rounded transition"
                 >
                   {isRunning ? 'PAUSE TEST' : 'START TEST'}
                 </button>
                 <button 
                  onClick={() => { setIsRunning(false); setTick(0); setData(generateSimulationData(0, false)); }}
                  className="px-3 py-1.5 bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 text-[10px] font-medium rounded transition"
                 >
                   RESET
                 </button>
               </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Systemic Response Matrix</CardTitle>
        </CardHeader>
        <CardContent className="h-64 pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorImmunity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPathogen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <YAxis stroke="#475569" tick={{fill: '#475569', fontSize: 10}} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '4px', fontSize: '10px' }}
                labelStyle={{ display: 'none' }}
              />
              <Area type="monotone" dataKey="immunity" name="Immune Strength" stroke="#10b981" fillOpacity={1} fill="url(#colorImmunity)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="pathogen" name="Disease Level" stroke="#f43f5e" fillOpacity={1} fill="url(#colorPathogen)" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
