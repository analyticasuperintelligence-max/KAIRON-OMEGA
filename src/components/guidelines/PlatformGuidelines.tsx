import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/Card';
import { BookOpen, Shield, Dna, Network, Terminal } from 'lucide-react';

export function PlatformGuidelines() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-4 md:p-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            How to Use Kairon-Omega
          </h2>
          <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed mt-2 max-w-4xl">
            Welcome to the Kairon-Omega platform. This tool helps you analyze health data securely, test potential treatments, and collaborate globally without ever sharing private patient information.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-indigo-900/30">
          <CardHeader className="bg-slate-900/50 pb-4">
            <CardTitle className="flex items-center gap-2">
              <Dna className="w-4 h-4 text-indigo-400" />
              1. Upload Health Data
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              Navigate to the <span className="font-semibold text-slate-200">Data</span> section to safely process medical data on your own computer.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-400">
              <li>Drag and drop datasets into the secure upload area.</li>
              <li>The system will automatically analyze your DNA, protein, and health metrics.</li>
              <li><strong className="text-slate-300">Privacy First:</strong> Your data NEVER leaves your computer. Only the anonymous lessons learned are shared to help others.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-indigo-900/30">
          <CardHeader className="bg-slate-900/50 pb-4">
            <CardTitle className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-indigo-400" />
              2. Find Treatments
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              Navigate to the <span className="font-semibold text-slate-200">Testing</span> section to simulate how different treatments might work against a disease.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-400">
              <li>Adjust the different treatment options using the simple sliders.</li>
              <li>Click <strong className="text-indigo-400">START TEST</strong> to see how quickly the treatment fights the disease.</li>
              <li>Watch the charts to see the balance between fighting disease and keeping the immune system healthy.</li>
              <li>When you find a new combination that works well, you can choose to share the "recipe" with the global network.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-indigo-900/30">
          <CardHeader className="bg-slate-900/50 pb-4">
            <CardTitle className="flex items-center gap-2">
              <Network className="w-4 h-4 text-indigo-400" />
              3. Global Network
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              Navigate to the <span className="font-semibold text-slate-200">Community</span> section to connect with clinics and researchers around the world.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-400">
              <li>See other computers and clinics that are helping solve complex diseases.</li>
              <li>Review new treatment ideas that others have discovered.</li>
              <li>Vote on important updates and agree on new ways to fight global health threats together.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-indigo-900/30 bg-indigo-900/5">
          <CardHeader className="bg-slate-900/50 pb-4">
            <CardTitle className="flex items-center gap-2 text-indigo-300">
              <Shield className="w-4 h-4" />
              Privacy & Security Guaranteed
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              The era of closed, secretive medicine is over. You are controlling this tool safely on your own computer, contributing to a global cure without sacrificing privacy.
            </p>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-[10px] text-slate-500">
              &gt; // SECURITY PROTOCOL<br/>
              &gt; PATIENT DATA STAYS LOCAL<br/>
              &gt; ALL CONNECTIONS ARE ENCRYPTED<br/>
              &gt; ONLY SHARE ANONYMOUS MATHEMATICAL PATTERNS<br/>
              &gt; PROTECT PRIVACY WHILE CURING DISEASE
            </div>
            <p className="italic text-slate-500">Your health data is safe. Your contribution is global.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
