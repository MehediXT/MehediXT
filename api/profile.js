import { USERNAME, computeStats, fetchGitHubData } from './_github.js';

export default async function handler(req, res) {
  const { user, repos, live } = await fetchGitHubData(USERNAME);
  const stats = computeStats(user, repos);

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ live, stats });
}
