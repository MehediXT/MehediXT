import { THEME, USERNAME, computeStats, escapeXml, fetchGitHubData } from './_github.js';

export default async function handler(req, res) {
  const username = req.query?.username || USERNAME;
  const { user, repos, live } = await fetchGitHubData(username);
  const stats = computeStats(user, repos);

  const rows = [
    { label: 'Public Repositories', value: stats.publicRepos, color: THEME.blue, icon: '◆' },
    { label: 'Original Projects', value: stats.ownRepos, color: THEME.purple, icon: '◈' },
    { label: 'Total Stars Earned', value: stats.totalStars, color: THEME.yellow, icon: '★' },
    { label: 'Followers / Following', value: `${stats.followers} / ${stats.following}`, color: THEME.green, icon: '◎' },
    { label: 'Member Since', value: stats.createdYear, color: THEME.cyan, icon: '⌘' },
  ];

  const rowsSvg = rows
    .map((row, idx) => {
      const y = 68 + idx * 24;
      return `
      <text x="24" y="${y}" class="mono" font-size="12.5" fill="${row.color}">${row.icon}</text>
      <text x="44" y="${y}" class="mono" font-size="12.5" fill="${THEME.subtext}">${escapeXml(row.label)}</text>
      <text x="416" y="${y}" text-anchor="end" class="mono" font-size="13" font-weight="700" fill="${THEME.text}">${escapeXml(row.value)}</text>`;
    })
    .join('');

  const statusText = live ? 'LIVE' : 'CACHED';
  const statusColor = live ? THEME.green : THEME.yellow;

  const svg = `<svg width="440" height="196" viewBox="0 0 440 196" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(stats.login)} GitHub Stats">
  <style>
    .mono { font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .sans { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  </style>

  <rect x="1" y="1" width="438" height="194" rx="12" fill="${THEME.bg}" stroke="${THEME.border}" stroke-width="1.4"/>

  <!-- Header -->
  <path d="M1 13C1 6.37258 6.37258 1 13 1H427C433.627 1 439 6.37258 439 13V38H1V13Z" fill="${THEME.bgAlt}"/>
  <line x1="1" y1="38" x2="439" y2="38" stroke="${THEME.border}" stroke-width="1"/>
  <circle cx="19" cy="19.5" r="4.5" fill="${THEME.red}"/>
  <circle cx="34" cy="19.5" r="4.5" fill="${THEME.yellow}"/>
  <circle cx="49" cy="19.5" r="4.5" fill="${THEME.green}"/>
  <text x="66" y="23.5" class="mono" font-size="12" font-weight="700" fill="${THEME.blue}">github-stats — @${escapeXml(stats.login)}</text>

  <g transform="translate(368, 10.5)">
    <rect width="54" height="18" rx="9" fill="${THEME.surface}" stroke="${THEME.border}" stroke-width="0.8"/>
    <circle cx="11" cy="9" r="3" fill="${statusColor}"/>
    <text x="19" y="12.5" class="mono" font-size="9.5" fill="${THEME.subtext}">${statusText}</text>
  </g>

  ${rowsSvg}
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(svg);
}
