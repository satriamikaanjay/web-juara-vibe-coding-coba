import ReactMarkdown from 'react-markdown';
import { AnalysisResult } from '../types';
import { CheckCircle2, TrendingUp, AlertCircle, ClipboardList, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface AnalysisDisplayProps {
  result: AnalysisResult;
}

export function AnalysisDisplay({ result }: AnalysisDisplayProps) {
  return (
    <div className="space-y-6 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-card border-l-2 border-l-indigo-500"
      >
        <h3 className="section-label mb-4">Executive Summary</h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {result.summary}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="dashboard-card"
        >
          <h3 className="section-label mb-4">Trends & Patterns</h3>
          <div className="space-y-3">
            {result.trends.map((trend, i) => (
              <div key={i} className="p-3 bg-slate-900/30 rounded border border-slate-800/50">
                <h4 className="text-xs font-bold text-white mb-1 flex items-center gap-2">
                  <span className="text-indigo-500">•</span>
                  {trend.title}
                </h4>
                <p className="text-[11px] text-slate-500 leading-snug">{trend.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-6"
        >
          <div className="dashboard-card flex-1">
             <h3 className="section-label mb-4">Integrity & Quality</h3>
             <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-indigo-900/10 border border-indigo-900/20 p-3 rounded flex flex-col justify-center">
                   <span className="text-[10px] text-indigo-400 uppercase font-bold">Accuracy</span>
                   <span className="text-lg font-bold text-white mt-1">{result.cleanup.dataQualityScore}%</span>
                </div>
                <div className="bg-emerald-900/10 border border-emerald-900/20 p-3 rounded flex flex-col justify-center">
                   <span className="text-[10px] text-emerald-400 uppercase font-bold">Status</span>
                   <span className="text-lg font-bold text-white mt-1">OK</span>
                </div>
                <div className="bg-amber-900/10 border border-amber-900/20 p-3 rounded flex flex-col justify-center">
                   <span className="text-[10px] text-amber-400 uppercase font-bold">Cleaning</span>
                   <span className="text-lg font-bold text-white mt-1">100%</span>
                </div>
             </div>
             <div className="space-y-1.5 ">
                {result.cleanup.issuesResolved.map((issue, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] text-slate-500">
                    <CheckCircle2 className="w-3 h-3 text-indigo-500" />
                    {issue}
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-card"
      >
        <h3 className="section-label mb-4">Strategic Recommendations</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.recommendations.map((rec, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800/80 p-3 rounded">
              <p className="text-[11px] font-semibold text-white mb-1">Observation {i+1}</p>
              <p className="text-[10px] text-slate-500">{rec}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="dashboard-card"
      >
        <h3 className="section-label mb-4">Data Preview (Cleaned)</h3>
        <div className="bg-slate-950/50 rounded p-4 border border-slate-800/50 overflow-x-auto text-[11px] font-mono whitespace-pre text-emerald-400/80">
          <ReactMarkdown>{result.cleanup.cleanedPreview}</ReactMarkdown>
        </div>
      </motion.div>
    </div>
  );
}
