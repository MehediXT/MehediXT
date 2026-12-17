import { THEME, escapeXml } from './_github.js';

export default function handler(req, res) {
  const title = escapeXml(req.query?.title || 'Mehedi Mahamud Mahi');
  const handle = escapeXml(req.query?.handle || 'mehedi@archlinux');
  const subtitle = escapeXml(
    req.query?.subtitle || 'Systems &amp; Linux Enthusiast  •  Backend Developer  •  Competitive Programmer'
  );

  const svg = `<svg width="900" height="210" viewBox="0 0 900 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title} — GitHub Profile Banner">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="900" y2="210" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#16161e"/>
      <stop offset="55%" stop-color="#1a1b26"/>
      <stop offset="100%" stop-color="#1f2335"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${THEME.blue}"/>
      <stop offset="50%" stop-color="${THEME.purple}"/>
      <stop offset="100%" stop-color="${THEME.cyan}"/>
    </linearGradient>
    <linearGradient id="glowGrad" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${THEME.blue}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${THEME.purple}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${THEME.cyan}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${THEME.border}" stroke-width="0.6" stroke-opacity="0.45"/>
    </pattern>
  </defs>

  <style>
    .mono { font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .sans { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    .blink { animation: blink 1.1s step-end infinite; }
    .pulse { animation: pulse 2.6s ease-in-out infinite; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    @keyframes pulse { 0%, 100% { opacity: 0.95; } 50% { opacity: 0.4; } }
  </style>

  <!-- Terminal Window Frame -->
  <rect x="1" y="1" width="898" height="208" rx="14" fill="url(#bgGrad)" stroke="${THEME.border}" stroke-width="1.5"/>
  <rect x="1" y="1" width="898" height="208" rx="14" fill="url(#grid)"/>

  <!-- Top Bar -->
  <path d="M1 15C1 7.26801 7.26801 1 15 1H885C892.732 1 899 7.26801 899 15V36H1V15Z" fill="${THEME.bgAlt}"/>
  <line x1="1" y1="36" x2="899" y2="36" stroke="${THEME.border}" stroke-width="1"/>

  <!-- Window Controls -->
  <circle cx="22" cy="18.5" r="5.5" fill="${THEME.red}"/>
  <circle cx="40" cy="18.5" r="5.5" fill="${THEME.yellow}"/>
  <circle cx="58" cy="18.5" r="5.5" fill="${THEME.green}"/>

  <!-- Window Title -->
  <text x="450" y="22.5" text-anchor="middle" class="mono" font-size="12" fill="${THEME.muted}">${handle}: ~/github-profile</text>

  <!-- Live Status Pill -->
  <g transform="translate(768, 9)">
    <rect width="114" height="19" rx="9.5" fill="${THEME.surface}" stroke="${THEME.border}" stroke-width="1"/>
    <circle cx="14" cy="9.5" r="3.5" fill="${THEME.green}" class="pulse"/>
    <text x="25" y="13" class="mono" font-size="10.5" fill="${THEME.subtext}">arch • dwm</text>
  </g>

  <!-- Subtle Glow Strip -->
  <rect x="2" y="36.5" width="896" height="2" fill="url(#glowGrad)"/>

  <!-- Prompt Line -->
  <text x="36" y="72" class="mono" font-size="13.5" fill="${THEME.green}">${handle}</text>
  <text x="172" y="72" class="mono" font-size="13.5" fill="${THEME.muted}">:</text>
  <text x="182" y="72" class="mono" font-size="13.5" fill="${THEME.blue}">~</text>
  <text x="196" y="72" class="mono" font-size="13.5" fill="${THEME.purple}">$</text>
  <text x="212" y="72" class="mono" font-size="13.5" fill="${THEME.text}">./whoami --verbose</text>
  <rect x="364" y="59" width="8" height="16" rx="1.5" fill="${THEME.cyan}" class="blink"/>

  <!-- Main Heading -->
  <text x="36" y="122" class="sans" font-size="38" font-weight="800" fill="url(#accentGrad)" letter-spacing="-0.6">${title}</text>

  <!-- Subtitle -->
  <text x="36" y="152" class="mono" font-size="13.5" fill="${THEME.subtext}">Systems &amp; Linux Enthusiast  •  Backend Developer  •  Competitive Programmer</text>

  <!-- Bottom Chips -->
  <g transform="translate(36, 169)">
    <rect width="88" height="23" rx="6" fill="${THEME.surface}" stroke="${THEME.border}"/>
    <text x="44" y="15.5" text-anchor="middle" class="mono" font-size="11" fill="${THEME.cyan}">C / C++</text>

    <rect x="98" width="132" height="23" rx="6" fill="${THEME.surface}" stroke="${THEME.border}"/>
    <text x="164" y="15.5" text-anchor="middle" class="mono" font-size="11" fill="${THEME.blue}">Python / Django</text>

    <rect x="240" width="124" height="23" rx="6" fill="${THEME.surface}" stroke="${THEME.border}"/>
    <text x="302" y="15.5" text-anchor="middle" class="mono" font-size="11" fill="${THEME.yellow}">Java / JS / TS</text>

    <rect x="374" width="126" height="23" rx="6" fill="${THEME.surface}" stroke="${THEME.border}"/>
    <text x="437" y="15.5" text-anchor="middle" class="mono" font-size="11" fill="${THEME.red}">Docker / Redis</text>

    <rect x="510" width="124" height="23" rx="6" fill="${THEME.surface}" stroke="${THEME.border}"/>
    <text x="572" y="15.5" text-anchor="middle" class="mono" font-size="11" fill="${THEME.green}">Linux / Neovim</text>
  </g>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.status(200).send(svg);
}
