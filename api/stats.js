import {
  THEME,
  USERNAME,
  computeRank,
  computeStats,
  escapeXml,
  fetchActivityCounts,
  fetchContributions,
  fetchGitHubData,
} from './_github.js';

export default async function handler(req, res) {
  const username = req.query?.username || USERNAME;
  const [{ user, repos }, contrib, activity] = await Promise.all([
    fetchGitHubData(username),
    fetchContributions(username),
    fetchActivityCounts(username),
  ]);

  const stats = computeStats(user, repos);
  const commits = contrib.totalContributions;
  const rank = computeRank({
    commits,
    prs: activity.prs,
    issues: activity.issues,
    stars: stats.totalStars,
    followers: stats.followers,
  });

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - rank.progress);

  const svg = `<svg width="495" height="195" viewBox="0 0 495 195" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(stats.name)}'s GitHub Stats">
  <style>
    .title { font: 600 18px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.blue}; }
    .label { font: 600 14px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.subtext}; }
    .val { font: 700 14px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.text}; }
    .grade { font: 800 24px 'Segoe UI', Ubuntu, -apple-system, BlinkMacSystemFont, sans-serif; fill: ${THEME.text}; }
  </style>

  <!-- Title -->
  <text x="25" y="34" class="title">${escapeXml(stats.name)}&apos;s GitHub Stats</text>

  <!-- Stat Rows -->
  <g transform="translate(25, 55)">
    <!-- Total Stars Earned -->
    <g transform="translate(0, 0)">
      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" fill="none" stroke="${THEME.blue}" stroke-width="1.3" transform="scale(0.95)"/>
      <text x="25" y="12.5" class="label">Total Stars Earned:</text>
      <text x="225" y="12.5" class="val">${escapeXml(stats.totalStars)}</text>
    </g>

    <!-- Total Commits (last year) -->
    <g transform="translate(0, 26)">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="${THEME.blue}" stroke-width="1.3"/>
      <path d="M8 4.2V8l2.5 1.8" fill="none" stroke="${THEME.blue}" stroke-width="1.3" stroke-linecap="round"/>
      <text x="25" y="12.5" class="label">Total Commits (last year):</text>
      <text x="225" y="12.5" class="val">${escapeXml(commits)}</text>
    </g>

    <!-- Total PRs -->
    <g transform="translate(0, 52)">
      <circle cx="4.5" cy="3.5" r="2" fill="none" stroke="${THEME.blue}" stroke-width="1.3"/>
      <circle cx="4.5" cy="12.5" r="2" fill="none" stroke="${THEME.blue}" stroke-width="1.3"/>
      <circle cx="12" cy="12.5" r="2" fill="none" stroke="${THEME.blue}" stroke-width="1.3"/>
      <path d="M4.5 5.5v5M12 10.5V6a2.5 2.5 0 0 0-2.5-2.5H8" fill="none" stroke="${THEME.blue}" stroke-width="1.3" stroke-linecap="round"/>
      <text x="25" y="12.5" class="label">Total PRs:</text>
      <text x="225" y="12.5" class="val">${escapeXml(activity.prs)}</text>
    </g>

    <!-- Total Issues -->
    <g transform="translate(0, 78)">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="${THEME.blue}" stroke-width="1.3"/>
      <path d="M8 4.6v4.2" stroke="${THEME.blue}" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="8" cy="11.2" r="0.9" fill="${THEME.blue}"/>
      <text x="25" y="12.5" class="label">Total Issues:</text>
      <text x="225" y="12.5" class="val">${escapeXml(activity.issues)}</text>
    </g>

    <!-- Contributed to (last year) -->
    <g transform="translate(0, 104)">
      <rect x="2.5" y="2" width="11" height="12" rx="1.8" fill="none" stroke="${THEME.blue}" stroke-width="1.3"/>
      <path d="M2.5 10.5h11" stroke="${THEME.blue}" stroke-width="1.3"/>
      <text x="25" y="12.5" class="label">Contributed to (last year):</text>
      <text x="225" y="12.5" class="val">${escapeXml(stats.contributedTo)}</text>
    </g>
  </g>

  <!-- Rank Ring -->
  <g transform="translate(410, 108)">
    <circle cx="0" cy="0" r="${radius}" fill="none" stroke="${THEME.ringTrack}" stroke-width="6"/>
    <circle
      cx="0"
      cy="0"
      r="${radius}"
      fill="none"
      stroke="${THEME.blue}"
      stroke-width="6"
      stroke-linecap="round"
      stroke-dasharray="${circumference.toFixed(2)}"
      stroke-dashoffset="${dashOffset.toFixed(2)}"
      transform="rotate(-90)"
    />
    <text x="0" y="8" text-anchor="middle" class="grade">${escapeXml(rank.grade)}</text>
  </g>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(svg);
}
