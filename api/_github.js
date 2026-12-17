export const USERNAME = 'MehediXT';

export const THEME = {
  bg: '#1a1b26',
  bgAlt: '#16161e',
  surface: '#24283b',
  border: '#2f3549',
  divider: '#484f58',
  text: '#e6edf3',
  subtext: '#c9d1d9',
  muted: '#8b949e',
  blue: '#58a6ff',
  cyan: '#7dcfff',
  purple: '#bb9af7',
  green: '#9ece6a',
  yellow: '#e0af68',
  red: '#f7768e',
  orange: '#ff9e64',
  ringTrack: '#2d3748',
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
  { name: 'Terminal_Guardian', language: 'Shell', stargazers_count: 0, forks_count: 0, fork: false, size: 120 },
  { name: 'Mehedi_dwm', language: 'C', stargazers_count: 0, forks_count: 0, fork: false, size: 180 },
  { name: 'Mydotfiles', language: 'Lua', stargazers_count: 0, forks_count: 0, fork: false, size: 100 },
  { name: 'blog_site', language: 'TypeScript', stargazers_count: 0, forks_count: 0, fork: false, size: 220 },
  { name: 'Book-management-api', language: 'Python', stargazers_count: 0, forks_count: 0, fork: false, size: 160 },
  { name: 'task-tui', language: 'Shell', stargazers_count: 0, forks_count: 0, fork: false, size: 90 },
  { name: 'DSA', language: 'C++', stargazers_count: 0, forks_count: 0, fork: false, size: 200 },
  { name: 'focus-progress-tracker', language: 'Python', stargazers_count: 0, forks_count: 0, fork: false, size: 150 },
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

export async function fetchActivityCounts(username = USERNAME) {
  try {
    const headers = getHeaders();
    const [prRes, issueRes] = await Promise.all([
      fetch(`https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:pr&per_page=1`, { headers }),
      fetch(`https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:issue&per_page=1`, { headers }),
    ]);
    const prs = prRes.ok ? (await prRes.json()).total_count ?? 0 : 0;
    const issues = issueRes.ok ? (await issueRes.json()).total_count ?? 0 : 0;
    return { prs, issues };
  } catch {
    return { prs: 0, issues: 0 };
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatShortDate(isoDate, includeYear = false) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const mon = MONTHS[(m || 1) - 1] || 'Jan';
  return includeYear ? `${mon} ${d}, ${y}` : `${mon} ${d}`;
}

export async function fetchContributions(username = USERNAME) {
  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      headers: {
        'User-Agent': 'MehediXT-Profile-API',
        Accept: 'text/html',
      },
    });
    if (!res.ok) throw new Error('Failed to fetch contributions');
    const html = await res.text();

    // Map element id -> date
    const idToDate = new Map();
    const tdRegex = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="([^"]+)"[^>]*>/g;
    let m;
    while ((m = tdRegex.exec(html)) !== null) {
      idToDate.set(m[2], m[1]);
    }
    // Also handle attribute order where id comes before data-date
    const tdRegexAlt = /<td[^>]*id="([^"]+)"[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
    while ((m = tdRegexAlt.exec(html)) !== null) {
      idToDate.set(m[1], m[2]);
    }

    // Parse tooltip counts
    const dayMap = new Map();
    const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
    while ((m = tipRegex.exec(html)) !== null) {
      const date = idToDate.get(m[1]);
      if (!date) continue;
      const text = m[2].trim();
      const numMatch = text.match(/^(\d+)\s+contribution/);
      const count = numMatch ? parseInt(numMatch[1], 10) : 0;
      dayMap.set(date, count);
    }

    // Ensure every date is present
    for (const date of idToDate.values()) {
      if (!dayMap.has(date)) dayMap.set(date, 0);
    }

    const days = Array.from(dayMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({ date, count }));

    if (days.length === 0) throw new Error('No contribution days parsed');

    const totalContributions = days.reduce((s, d) => s + d.count, 0);
    const firstActive = days.find((d) => d.count > 0)?.date || days[0].date;
    const lastDay = days[days.length - 1];

    // Longest streak
    let longestLen = 0;
    let longestStart = '';
    let longestEnd = '';
    let curLen = 0;
    let curStart = '';

    for (const d of days) {
      if (d.count > 0) {
        if (curLen === 0) curStart = d.date;
        curLen++;
        if (curLen >= longestLen) {
          longestLen = curLen;
          longestStart = curStart;
          longestEnd = d.date;
        }
      } else {
        curLen = 0;
      }
    }

    // Current streak (count back from today; if today is 0, allow yesterday as active streak or 0)
    let currentLen = 0;
    let currentStart = lastDay.date;
    let currentEnd = lastDay.date;
    let idx = days.length - 1;
    if (days[idx].count === 0 && idx > 0 && days[idx - 1].count > 0) {
      idx--;
      currentEnd = days[idx].date;
    }
    while (idx >= 0 && days[idx].count > 0) {
      currentStart = days[idx].date;
      currentLen++;
      idx--;
    }

    return {
      totalContributions,
      firstDate: firstActive,
      todayDate: lastDay.date,
      currentStreak: currentLen,
      currentStart: currentLen > 0 ? currentStart : lastDay.date,
      currentEnd: currentLen > 0 ? currentEnd : lastDay.date,
      longestStreak: longestLen,
      longestStart,
      longestEnd,
      live: true,
    };
  } catch {
    return {
      totalContributions: 120,
      firstDate: '2025-07-18',
      todayDate: new Date().toISOString().slice(0, 10),
      currentStreak: 1,
      currentStart: new Date().toISOString().slice(0, 10),
      currentEnd: new Date().toISOString().slice(0, 10),
      longestStreak: 7,
      longestStart: '2025-11-01',
      longestEnd: '2025-11-07',
      live: false,
    };
  }
}

export function computeRank({ commits, prs, issues, stars, followers }) {
  const score = commits * 1 + prs * 8 + issues * 4 + stars * 15 + followers * 3;
  if (score >= 1500) return { grade: 'S', progress: 0.94 };
  if (score >= 900) return { grade: 'A+', progress: 0.85 };
  if (score >= 550) return { grade: 'A', progress: 0.76 };
  if (score >= 350) return { grade: 'A-', progress: 0.68 };
  if (score >= 220) return { grade: 'B+', progress: 0.58 };
  if (score >= 120) return { grade: 'B', progress: 0.46 };
  if (score >= 60) return { grade: 'C+', progress: 0.34 };
  return { grade: 'C', progress: 0.24 };
}

export function computeStats(user, repos) {
  const ownRepos = repos.filter((r) => !r.fork);
  const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = ownRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

  const oneYearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
  const contributedTo = ownRepos.filter((r) => {
    if (!r.pushed_at) return true;
    return new Date(r.pushed_at).getTime() >= oneYearAgo;
  }).length;

  const langCounts = {};
  for (const repo of ownRepos) {
    if (!repo.language) continue;
    const weight = Math.max(1, Math.min(20, Math.round((repo.size || 50) / 80)));
    langCounts[repo.language] = (langCounts[repo.language] || 0) + weight;
  }

  const totalWeight = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, weight]) => ({
      name,
      percent: Math.round((weight / totalWeight) * 10000) / 100,
      color: LANG_COLORS[name] || THEME.blue,
    }));

  const createdYear = user.created_at ? new Date(user.created_at).getFullYear() : 2025;

  return {
    name: user.name || 'Mehedi Mahamud Mahi',
    login: user.login || USERNAME,
    publicRepos: user.public_repos ?? repos.length,
    ownRepos: ownRepos.length,
    contributedTo: contributedTo || ownRepos.length,
    totalStars,
    totalForks,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    createdYear,
    languages,
  };
}
