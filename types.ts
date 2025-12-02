export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  license: {
    key: string;
    name: string;
    spdx_id: string;
    url: string | null;
  } | null;
  owner: {
    login: string;
    avatar_url: string;
  };
}

export interface UserProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface AIAnalysisResult {
  tagline: string;
  summary: string;
  techStackAnalysis: string;
  improvementTips: string[];
  difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}

export enum SortOption {
  UPDATED_DESC = 'Last Updated',
  STARS_DESC = 'Most Stars',
  CREATED_DESC = 'Newest',
  NAME_ASC = 'Name (A-Z)'
}