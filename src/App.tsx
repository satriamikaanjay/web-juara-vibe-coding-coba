import { useState, useCallback } from 'react';
import { Sidebar, Footer, EmptyState } from './components/Layout';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { analyzeData } from './services/geminiService';
import { AnalysisResult } from './types';
import { Send, Loader2, Database, Trash2, Maximize2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [rawData, setRawData] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!rawData.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const analysis = await analyzeData(rawData);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError('An error occurred during data processing. Please ensure the data format is valid.');
    } finally {
      setIsLoading(false);
    }
  }, [rawData]);

  const reset = () => {
    setRawData('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="flex h-screen bg-[#0B0E14] text-slate-300 font-sans overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header Bar */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#0B0E14]">
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">Workspace / <span className="text-white">Data Analyzer</span></span>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={reset}
              className="btn-secondary"
            >
              Clear Input
            </button>
            <button 
              onClick={handleAnalyze}
              disabled={isLoading || !rawData.trim()}
              className="btn-primary disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : 'Generate Analysis'}
            </button>
          </div>
        </header>

        {/* Actionable workspace content */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-3 p-6 gap-6">
          {/* Left: Input Payload Area */}
          <section className="lg:col-span-1 flex flex-col gap-6">
            <div className="flex-1 flex flex-col bg-[#151C2C] border border-slate-800 rounded-lg overflow-hidden animate-in slide-in-from-left duration-500">
               <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/50">
                <span className="text-[11px] font-bold uppercase text-slate-400">Raw Data Payload</span>
                <span className="text-[10px] text-slate-500 font-mono italic">
                  {rawData.length} Bytes
                </span>
              </div>
              <textarea
                spellCheck="false"
                value={rawData}
                onChange={(e) => setRawData(e.target.value)}
                placeholder='{ "input": "paste data here..." }'
                className="flex-1 p-4 bg-transparent text-sm font-mono text-emerald-400 resize-none outline-none leading-relaxed"
              />
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-950/20 border border-red-900/40 rounded-lg flex gap-3 text-red-400 text-[11px]"
              >
                <div className="w-1 h-1 rounded-full bg-red-500 mt-1.5 shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}

            <div className="bg-[#151C2C] border border-slate-800 rounded-lg p-5">
              <h3 className="section-label">Engine Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase mb-2">Confidence Level</label>
                  <div className="h-1 bg-slate-800 rounded-full w-full relative">
                    <div className="absolute left-0 top-0 h-full bg-indigo-500 w-[95%]"></div>
                    <div className="absolute left-[95%] top-[-4px] w-3 h-3 bg-white rounded-full border-2 border-indigo-500"></div>
                  </div>
                  <p className="text-right text-[10px] text-slate-500 mt-2">95% Cognitive Match</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right: Intelligence Display Area */}
          <section className="lg:col-span-2 overflow-y-auto custom-scrollbar pr-2">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-32"
                >
                  <div className="w-12 h-12 border-2 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin" />
                  <p className="text-[10px] font-mono text-slate-500 mt-6 tracking-[0.2em] uppercase">Synthesizing intelligence report</p>
                </motion.div>
              ) : result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AnalysisDisplay result={result} />
                </motion.div>
              ) : (
                <EmptyState key="empty" />
              )}
            </AnimatePresence>
          </section>
        </div>

        <Footer />
      </main>
    </div>
  );
}
