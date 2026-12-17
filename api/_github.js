export const USERNAME = 'MehediXT';

export const THEME = {
  bg: '#1a1b26',
  bgAlt: '#16161e',
  surface: '#24283b',
  border: '#2f3549',
  text: '#c0caf5',
  subtext: '#9aa5ce',
  muted: '#565f89',
  blue: '#7aa2f7',
  cyan: '#7dcfff',
  purple: '#bb9af7',
  green: '#9ece6a',
  yellow: '#e0af68',
  red: '#f7768e',
  orange: '#ff9e64',
  teal: '#73daca',
};

export const LANG_COLORS = {
  'C++': '#f34b7d',
  Python: '#3572A5',
  C: '#555555',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Shell: '#89e051',
  Lua: '#000080',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  Go: '#00ADD8',
  Rust: '#dea584',
};

const FALLBACK_USER = {
  login: 'MehediXT',
  name: 'Mehedi Mahamud Mahi',
  bio: 'Linux enthusiast, backend & systems builder, and competitive programmer.',
  public_repos: 26,
  followers: 9,
  following: 27,
  created_at: '2025-07-18T00:05:03Z',
};

const FALLBACK_REPOS = [
  { name: 'Terminal_Guardian', language: 'Shell', stargazers_count: 0, forks_count: 0, fork: false, description: 'Keyboard-driven Linux productivity & system guardian TUI with SQLite/PostgreSQL sync and Ollama AI.', html_url: 'https://github.com/MehediXT/Terminal_Guardian' },
  { name: 'Mehedi_dwm', language: 'C', stargazers_count: 0, forks_count: 0, fork: false, description: 'Personal Arch Linux X11 desktop built around suckless dwm, st, and dmenu.', html_url: 'https://github.com/MehediXT/Mehedi_dwm' },
  { name: 'Mydotfiles', language: 'Lua', stargazers_count: 0, forks_count: 0, fork: false, description: 'Keyboard-driven Hyprland, Neovim, and terminal dotfiles for Arch Linux.', html_url: 'https://github.com/MehediXT/Mydotfiles' },
  { name: 'blog_site', language: 'TypeScript', stargazers_count: 0, forks_count: 0, fork: false, description: 'Universe of Ilm — Bilingual (Bangla/English) Next.js Q&A platform with JWT auth and review workflow.', html_url: 'https://github.com/MehediXT/blog_site' },
  { name: 'Book-management-api', language: 'Python', stargazers_count: 0, forks_count: 0, fork: false, description: 'Django REST Framework API with JWT auth, filtering, search, pagination, and throttling.', html_url: 'https://github.com/MehediXT/Book-management-api' },
  { name: 'task-tui', language: 'Shell', stargazers_count: 0, forks_count: 0, fork: false, description: 'Lightweight Bash, SQLite, and dmenu task manager for Linux.', html_url: 'https://github.com/MehediXT/task-tui' },
  { name: 'DSA', language: 'C++', stargazers_count: 0, forks_count: 0, fork: false, description: 'Data structures, algorithms, and competitive programming solutions in C++.', html_url: 'https://github.com/MehediXT/DSA' },
  { name: 'focus-progress-tracker', language: 'Python', stargazers_count: 0, forks_count: 0, fork: false, description: 'Django web app for tracking CP streaks, Deen, and study progress.', html_url: 'https://github.com/MehediXT/focus-progress-tracker' },
];

export function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'MehediXT-Profile-API',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function fetchGitHubData(username = USERNAME) {
  try {
    const headers = getHeaders();
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return { user: FALLBACK_USER, repos: FALLBACK_REPOS, live: false };
    }

    const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);
    return {
      user: user || FALLBACK_USER,
      repos: Array.isArray(repos) && repos.length > 0 ? repos : FALLBACK_REPOS,
      live: true,
    };
  } catch {
    return { user: FALLBACK_USER, repos: FALLBACK_REPOS, live: false };
  }
}

export function computeStats(user, repos) {
  const ownRepos = repos.filter((r) => !r.fork);
  const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = ownRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

  const langCounts = {};
  for (const repo of ownRepos) {
    if (!repo.language) continue;
    // Weight slightly by repo size (capped) so substantial repos count accurately
    const weight = Math.max(1, Math.min(20, Math.round((repo.size || 50) / 80)));
    langCounts[repo.language] = (langCounts[repo.language] || 0) + weight;
  }

  const totalWeight = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, weight]) => ({
      name,
      percent: Math.round((weight / totalWeight) * 1000) / 10,
      color: LANG_COLORS[name] || THEME.blue,
    }));

  const createdYear = user.created_at ? new Date(user.created_at).getFullYear() : 2024;

  return {
    name: user.name || 'Mehedi Mahamud Mahi',
    login: user.login || USERNAME,
    publicRepos: user.public_repos ?? repos.length,
    ownRepos: ownRepos.length,
    totalStars,
    totalForks,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    createdYear,
    languages,
  };
}
