import React, { useState, useMemo } from 'react';
import { GithubRepo, UserProfile, SortOption } from './types';
import { fetchUserRepos, fetchUserProfile } from './services/githubService';
import { RepoCard } from './components/RepoCard';
import { RepoList } from './components/RepoList';
import { SearchForm } from './components/SearchForm';
import { AnalysisModal } from './components/AnalysisModal';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analyzingRepo, setAnalyzingRepo] = useState<GithubRepo | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.UPDATED_DESC);
  const [visibilityFilter, setVisibilityFilter] = useState<'all' | 'public' | 'private'>('all');
  const [filterQuery, setFilterQuery] = useState('');
  const [usedToken, setUsedToken] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');

  const privateCount = useMemo(() => repos.filter(r => r.private).length, [repos]);
  const publicCount = useMemo(() => repos.filter(r => !r.private).length, [repos]);
  const totalCount = repos.length;

  const handleSearch = async (username: string, token: string) => {
    setLoading(true);
    setError(null);
    setProfile(null);
    setRepos([]);
    setUsedToken(Boolean(token));
    
    try {
      const [userProfile, userRepos] = await Promise.all([
        fetchUserProfile(username, token),
        fetchUserRepos(username, token)
      ]);
      setProfile(userProfile);
      setRepos(userRepos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const sortedAndFilteredRepos = useMemo(() => {
    let filtered = repos;
    
    // Text Filter
    if (filterQuery) {
      const lowerQ = filterQuery.toLowerCase();
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(lowerQ) || 
        (r.description && r.description.toLowerCase().includes(lowerQ)) ||
        (r.language && r.language.toLowerCase().includes(lowerQ))
      );
    }

    // Visibility Filter
    if (visibilityFilter !== 'all') {
      filtered = filtered.filter(r => 
        visibilityFilter === 'private' ? r.private : !r.private
      );
    }

    // Sort
    return [...filtered].sort((a, b) => {
      switch (sortOption) {
        case SortOption.UPDATED_DESC:
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case SortOption.STARS_DESC:
          return b.stargazers_count - a.stargazers_count;
        case SortOption.CREATED_DESC:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case SortOption.NAME_ASC:
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [repos, filterQuery, sortOption, visibilityFilter]);

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <div className="mx-auto relative flex h-16 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <img src="/centauro.jpg" alt="Centauro" className="h-8 w-8 rounded" />
            <h1 className="text-xl font-bold tracking-tight text-white">Repositorios Github - MDH</h1>
            <img src="/mdh.gif" alt="MDH" className="h-8 w-8 rounded" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!profile && !loading && (
           <div className="flex min-h-[60vh] flex-col items-center justify-center">
             <div className="mb-8 text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Explorador de Repositórios
              </h2>
              <p className="mt-4 max-w-xl text-lg text-slate-400">
                Faça a pesquisa dos repositórios do seu Github
              </p>
             </div>
             <SearchForm onSearch={handleSearch} loading={loading} />
           </div>
        )}

        {loading && !profile && (
          <div className="flex h-[50vh] flex-col items-center justify-center gap-4">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-500"></div>
            <p className="text-slate-400 animate-pulse">Connecting to GitHub...</p>
          </div>
        )}

        {error && !profile && !loading && (
          <div className="mx-auto max-w-md rounded-xl bg-red-900/20 p-6 text-center border border-red-500/20">
            <svg className="mx-auto h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            <h3 className="mt-2 text-lg font-medium text-red-400">Connection Failed</h3>
            <p className="mt-1 text-slate-300">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
            >
              Try Again
            </button>
          </div>
        )}

        {profile && (
          <div className="animate-fade-in-up">
            {/* Profile Header */}
            <div className="mb-10 flex flex-col items-center gap-6 rounded-2xl border border-slate-700 bg-slate-800/50 p-6 sm:flex-row sm:p-8">
              <img src={profile.avatar_url} alt={profile.login} className="h-24 w-24 rounded-full border-4 border-slate-700 shadow-xl" />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-3xl font-bold text-white">{profile.name || profile.login}</h2>
                <p className="text-indigo-400">@{profile.login}</p>
                {profile.bio && <p className="mt-2 max-w-2xl text-slate-300">{profile.bio}</p>}
                <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-4 text-sm font-medium text-slate-400">
                  <div className="flex items-center gap-1">
                    <span className="text-white">{publicCount}</span> Public Repos
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-white">{privateCount}</span> Private Repos
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-white">{totalCount}</span> Total Repos
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-white">{profile.followers}</span> Followers
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-white">{profile.following}</span> Following
                  </div>
                  {repos.some(r => r.private) && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-700 bg-amber-900/20 px-3 py-1 text-amber-400">Privados incluídos</span>
                  )}
                  {usedToken && !repos.some(r => r.private) && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-700 px-3 py-1 text-slate-300">Nenhum privado encontrado</span>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                 <button 
                   onClick={() => {
                     setProfile(null);
                     setRepos([]);
                   }}
                   className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                 >
                   Sign Out / Search New
                 </button>
              </div>
            </div>

            {/* Filters & Controls */}
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-md">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg className="h-5 w-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <input
                  type="text"
                  placeholder="Filter repositories..."
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  className="block w-full rounded-lg border border-slate-700 bg-slate-800 py-2.5 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-slate-400 whitespace-nowrap">View:</label>
                <select
                  value={visibilityFilter}
                  onChange={(e) => setVisibilityFilter(e.target.value as any)}
                  className="w-full sm:w-auto rounded-lg border border-slate-700 bg-slate-800 py-2 pl-3 pr-8 text-sm text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="all">All Repos</option>
                  <option value="public">Public Only</option>
                  <option value="private">Private Only</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-slate-400 whitespace-nowrap">Sort by:</label>
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="w-full sm:w-auto rounded-lg border border-slate-700 bg-slate-800 py-2 pl-3 pr-8 text-sm text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {Object.values(SortOption).map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-slate-400 whitespace-nowrap">Layout:</label>
                <select
                  value={viewMode}
                  onChange={(e) => setViewMode(e.target.value as any)}
                  className="w-full sm:w-auto rounded-lg border border-slate-700 bg-slate-800 py-2 pl-3 pr-8 text-sm text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="cards">Cards</option>
                  <option value="list">List</option>
                </select>
              </div>
              </div>
            </div>

            {sortedAndFilteredRepos.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center">
                 <p className="text-slate-400">No repositories found matching your criteria.</p>
              </div>
            ) : (
              viewMode === 'cards' ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedAndFilteredRepos.map(repo => (
                    <RepoCard 
                      key={repo.id} 
                      repo={repo} 
                      onAnalyze={setAnalyzingRepo} 
                    />
                  ))}
                </div>
              ) : (
                <RepoList repos={sortedAndFilteredRepos} onAnalyze={setAnalyzingRepo} />
              )
            )}
          </div>
        )}
      </main>
      
      {analyzingRepo && (
        <AnalysisModal 
          repo={analyzingRepo} 
          onClose={() => setAnalyzingRepo(null)} 
        />
      )}
    </div>
  );
};

export default App;
