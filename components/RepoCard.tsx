import React from 'react';
import { GithubRepo } from '../types';

interface RepoCardProps {
  repo: GithubRepo;
  onAnalyze: (repo: GithubRepo) => void;
}

const LanguageColor: Record<string, string> = {
  TypeScript: 'bg-blue-600',
  JavaScript: 'bg-yellow-500',
  Python: 'bg-green-600',
  Java: 'bg-orange-600',
  HTML: 'bg-orange-500',
  CSS: 'bg-blue-500',
  Go: 'bg-cyan-600',
  Rust: 'bg-red-700',
  Vue: 'bg-emerald-500',
  React: 'bg-blue-400',
  C: 'bg-gray-600',
  'C++': 'bg-pink-600',
  'C#': 'bg-purple-600',
};

export const RepoCard: React.FC<RepoCardProps> = ({ repo, onAnalyze }) => {
  const langColor = repo.language ? (LanguageColor[repo.language] || 'bg-slate-500') : 'bg-slate-500';

  // Simplified view for Private Repositories as requested ("basto o nome")
  if (repo.private) {
    return (
      <div className="group flex flex-col justify-between rounded-xl border border-slate-700 bg-slate-800/60 p-5 shadow-sm hover:border-amber-500/40 hover:bg-slate-800 transition-all h-full">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 overflow-hidden">
             <svg className="h-4 w-4 flex-shrink-0 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
             <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-200 hover:text-amber-400 truncate" title={repo.name}>
               {repo.name}
             </a>
          </div>
          <span className="text-[10px] uppercase tracking-wider text-amber-600 font-bold border border-amber-900/30 bg-amber-900/10 px-2 py-0.5 rounded ml-2 whitespace-nowrap">Private</span>
        </div>
        
        {/* Minimal metadata just to fill space gently */}
        <div className="mb-4 text-xs text-slate-500 flex items-center gap-2">
           <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
        </div>

        <button
          onClick={() => onAnalyze(repo)}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-slate-700/50 py-2 text-sm font-medium text-slate-300 hover:bg-indigo-600 hover:text-white transition-all"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          Insights
        </button>
      </div>
    );
  }

  // Full view for Public Repositories
  return (
    <div className="group relative flex flex-col justify-between rounded-xl border border-slate-700 bg-slate-800 p-5 shadow-sm transition-all hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20 h-full">
      <div>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 overflow-hidden mr-2">
             <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-white hover:text-indigo-400 transition-colors truncate block" title={repo.name}>
              {repo.name}
            </a>
          </div>
          <div className="flex items-center gap-3 text-slate-400 flex-shrink-0">
             <span className="flex items-center gap-1 text-sm">
               <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
               {repo.stargazers_count}
             </span>
             <span className="flex items-center gap-1 text-sm">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
               {repo.forks_count}
             </span>
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-300 line-clamp-2 h-10">
          {repo.description || 'No description available for this repository.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {repo.language && (
            <span className="flex items-center gap-1.5 rounded-full bg-slate-700/50 px-2.5 py-1 text-xs text-slate-200">
              <span className={`h-2 w-2 rounded-full ${langColor}`}></span>
              {repo.language}
            </span>
          )}
          <span className="rounded-full bg-slate-700/50 px-2.5 py-1 text-xs text-slate-400">
             Updated {new Date(repo.updated_at).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-700 pt-4">
        <button
          onClick={() => onAnalyze(repo)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600/10 py-2 text-sm font-medium text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          Gemini Insights
        </button>
      </div>
    </div>
  );
};