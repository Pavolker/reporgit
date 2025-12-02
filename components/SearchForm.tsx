import React, { useState } from 'react';

interface SearchFormProps {
  onSearch: (username: string, token: string) => void;
  loading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, loading }) => {
  const [username, setUsername] = useState('');
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username.trim(), token.trim());
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto mb-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl bg-slate-800 p-6 shadow-xl border border-slate-700">
        <div>
          <label htmlFor="username" className="mb-1 block text-sm font-medium text-slate-400">
            GitHub Username <span className="text-red-500">*</span>
          </label>
          <input
            id="username"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. facebook"
            className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>

        <div className="relative">
          <div className="flex justify-between items-center mb-1">
             <label htmlFor="token" className="text-sm font-medium text-slate-400">
              Personal Access Token <span className="text-xs font-normal text-indigo-400">(Required for Private Repos)</span>
            </label>
            <button 
              type="button" 
              onClick={() => setShowToken(!showToken)}
              className="text-xs text-indigo-400 hover:text-indigo-300"
            >
              {showToken ? 'Hide' : 'Show'} field
            </button>
          </div>
          
          {showToken && (
            <div className="animate-fade-in">
              <input
                id="token"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ghp_..."
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
              />
              <p className="mt-2 text-xs text-slate-500">
                Your token is used only for this session to fetch your repositories and is not stored. 
                Generate one in GitHub Settings {'>'} Developer settings.
              </p>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !username}
          className="mt-2 w-full rounded-lg bg-indigo-600 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/50 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:shadow-none"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="h-5 w-5 animate-spin text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              Connecting...
            </span>
          ) : (
            'Buscar Repositórios'
          )}
        </button>
      </form>
    </div>
  );
};
