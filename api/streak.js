import {
  THEME,
  USERNAME,
  escapeXml,
  fetchContributions,
  formatShortDate,
} from './_github.js';

export default async function handler(req, res) {
  const username = req.query?.username || USERNAME;
  const c = await fetchContributions(username);

  const totalRange = `${formatShortDate(c.firstDate, true)} - Present`;
  const currentRange =
    c.currentStreak > 1
      ? `${formatShortDate(c.currentStart)} - ${formatShortDate(c.currentEnd)}`
      : formatShortDate(c.currentEnd);
  const longestRange =
    c.longestStreak > 1
      ? `${formatShortDate(c.longestStart)} - ${formatShortDate(c.longestEnd)}`
      : formatShortDate(c.longestEnd || c.todayDate);

  const svg = `<svg width="495" height="195" viewBox="0 0 495 195" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(username)} GitHub Streak Stats">
  <style>
    .num { font: 700 28px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.blue}; }
    .curr-num { font: 700 28px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.text}; }
    .label { font: 600 14px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.text}; }
    .curr-label { font: 700 14px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.text}; }
    .date { font: 400 12px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.muted}; }
  </style>

  <!-- Vertical Dividers -->
  <line x1="165" y1="28" x2="165" y2="170" stroke="${THEME.divider}" stroke-width="1"/>
  <line x1="330" y1="28" x2="330" y2="170" stroke="${THEME.divider}" stroke-width="1"/>

  <!-- Left: Total Contributions -->
  <g transform="translate(82.5, 0)">
    <text x="0" y="76" text-anchor="middle" class="num">${escapeXml(c.totalContributions)}</text>
    <text x="0" y="114" text-anchor="middle" class="label">Total Contributions</text>
    <text x="0" y="142" text-anchor="middle" class="date">${escapeXml(totalRange)}</text>
  </g>

  <!-- Center: Current Streak -->
  <g transform="translate(247.5, 0)">
    <!-- Ring with top gap for flame -->
    <circle
      cx="0"
      cy="72"
      r="40"
      fill="none"
      stroke="${THEME.blue}"
      stroke-width="4.5"
      stroke-linecap="round"
      stroke-dasharray="224 30"
      transform="rotate(-72 0 72)"
    />
    <!-- Flame Icon at top of ring -->
    <g transform="translate(-10, 17)">
      <path d="M10.5 1.5C10.5 1.5 15.8 5.8 15.8 11.2C15.8 14.5 13.3 17 10 17C6.7 17 4.2 14.5 4.2 11.2C4.2 9.4 5 7.7 6.2 6.5C6.2 6.5 6 8.3 7.2 9C7.2 6.2 8.7 3.6 10.5 1.5Z" fill="${THEME.blue}"/>
      <path d="M10.1 9.5C10.1 9.5 12.4 11.2 12.4 13.2C12.4 14.6 11.3 15.6 10 15.6C8.7 15.6 7.6 14.6 7.6 13.2C7.6 12.2 8.2 11.1 10.1 9.5Z" fill="#16161e"/>
    </g>
    <text x="0" y="82" text-anchor="middle" class="curr-num">${escapeXml(c.currentStreak)}</text>
    <text x="0" y="142" text-anchor="middle" class="curr-label">Current Streak</text>
    <text x="0" y="167" text-anchor="middle" class="date">${escapeXml(currentRange)}</text>
  </g>

  <!-- Right: Longest Streak -->
  <g transform="translate(412.5, 0)">
    <text x="0" y="76" text-anchor="middle" class="num">${escapeXml(c.longestStreak)}</text>
    <text x="0" y="114" text-anchor="middle" class="label">Longest Streak</text>
    <text x="0" y="142" text-anchor="middle" class="date">${escapeXml(longestRange)}</text>
  </g>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(svg);
}
