import { USERNAME, computeStats, fetchGitHubData } from './_github.js';

const FEATURED_META = {
  Terminal_Guardian: {
    title: 'Terminal Guardian',
    tag: 'Linux TUI · Bash · AI',
    description:
      'Keyboard-driven Linux productivity & system guardian TUI with SQLite/PostgreSQL offline sync, focus timer, system monitor, and local Ollama AI assistant.',
  },
  Mehedi_dwm: {
    title: 'Mehedi_dwm',
    tag: 'Arch Linux · C · Suckless',
    description:
      'Personal Arch Linux X11 desktop environment built around custom-patched suckless dwm, st, and dmenu for a fast keyboard-first workflow.',
  },
  blog_site: {
    title: 'Universe of Ilm',
    tag: 'Next.js · TypeScript',
    description:
      'Bilingual (Bangla & English) Q&A platform with locale-prefixed routing, JWT refresh-token rotation, and scholar/reviewer publishing workflows.',
  },
  Mydotfiles: {
    title: 'Mydotfiles',
    tag: 'Hyprland · Neovim · Lua',
    description:
      'Reproducible Arch Linux desktop & developer configuration featuring Hyprland, customized terminal, and Neovim in Lua.',
  },
  'Book-management-api': {
    title: 'Book Management API',
    tag: 'Python · Django REST',
    description:
      'Production-style Django REST Framework API with JWT authentication, filtering, searching, ordering, pagination, and rate throttling.',
  },
  'task-tui': {
    title: 'Task TUI',
    tag: 'Bash · SQLite · dmenu',
    description:
      'Lightweight terminal task manager and weekly productivity tracker designed around Linux internals and suckless tools.',
  },
};

export default async function handler(req, res) {
  const { user, repos, live } = await fetchGitHubData(USERNAME);
  const stats = computeStats(user, repos);

  const repoMap = new Map(repos.map((r) => [r.name, r]));
  const featured = Object.entries(FEATURED_META).map(([name, meta]) => {
    const liveRepo = repoMap.get(name);
    return {
      name,
      title: meta.title,
      tag: meta.tag,
      description: meta.description,
      language: liveRepo?.language || meta.tag.split('·')[0].trim(),
      stars: liveRepo?.stargazers_count ?? 0,
      forks: liveRepo?.forks_count ?? 0,
      updatedAt: liveRepo?.updated_at || null,
      url: liveRepo?.html_url || `https://github.com/${USERNAME}/${name}`,
    };
  });

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({
    live,
    stats,
    featured,
  });
}
