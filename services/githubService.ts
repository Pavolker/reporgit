import { GithubRepo, UserProfile } from '../types';

const BASE_URL = 'https://api.github.com';

export const fetchUserProfile = async (username: string, token?: string): Promise<UserProfile> => {
  const headers: HeadersInit = {
    'Accept': 'application/vnd.github.v3+json',
  };

  if (token) {
    headers['Authorization'] = `token ${token}`;
  }

  const response = await fetch(`${BASE_URL}/users/${username}`, { headers });
  
  if (!response.ok) {
    if (response.status === 404) throw new Error('User not found');
    if (response.status === 401) throw new Error('Invalid token or unauthorized');
    if (response.status === 403) throw new Error('Rate limit exceeded');
    throw new Error('Failed to fetch user profile');
  }

  return response.json();
};

const buildHeaders = (token?: string): HeadersInit => {
  const h: HeadersInit = { Accept: 'application/vnd.github.v3+json' };
  if (token) h['Authorization'] = `token ${token}`;
  return h;
};

const fetchAllPages = async (baseUrl: string, headers: HeadersInit): Promise<GithubRepo[]> => {
  const all: GithubRepo[] = [];
  let page = 1;
  for (;;) {
    const response = await fetch(`${baseUrl}&page=${page}`, { headers });
    if (!response.ok) throw new Error('Failed to fetch repositories');
    const chunk = await response.json();
    if (!Array.isArray(chunk) || chunk.length === 0) break;
    all.push(...chunk);
    const link = response.headers.get('Link') || '';
    if (!link.includes('rel="next"')) break;
    page += 1;
  }
  return all;
};

export const fetchUserRepos = async (username: string, token?: string): Promise<GithubRepo[]> => {
  const headers = buildHeaders(token);
  let baseUrl = `${BASE_URL}/users/${username}/repos?sort=updated&per_page=100`;
  if (token) {
    try {
      const userResponse = await fetch(`${BASE_URL}/user`, { headers });
      if (userResponse.ok) {
        const userData = await userResponse.json();
        if (String(userData.login || '').toLowerCase() === username.toLowerCase()) {
          baseUrl = `${BASE_URL}/user/repos?sort=updated&per_page=100&visibility=all&affiliation=owner,collaborator,organization_member`;
        } else {
          const targetResponse = await fetch(`${BASE_URL}/users/${username}`, { headers });
          if (targetResponse.ok) {
            const targetData = await targetResponse.json();
            if (targetData.type === 'Organization') {
              baseUrl = `${BASE_URL}/orgs/${username}/repos?sort=updated&per_page=100&type=all`;
            } else {
              const all = await fetchAllPages(
                `${BASE_URL}/user/repos?sort=updated&per_page=100&visibility=all&affiliation=owner,collaborator,organization_member`,
                headers
              );
              return all.filter(r => String(r.owner?.login || '').toLowerCase() === username.toLowerCase());
            }
          }
        }
      }
    } catch {}
  }
  return fetchAllPages(baseUrl, headers);
};
