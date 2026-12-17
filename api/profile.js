import { USERNAME, computeStats, fetchGitHubData } from './_github.js';

const IMPORTANT_REPOS = [
  {
    name: 'Terminal_Guardian',
    title: 'Terminal Guardian',
    tag: 'Bash · SQLite · Ollama',
    description:
      'Keyboard-driven Linux productivity & system guardian TUI with SQLite/PostgreSQL offline sync, focus timer, system monitor, and local Ollama AI assistant.',
  },
  {
    name: 'Mehedi_dwm',
    title: 'Mehedi_dwm',
    tag: 'C · Arch Linux · Suckless',
    description:
      'Personal Arch Linux X11 desktop built around custom source builds of dwm, st, and dmenu for a fast keyboard-first workflow.',
  },
  {
    name: 'blog_site',
    title: 'Universe of Ilm',
    tag: 'TypeScript · Next.js',
    description:
      'Bilingual (Bangla & English) Q&A platform with locale-prefixed routing, JWT refresh-token rotation, and scholar/reviewer publishing workflows.',
  },
  {
    name: 'Mydotfiles',
    title: 'Mydotfiles',
    tag: 'Lua · Hyprland · Neovim',
    description:
      'Reproducible Arch Linux desktop & developer setup built around Hyprland, a customized terminal, and Neovim in Lua.',
  },
  {
    name: 'Book-management-api',
    title: 'Book Management API',
    tag: 'Python · Django REST',
    description:
      'Django REST Framework API featuring JWT auth, CRUD operations, filtering, searching, ordering, pagination, and rate throttling.',
  },
  {
    name: 'task-tui',
    title: 'Task TUI',
    tag: 'Bash · SQLite · dmenu',
    description:
      'Lightweight terminal task manager and weekly productivity tracker built around Linux internals and suckless tools.',
  },
];

export default async function handler(req, res) {
  const { user, repos, live } = await fetchGitHubData(USERNAME);
  const stats = computeStats(user, repos);
  const repoMap = new Map(repos.map((r) => [r.name, r]));

  const projects = IMPORTANT_REPOS.map((item) => {
    const r = repoMap.get(item.name);
    return {
      ...item,
      language: r?.language || item.tag.split('·')[0].trim(),
      stars: r?.stargazers_count ?? 0,
      forks: r?.forks_count ?? 0,
      url: r?.html_url || `https://github.com/${USERNAME}/${item.name}`,
    };
  });

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ live, stats, projects });
}
