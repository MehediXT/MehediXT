import { THEME, USERNAME, computeStats, escapeXml, fetchGitHubData } from './_github.js';

export default async function handler(req, res) {
  const username = req.query?.username || USERNAME;
  const { user, repos } = await fetchGitHubData(username);
  const stats = computeStats(user, repos);
  const langs = stats.languages.length
    ? stats.languages
    : [
        { name: 'Python', percent: 26.5, color: '#3572A5' },
        { name: 'C++', percent: 22.0, color: '#f34b7d' },
        { name: 'JavaScript', percent: 18.0, color: '#f1e05a' },
        { name: 'TypeScript', percent: 14.5, color: '#3178c6' },
        { name: 'Shell', percent: 11.0, color: '#89e051' },
        { name: 'C', percent: 8.0, color: '#555555' },
      ];

  const barWidth = 340;
  let currentX = 0;
  const barSegments = langs
    .map((lang, idx) => {
      const w =
        idx === langs.length - 1
          ? Math.max(4, barWidth - currentX)
          : Math.max(6, Math.round((lang.percent / 100) * barWidth));
      const rect = `<rect x="${currentX}" y="0" width="${w}" height="9" fill="${lang.color}"/>`;
      currentX += w;
      return rect;
    })
    .join('');

  const rows = Math.ceil(langs.length / 2);
  const height = 84 + rows * 25;

  const legendItems = langs
    .map((lang, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 25 + col * 180;
      const y = 92 + row * 25;
      return `
      <circle cx="${x + 5}" cy="${y - 4.5}" r="5" fill="${lang.color}"/>
      <text x="${x + 17}" y="${y}" class="lang">${escapeXml(lang.name)} ${lang.percent.toFixed(2)}%</text>`;
    })
    .join('');

  const svg = `<svg width="390" height="${height}" viewBox="0 0 390 ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Most Used Languages">
  <defs>
    <clipPath id="barClip">
      <rect x="0" y="0" width="${barWidth}" height="9" rx="4.5"/>
    </clipPath>
  </defs>
  <style>
    .title { font: 600 18px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.blue}; }
    .lang { font: 400 13px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.subtext}; }
  </style>

  <!-- Title -->
  <text x="25" y="32" class="title">Most Used Languages</text>

  <!-- Rounded Segmented Progress Bar -->
  <g transform="translate(25, 50)" clip-path="url(#barClip)">
    <rect x="0" y="0" width="${barWidth}" height="9" fill="${THEME.ringTrack}"/>
    ${barSegments}
  </g>

  <!-- Legend -->
  ${legendItems}
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(svg);
}
