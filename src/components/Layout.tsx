import { BarChart3, Database, History, Cpu, Wifi, CpuIcon } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col hidden lg:flex">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">InsightEngine</h1>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div>
          <p className="section-label px-2">Analysis History</p>
          <div className="space-y-1">
            <div className="px-3 py-2 bg-slate-800 text-white rounded-md text-sm border-l-2 border-indigo-500 flex items-center gap-2">
              <History className="w-3.5 h-3.5 text-indigo-400" />
              Current Session
            </div>
          </div>
        </div>
        <div>
          <p className="section-label px-2">Engine Models</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2 px-3 py-2 text-sm text-indigo-400 font-medium">
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
              Gemini 1.5 Pro
            </div>
          </div>
        </div>
      </nav>
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-2 rounded hover:bg-slate-800 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-200">SA</div>
          <div className="text-[10px] font-medium leading-tight">
            <p className="text-white">Senior Analyst</p>
            <p className="text-slate-500">Workspace Active</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Footer() {
  return (
    <footer className="h-8 bg-[#0F172A] border-t border-slate-800 px-6 flex items-center justify-between text-[10px] text-slate-500">
      <div className="flex gap-4">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 
          API Connected
        </span>
        <span className="font-mono uppercase tracking-tighter">ID: #GX-INST-92</span>
      </div>
      <div className="flex gap-4">
        <span className="flex items-center gap-1.5 text-slate-400">
          <CpuIcon className="w-3 h-3" />
          Powered by Gemini 1.5 Pro
        </span>
      </div>
    </footer>
  );
}

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700">
      <div className="bg-slate-900/50 p-6 rounded-full mb-6 border border-slate-800">
        <Database className="w-12 h-12 text-slate-700" />
      </div>
      <h2 className="text-2xl font-semibold text-white mb-2">Workspace Empty</h2>
      <p className="text-slate-500 max-w-sm text-sm">
        Provide raw data payload on the left panel to initialize the engine's cognitive analysis.
      </p>
    </div>
  );
}
