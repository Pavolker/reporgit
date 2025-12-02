import React, { useEffect, useState, useCallback } from 'react';
import { GithubRepo, AIAnalysisResult } from '../types';
import { analyzeRepository } from '../services/geminiService';

interface AnalysisModalProps {
  repo: GithubRepo | null;
  onClose: () => void;
}

export const AnalysisModal: React.FC<AnalysisModalProps> = ({ repo, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalysis = useCallback(async () => {
    if (!repo) return;
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeRepository(repo);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze repository');
    } finally {
      setLoading(false);
    }
  }, [repo]);

  useEffect(() => {
    if (repo) {
      fetchAnalysis();
    } else {
      setResult(null);
    }
  }, [repo, fetchAnalysis]);

  if (!repo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-700 px-6 py-4 bg-slate-900/50">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-indigo-400">✦</span> AI Insights: {repo.name}
          </h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-700 hover:text-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
              <p className="mt-4 animate-pulse text-indigo-300">Consulting Gemini 2.5 Flash...</p>
            </div>
          ) : error ? (
            <div className="rounded-lg bg-red-500/10 p-4 text-center text-red-400 border border-red-500/20">
              <p className="font-semibold">Analysis Failed</p>
              <p className="text-sm mt-1">{error}</p>
              <button 
                onClick={fetchAnalysis}
                className="mt-3 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded text-sm transition-colors"
              >
                Retry
              </button>
            </div>
          ) : result ? (
            <div className="space-y-6">
              
              {/* Tagline */}
              <div className="rounded-xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 p-5 border border-indigo-500/30">
                <h3 className="text-sm font-medium uppercase tracking-wider text-indigo-400">Tagline</h3>
                <p className="mt-2 text-xl font-semibold text-white italic">"{result.tagline}"</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                   <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-2">Summary</h3>
                   <p className="text-slate-200 leading-relaxed">{result.summary}</p>
                </div>
                 <div>
                   <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-2">Tech Stack Verdict</h3>
                   <p className="text-slate-200 leading-relaxed">{result.techStackAnalysis}</p>
                </div>
              </div>

              <div className="rounded-lg bg-slate-900/50 p-5 border border-slate-700">
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3">Suggested Improvements</h3>
                <ul className="space-y-2">
                  {result.improvementTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-400">{idx + 1}</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end pt-2">
                 <div className="inline-flex items-center gap-2 rounded-full border border-slate-600 px-3 py-1 bg-slate-700">
                    <span className="text-xs text-slate-400">Estimated Complexity:</span>
                    <span className={`text-sm font-bold ${
                      result.difficultyLevel === 'Advanced' ? 'text-red-400' : 
                      result.difficultyLevel === 'Intermediate' ? 'text-yellow-400' : 'text-green-400'
                    }`}>{result.difficultyLevel}</span>
                 </div>
              </div>

            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};