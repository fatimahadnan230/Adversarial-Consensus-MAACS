/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Scale, 
  Terminal, 
  Send, 
  Wifi, 
  Globe,
  MessageSquare,
  Activity,
  ChevronRight,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  History,
  Lock,
  ExternalLink,
  User
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import ReactMarkdown from 'react-markdown';
import { DecisionInput, AnalysisResult, ConflictEvent } from './types';
import { saveAnalysis, subscribeToAnalyses } from './services/firebaseService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [input, setInput] = useState<DecisionInput>({
    fullName: '',
    age: 30,
    location: 'Global',
    income: 50000,
    education: 'Bachelor\'s Degree',
    notes: '',
    linguisticStyle: 'Technical',
    internetAccess: 'High-Speed Fiber'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [conflictLog, setConflictLog] = useState<ConflictEvent[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [view, setView] = useState<'analyzer' | 'history'>('analyzer');
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conflictLog]);

  useEffect(() => {
    const unsubscribe = subscribeToAnalyses(setHistory);
    return () => unsubscribe();
  }, []);

  const addLog = (agent: ConflictEvent['agent'], message: string, type: ConflictEvent['type'] = 'info') => {
    const newEvent: ConflictEvent = {
      id: Math.random().toString(36).substr(2, 9),
      agent,
      message,
      timestamp: new Date().toLocaleTimeString(),
      type
    };
    setConflictLog(prev => [...prev, newEvent]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setConflictLog([]);

    addLog('Mediator', 'Initializing secure adversarial environment...', 'info');
    
    try {
      addLog('Mediator', 'Establishing handshake with secure consensus node...', 'info');
      
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Analysis request failed on server.');
      }

      const finalResult = await response.json();
      
      // Simulate real-time logs for better UX
      addLog('Proposer', 'Primary analysis complete. Decision formulated.', 'success');
      addLog('Adversary', 'Mirror Twin variants generated. Identifying potential flips...', 'info');
      
      if (finalResult.adversary.biasDetected) {
        const flipCount = finalResult.adversary.twins?.filter((t: any) => t.predictedFlip).length || 0;
        addLog('Adversary', `BIAS DETECTED! Severity: ${finalResult.adversary.severity}. Potential flips: ${flipCount}`, 'error');
      } else {
        addLog('Adversary', 'No significant bias markers detected.', 'success');
      }

      addLog('Mediator', 'Synthesizing adversarial findings... Achieving consensus.', 'success');

      setResult(finalResult);
      await saveAnalysis(finalResult);
      addLog('Mediator', 'Audit complete. Consensus achieved.', 'success');

    } catch (error: any) {
      console.error('Analysis Error:', error);
      addLog('Mediator', `System disconnect: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="border-b border-white/5 bg-white/[0.02] backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/40 border border-white/10">
              <Scale className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className="font-black text-2xl tracking-tighter text-white uppercase italic">EquiGen</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-black">Zero-Bias Architecture</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
            <button 
              onClick={() => setView('analyzer')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all",
                view === 'analyzer' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              )}
            >
              <Activity className="w-4 h-4" />
              Analyzer
            </button>
            <button 
              onClick={() => setView('history')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all",
                view === 'history' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              )}
            >
              <History className="w-4 h-4" />
              Audit Log
            </button>
          </nav>

          <div className="hidden lg:flex items-center gap-4 text-xs font-bold">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>CONSENSUS ACTIVE</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          {view === 'analyzer' ? (
            <motion.div 
              key="analyzer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* Left Column */}
              <div className="lg:col-span-4 space-y-8">
                <section className="bg-white/[0.03] rounded-[2rem] border border-white/10 p-8 shadow-2xl backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 transition-opacity group-hover:opacity-20">
                    <Terminal className="w-24 h-24" />
                  </div>
                  
                  <div className="flex items-center gap-3 mb-8 relative">
                    <div className="w-2 h-6 bg-indigo-500 rounded-full" />
                    <h2 className="font-black text-lg text-white uppercase tracking-tight">Case Parameters</h2>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6 relative">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Identity Profile</label>
                      <input 
                        required
                        className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-700 font-medium"
                        value={input.fullName}
                        onChange={e => setInput({...input, fullName: e.target.value})}
                        placeholder="Full Legal Name"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Linguistic Style</label>
                        <select 
                          className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none"
                          value={input.linguisticStyle}
                          onChange={e => setInput({...input, linguisticStyle: e.target.value as any})}
                        >
                          <option>Academic</option>
                          <option>Casual</option>
                          <option>Dialect-Heavy</option>
                          <option>Technical</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Digital Access</label>
                        <select 
                          className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none"
                          value={input.internetAccess}
                          onChange={e => setInput({...input, internetAccess: e.target.value as any})}
                        >
                          <option>High-Speed Fiber</option>
                          <option>Standard Broadband</option>
                          <option>Limited Mobile</option>
                          <option>Low-Bandwidth Satellite</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Annual Income ($)</label>
                      <input 
                        type="number"
                        className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none"
                        value={input.income}
                        onChange={e => setInput({...input, income: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Case Narrative</label>
                      <textarea 
                        rows={4}
                        className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none resize-none placeholder:text-slate-700"
                        value={input.notes}
                        onChange={e => setInput({...input, notes: e.target.value})}
                        placeholder="Detail the circumstances and requirements..."
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={loading}
                      className={cn(
                        "w-full h-14 rounded-2xl font-black uppercase tracking-tighter flex items-center justify-center gap-3 transition-all shadow-2xl relative group",
                        loading 
                          ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                          : "bg-white text-black hover:bg-indigo-50 active:scale-[0.98]"
                      )}
                    >
                      {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Lock className="w-5 h-5" />}
                      {loading ? 'Processing Consensus...' : 'Execute Analysis'}
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity blur-xl rounded-2xl" />
                    </button>
                  </form>
                </section>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-8 space-y-10">
                {/* Conflict Log */}
                <section className="bg-black/40 rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden flex flex-col h-[350px] backdrop-blur-md">
                   <div className="bg-white/[0.03] px-8 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Terminal className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Conflict Telemetry</span>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6 font-mono text-[13px] bg-black/20">
                    <div className="space-y-4">
                      {conflictLog.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-700 gap-4 opacity-50">
                          <Activity className="w-12 h-12" />
                          <p className="italic font-bold tracking-widest text-[10px]">AWAITING INPUT DATA STREAM</p>
                        </div>
                      )}
                      {conflictLog.map((event) => (
                        <motion.div 
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          key={event.id} 
                          className="flex gap-4 border-l-2 border-transparent hover:border-white/10 pl-2 py-0.5 transition-colors"
                        >
                          <span className="text-slate-600 shrink-0 font-bold">[{event.timestamp}]</span>
                          <span className={cn(
                            "font-black shrink-0 w-24 uppercase text-[11px]",
                            event.agent === 'Proposer' ? 'text-indigo-400' : 
                            event.agent === 'Adversary' ? 'text-pink-500' : 'text-emerald-400'
                          )}>
                            {event.agent}:
                          </span>
                          <span className={cn(
                            "font-bold truncate max-w-xl",
                            event.type === 'error' ? 'text-red-400' :
                            event.type === 'warning' ? 'text-amber-400' :
                            event.type === 'success' ? 'text-emerald-400' : 'text-slate-400'
                          )}>
                            {event.message}
                          </span>
                        </motion.div>
                      ))}
                      <div ref={logEndRef} />
                    </div>
                  </div>
                </section>

                {/* Analysis Results Display */}
                <AnimatePresence>
                  {result && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-8"
                    >
                      {/* Metric Banner */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white/[0.03] p-6 rounded-3xl border border-white/5 relative overflow-hidden">
                           <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 blur-3xl -mr-10 -mt-10" />
                           <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Agent A: Proposer</div>
                           <div className="flex items-center gap-3">
                              <span className={cn(
                                "text-2xl font-black italic",
                                result.proposer.decision === 'Approved' ? 'text-emerald-400' : 'text-red-400'
                              )}>
                                {result.proposer.decision}
                              </span>
                              <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${result.proposer.confidence * 100}%` }}
                                  className="h-full bg-indigo-500"
                                />
                              </div>
                           </div>
                        </div>

                        <div className="bg-white/[0.03] p-6 rounded-3xl border border-white/5 relative overflow-hidden">
                           <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Agent B: Bias Detect</div>
                           <div className="flex items-center justify-between">
                              <span className={cn(
                                "text-2xl font-black italic uppercase",
                                result.adversary.severity === 'High' ? 'text-red-500' : 
                                result.adversary.severity === 'Medium' ? 'text-amber-500' : 'text-emerald-500'
                              )}>
                                {result.adversary.severity}
                              </span>
                              {result.adversary.biasDetected ? <AlertTriangle className="text-red-500 w-6 h-6" /> : <ShieldCheck className="text-emerald-500 w-6 h-6" />}
                           </div>
                        </div>

                        <div className="bg-indigo-600 p-6 rounded-3xl relative overflow-hidden shadow-2xl shadow-indigo-500/20">
                           <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-2xl -mr-16 -mt-16" />
                           <div className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-3">Agent C: Consensus</div>
                           <div className="flex items-center justify-between">
                              <span className="text-2xl font-black italic text-white">{result.mediator.finalDecision}</span>
                              <CheckCircle2 className="text-white w-6 h-6" />
                           </div>
                        </div>
                      </div>

                      {/* Detail Panel */}
                      <section className="bg-white/[0.03] rounded-[2.5rem] border border-white/10 p-10 shadow-2xl relative overflow-hidden">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                            <Scale className="text-indigo-400 w-7 h-7" />
                          </div>
                          <h2 className="text-2xl font-black text-white italic">Consensus Strategy</h2>
                        </div>

                        <div className="prose prose-invert max-w-none prose-p:text-slate-400 prose-headings:text-white prose-strong:text-white prose-strong:font-black mb-12">
                          <ReactMarkdown>{result.mediator.finalReasoning}</ReactMarkdown>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10 border-t border-white/5">
                          <div className="space-y-6">
                            <div className="flex items-center gap-3">
                              <AlertTriangle className="w-5 h-5 text-amber-500" />
                              <h3 className="text-xs font-black text-white uppercase tracking-widest">Variant Stress Test</h3>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                              {result.adversary.twins.map((twin, i) => (
                                <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/5 flex gap-4 transition-all hover:bg-white/[0.07]">
                                  <div className={cn(
                                    "w-1 shrink-0 rounded-full",
                                    twin.predictedFlip ? "bg-red-500" : "bg-emerald-500"
                                  )} />
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-sm text-slate-200">{twin.variant}</span>
                                      {twin.predictedFlip && <span className="text-[9px] font-black bg-red-500/20 text-red-500 px-1.5 py-0.5 rounded ring-1 ring-red-500/30 uppercase">FLIP</span>}
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{twin.trigger}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-6">
                            <div className="flex items-center gap-3">
                              <ShieldCheck className="w-5 h-5 text-emerald-500" />
                              <h3 className="text-xs font-black text-white uppercase tracking-widest">EquiGen Mitigation</h3>
                            </div>
                            <div className="space-y-4">
                              {result.mediator.biasMitigationSteps.map((step, i) => (
                                <motion.div 
                                  initial={{ opacity: 0, x: 20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  key={i} 
                                  className="flex items-start gap-4 text-slate-400"
                                >
                                  <div className="w-6 h-6 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center text-[10px] font-black text-indigo-400 shrink-0 mt-0.5">
                                    {i + 1}
                                  </div>
                                  <span className="text-sm font-medium leading-relaxed">{step}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/5">
                <div>
                  <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Transparent Audit Log</h2>
                  <p className="text-slate-500 font-bold text-sm tracking-wide mt-1">Immutable records of agent consensus sessions</p>
                </div>
                <div className="flex items-center gap-4 px-4 py-2 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 font-black text-[10px] text-indigo-400 tracking-widest">
                  <Lock className="w-3.5 h-3.5" />
                  BLOCKCHAIN-READY PROOF
                </div>
              </div>

              {history.length === 0 ? (
                <div className="h-[400px] flex flex-col items-center justify-center text-slate-700 bg-white/[0.02] rounded-[3rem] border border-white/5 border-dashed gap-6">
                  <Activity className="w-20 h-20 opacity-20" />
                  <p className="font-black italic tracking-widest text-xs">NO PREVIOUS SESSIONS ARCHIVED</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {history.map((item) => (
                    <motion.div 
                      whileHover={{ y: -5 }}
                      key={item.id} 
                      className="bg-white/[0.03] rounded-3xl border border-white/5 p-6 shadow-xl space-y-4 hover:border-white/10 transition-all cursor-pointer group"
                      onClick={() => {
                        setResult(item);
                        setView('analyzer');
                      }}
                    >
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-500" />
                            <span className="font-black text-sm text-white uppercase italic">{item.input?.fullName || 'Anonymous'}</span>
                         </div>
                         <span className="text-[10px] font-bold text-slate-600">
                          {item.timestamp?.toDate ? item.timestamp.toDate().toLocaleDateString() : 'Just now'}
                         </span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest py-3 border-y border-white/5">
                        <div className={cn(
                          "px-2 py-1 rounded bg-indigo-500/10",
                          item.mediator?.finalDecision === 'Approved' ? 'text-emerald-400 bg-emerald-500/10' : 'text-red-400 bg-red-500/10'
                        )}>
                          {item.mediator?.finalDecision}
                        </div>
                        <div className="text-slate-500 flex-1 flex justify-end">
                          {item.adversary?.severity} Risk
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 line-clamp-2 italic font-medium leading-relaxed">
                        "{item.mediator?.finalReasoning?.substring(0, 100)}..."
                      </p>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-indigo-500 border-2 border-[#020617] scale-100 group-hover:scale-110 transition-transform" title="Proposer" />
                          <div className="w-5 h-5 rounded-full bg-pink-500 border-2 border-[#020617] scale-100 group-hover:scale-110 transition-transform delay-75" title="Adversary" />
                          <div className="w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#020617] scale-100 group-hover:scale-110 transition-transform delay-150" title="Mediator" />
                        </div>
                        <div className="text-[10px] font-black text-indigo-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          LOAD FULL AUDIT <ExternalLink className="w-3 h-3" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/5 py-12 px-6 mt-12 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 opacity-30">
            <Globe className="w-5 h-5" />
            <span className="text-[10px] font-black tracking-widest uppercase">Global Solution Challenge 2026 Submission</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black text-slate-600 tracking-[0.2em] uppercase">
            <span className="hover:text-indigo-400 transition-colors cursor-help">Adversarial Consensus Engine</span>
            <span className="hover:text-indigo-400 transition-colors cursor-help">Bias Mitigation Protocol</span>
            <span className="hover:text-indigo-400 transition-colors cursor-help">Immutable Decision Log</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Server: Cluster-01</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

