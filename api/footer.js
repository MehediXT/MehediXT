import { THEME } from './_github.js';

export default function handler(req, res) {
  const svg = `<svg width="900" height="72" viewBox="0 0 900 72" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terminal Footer">
  <defs>
    <linearGradient id="footerLine" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${THEME.blue}" stop-opacity="0.1"/>
      <stop offset="50%" stop-color="${THEME.purple}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${THEME.cyan}" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <style>
    .mono { font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .blink { animation: blink 1.1s step-end infinite; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  </style>
  <rect x="1" y="1" width="898" height="70" rx="12" fill="${THEME.bg}" stroke="${THEME.border}" stroke-width="1.2"/>
  <rect x="1" y="1" width="898" height="2.5" rx="1.25" fill="url(#footerLine)"/>
  <text x="32" y="41" class="mono" font-size="13.5" fill="${THEME.green}">mehedi@archlinux</text>
  <text x="166" y="41" class="mono" font-size="13.5" fill="${THEME.muted}">:</text>
  <text x="176" y="41" class="mono" font-size="13.5" fill="${THEME.blue}">~</text>
  <text x="190" y="41" class="mono" font-size="13.5" fill="${THEME.purple}">$</text>
  <text x="206" y="41" class="mono" font-size="13.5" fill="${THEME.text}">echo &quot;Thanks for stopping by — let&apos;s build something clean.&quot;</text>
  <rect x="722" y="28" width="8" height="16" rx="1.5" fill="${THEME.cyan}" class="blink"/>
  <text x="868" y="41" text-anchor="end" class="mono" font-size="11.5" fill="${THEME.muted}">[exit 0]</text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.status(200).send(svg);
}
