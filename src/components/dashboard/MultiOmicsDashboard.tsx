import { UploadCloud, Terminal } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'DNA Data', mapped: 98, variants: 4 },
  { name: 'Proteins', mapped: 85, variants: 12 },
  { name: 'Metabolism', mapped: 76, variants: 8 },
  { name: 'Tests', mapped: 92, variants: 3 },
];

export function MultiOmicsDashboard() {
  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 pb-6">
      {/* Manifesto Banner */}
      <section className="col-span-1 lg:col-span-12 bg-slate-900 border border-slate-800 rounded-xl p-4 md:p-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-500" />
            Open Healthcare for Everyone
          </h2>
          <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed mt-2 max-w-4xl">
            The era of closed medical research is ending. Kairon-Omega is an open tool designed to solve complex health problems together. By making this platform public, we are moving from private, slow medicine to global cooperation. Your data stays completely secure and private on your own device, while the patterns and lessons learned help heal people everywhere.
          </p>
        </div>
        <div className="text-left md:text-right shrink-0 flex flex-col items-start md:items-end w-full md:w-auto mt-4 md:mt-0">
           <div className="text-[10px] font-mono text-indigo-400 mb-2 flex items-center gap-2">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             PRIVACY GUARD: ACTIVE
           </div>
           <button className="px-5 py-2 w-full md:w-auto text-[10px] uppercase font-bold tracking-widest bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors shadow-lg shadow-indigo-500/20">
             View Open Source Code
           </button>
        </div>
      </section>

      <section className="col-span-1 lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl flex flex-col">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-slate-200">
            <span className="w-1 h-3 bg-indigo-500"></span>
            Upload Health Data
          </h2>
          <button className="px-3 py-1 text-[10px] bg-indigo-600 rounded hover:bg-indigo-500 transition-colors text-white font-medium">UPLOAD DATA</button>
        </div>
        
        <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-950/50 p-3 border border-slate-800 rounded-lg flex flex-col justify-between">
            <p className="text-[10px] text-slate-500 uppercase">DNA (Genomics)</p>
            <p className="text-2xl font-mono text-indigo-400 py-1">4.2M</p>
            <p className="text-[10px] text-emerald-500">+12% Sequence Integrity</p>
          </div>
          <div className="bg-slate-950/50 p-3 border border-slate-800 rounded-lg flex flex-col justify-between">
            <p className="text-[10px] text-slate-500 uppercase">Proteins</p>
            <p className="text-2xl font-mono text-amber-400 py-1">182k</p>
            <p className="text-[10px] text-slate-400">Processing Activity</p>
          </div>
          <div className="bg-slate-950/50 p-3 border border-slate-800 rounded-lg flex flex-col justify-between">
            <p className="text-[10px] text-slate-500 uppercase">Metabolism</p>
            <p className="text-2xl font-mono text-cyan-400 py-1">64.1%</p>
            <p className="text-[10px] text-rose-500">Review Recommended</p>
          </div>
          
          <div className="col-span-1 sm:col-span-3 bg-slate-950 p-2 md:p-3 rounded border border-slate-800 text-[11px] font-mono overflow-y-auto h-32 md:h-40">
            <div className="text-indigo-500 mb-2 border-b border-slate-800 pb-2 flex justify-between items-center">
              <span>[SYSTEM LOG: PROCESSING DATA SECURELY]</span>
              <span className="text-xs">v0.9.2-open</span>
            </div>
            <div className="opacity-70 leading-relaxed text-slate-300 space-y-1">
              <p className="text-emerald-400">&gt; Securing patient data on local device... DONE</p>
              <p className="text-indigo-300">&gt; Reading DNA, protein, and health indicators... DONE</p>
              <p>&gt; Looking for helpful patterns to share with researchers... DONE</p>
              <p className="italic text-slate-400">"Your personal information is safe. Only the puzzle pieces are shared."</p>
              <p className="text-rose-400">&gt; Ready for global collaboration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upload Section - preserving functionality but updating styling */}
      <section className="col-span-1 lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl flex flex-col">
         <div className="p-4 border-b border-slate-800 bg-slate-900/50 rounded-t-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-200">Import Data</h2>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <div className="border border-dashed border-slate-800 hover:border-indigo-500/50 transition-colors rounded-xl p-4 flex flex-col items-center justify-center bg-slate-950/50 cursor-pointer flex-1 min-h-[160px]">
            <div className="w-12 h-12 rounded bg-indigo-500/10 flex items-center justify-center mb-3 text-indigo-400 border border-indigo-500/20 shadow-lg shadow-indigo-500/5">
              <UploadCloud className="w-6 h-6" />
            </div>
            <h3 className="font-medium text-slate-200 text-[11px] mb-1">Upload Health Files</h3>
            <p className="text-[9px] text-slate-500 text-center max-w-[200px]">
              Drag and drop your genetic or health data files here. We support all secure formats.
            </p>
          </div>
        </div>
      </section>
      
      {/* Chart Section */}
      <section className="col-span-1 lg:col-span-12 bg-slate-900 border border-slate-800 rounded-xl flex flex-col">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 rounded-t-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-200">Data Processing Efficiency</h2>
        </div>
        <div className="h-64 p-4 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: '#1e293b80'}}
                contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '4px', fontSize: '10px' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="mapped" name="Analyzed %" fill="#6366f1" radius={[2, 2, 0, 0]} barSize={32} />
              <Bar dataKey="variants" name="Findings (k)" fill="#38bdf8" radius={[2, 2, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
