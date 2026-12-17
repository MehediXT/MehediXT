import { THEME, USERNAME, computeStats, escapeXml, fetchGitHubData } from './_github.js';

export default async function handler(req, res) {
  const username = req.query?.username || USERNAME;
  const { user, repos } = await fetchGitHubData(username);
  const stats = computeStats(user, repos);
  const langs = stats.languages.length
    ? stats.languages
    : [
        { name: 'Python', percent: 32, color: '#3572A5' },
        { name: 'C++', percent: 24, color: '#f34b7d' },
        { name: 'Shell', percent: 18, color: '#89e051' },
        { name: 'TypeScript', percent: 14, color: '#3178c6' },
        { name: 'C', percent: 7, color: '#555555' },
        { name: 'Lua', percent: 5, color: '#7aa2f7' },
      ];

  const barWidth = 392;
  let currentX = 0;
  const barSegments = langs
    .map((lang, idx) => {
      const w =
        idx === langs.length - 1
          ? Math.max(4, barWidth - currentX)
          : Math.max(6, Math.round((lang.percent / 100) * barWidth));
      const rect = `<rect x="${currentX}" y="0" width="${w}" height="10" fill="${lang.color}"/>`;
      currentX += w;
      return rect;
    })
    .join('');

  const legendItems = langs
    .map((lang, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 24 + col * 204;
      const y = 104 + row * 28;
      return `
      <circle cx="${x + 5}" cy="${y - 4}" r="4.5" fill="${lang.color}"/>
      <text x="${x + 17}" y="${y}" class="mono" font-size="12.5" fill="${THEME.text}">${escapeXml(lang.name)}</text>
      <text x="${x + 186}" y="${y}" text-anchor="end" class="mono" font-size="12" fill="${THEME.subtext}">${lang.percent.toFixed(1)}%</text>`;
    })
    .join('');

  const svg = `<svg width="440" height="196" viewBox="0 0 440 196" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(stats.login)} Top Languages">
  <defs>
    <clipPath id="barClip">
      <rect x="0" y="0" width="${barWidth}" height="10" rx="5"/>
    </clipPath>
  </defs>
  <style>
    .mono { font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
  </style>

  <rect x="1" y="1" width="438" height="194" rx="12" fill="${THEME.bg}" stroke="${THEME.border}" stroke-width="1.4"/>

  <!-- Header -->
  <path d="M1 13C1 6.37258 6.37258 1 13 1H427C433.627 1 439 6.37258 439 13V38H1V13Z" fill="${THEME.bgAlt}"/>
  <line x1="1" y1="38" x2="439" y2="38" stroke="${THEME.border}" stroke-width="1"/>
  <circle cx="19" cy="19.5" r="4.5" fill="${THEME.red}"/>
  <circle cx="34" cy="19.5" r="4.5" fill="${THEME.yellow}"/>
  <circle cx="49" cy="19.5" r="4.5" fill="${THEME.green}"/>
  <text x="66" y="23.5" class="mono" font-size="12" font-weight="700" fill="${THEME.purple}">top-languages — own repos</text>

  <!-- Progress Bar -->
  <g transform="translate(24, 62)" clip-path="url(#barClip)">
    <rect x="0" y="0" width="${barWidth}" height="10" fill="${THEME.surface}"/>
    ${barSegments}
  </g>

  <!-- Legend -->
  ${legendItems}
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(svg);
}
