import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/Card';

const activeNodes = [
  { id: 'N-01', location: 'Geneva Clinic', org: 'Public Health Team', status: 'CONNECTED', type: 'emerald' },
  { id: 'N-02', location: 'Boston Labs', org: 'Medical Research Center', status: 'COMPUTING', type: 'indigo' },
  { id: 'N-03', location: 'Kyoto Labs', org: 'Stem Cell Unit', status: 'CONNECTED', type: 'emerald' },
  { id: 'N-04', location: 'Nairobi Hub', org: 'Global Health Archive', status: 'SYNCING...', type: 'amber' },
  { id: 'N-05', location: 'São Paulo Office', org: 'Environmental Health', status: 'OFFLINE', type: 'slate' },
];

const typeClasses: Record<string, string> = {
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  slate: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

export function GlobalCooperationPortal() {
  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Connected Computers", val: "1,248", sub: "+12 this week", glow: "text-indigo-400" },
          { label: "Active Researchers", val: "45.2k", sub: "Online now: 3,492", glow: "text-indigo-400" },
          { label: "Shared Anonymous Data", val: "8.9PB", sub: "Open source access", glow: "text-slate-500" },
          { label: "Global Agreement", val: "99.8%", sub: "Distributed validation", glow: "text-emerald-400" }
        ].map((stat, i) => (
           <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
              <h4 className="text-[10px] text-slate-500 uppercase font-semibold mb-2">{stat.label}</h4>
              <div className="text-2xl font-mono text-slate-200">{stat.val}</div>
              <p className={`text-[10px] mt-1 ${stat.glow} font-medium`}>{stat.sub}</p>
           </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Nodes List */}
        <Card>
          <CardHeader>
            <CardTitle>Active Global Partners</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 overflow-hidden">
            {activeNodes.map(node => (
              <div key={node.id} className="p-3 bg-slate-800/30 rounded border border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-200">{node.location}</p>
                  <p className="text-[10px] text-slate-400">{node.org}</p>
                </div>
                <div className={`px-2 py-0.5 rounded-full ${typeClasses[node.type] || typeClasses.slate} text-[9px] border font-medium tracking-wider`}>
                  {node.status}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Proposals / Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Global Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 border border-indigo-500/20 bg-indigo-500/5 rounded-lg mb-4">
              <p className="text-[11px] font-semibold text-indigo-300">Proposal: Share Open Source Tools</p>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Distribute our core diagnostic tools to rural clinics. Make advanced medicine available to all. Requires 95% agreement.
              </p>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 bg-indigo-600/20 hover:bg-indigo-600/30 transition border border-indigo-500/40 text-[10px] text-indigo-200 font-medium py-1.5 rounded">VOTE YES</button>
                <button className="flex-1 bg-slate-800 hover:bg-slate-700 transition text-[10px] text-slate-300 font-medium py-1.5 rounded">ABSTAIN</button>
              </div>
            </div>
            
            <div className="p-4 border border-emerald-500/20 bg-emerald-500/5 rounded-lg">
              <p className="text-[11px] font-semibold text-emerald-300">Update: Improved Patient Privacy</p>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Upgrading security to guarantee your health data can never leave your device while still contributing to global research.
              </p>
              <div className="mt-3 text-[10px] text-emerald-500/70 font-mono">
                [UPDATE LIVE]
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
