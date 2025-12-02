import React from 'react';
import { GithubRepo } from '../types';

interface RepoListProps {
  repos: GithubRepo[];
  onAnalyze: (repo: GithubRepo) => void;
}

export const RepoList: React.FC<RepoListProps> = ({ repos, onAnalyze }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-800">
      <table className="min-w-full divide-y divide-slate-700">
        <thead className="bg-slate-900/50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400">Name</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400">Visibility</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400">Stars</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400">Forks</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400">Language</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400">Updated</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {repos.map(repo => (
            <tr key={repo.id} className="hover:bg-slate-700/30">
              <td className="px-4 py-3 text-sm">
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:text-indigo-400 truncate inline-block max-w-[28rem]">
                  {repo.name}
                </a>
                {repo.description && (
                  <div className="mt-1 text-xs text-slate-400 truncate max-w-[28rem]">{repo.description}</div>
                )}
              </td>
              <td className="px-4 py-3 text-xs">
                {repo.private ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-700 bg-amber-900/20 px-2 py-0.5 text-amber-400">Private</span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-700 px-2 py-0.5 text-slate-300">Public</span>
                )}
              </td>
              <td className="px-4 py-3 text-sm text-slate-200">{repo.stargazers_count}</td>
              <td className="px-4 py-3 text-sm text-slate-200">{repo.forks_count}</td>
              <td className="px-4 py-3 text-sm text-slate-200">{repo.language || '—'}</td>
              <td className="px-4 py-3 text-sm text-slate-200">{new Date(repo.updated_at).toLocaleDateString()}</td>
              <td className="px-4 py-3 text-right">
                <button onClick={() => onAnalyze(repo)} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600/10 px-3 py-1.5 text-sm font-medium text-indigo-400 hover:bg-indigo-600 hover:text-white">
                  Insights
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
