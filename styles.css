/* =========================================================
   Nat-Andu Expres · stiluri comune pentru index.html și pallex.html
   Structură: 1 Tokeni · 2 Bază · 3 Utilitare · 4 Header · 5 Hero · 6 Butoane
              7 Stats + camion · 8 Secțiuni · 9 Index · 10 Pall-Ex · 11 Footer
              12 Modal · 13 Reveal · 14 Mobil · 15 Reduced motion
   ========================================================= */

/* 1. Tokeni ------------------------------------------------ */
:root {
  color-scheme: dark;
  --bg: #0c0c0e;
  --bg-dark: #141416;
  --surface: #18181b;
  --text: #fafafa;
  --heading: #ffffff;
  --muted: #a1a1aa;
  --accent: #e31e24;          /* umpleri, borduri */
  --accent-text: #ff4d52;     /* text roșu: contrast ≥ 4.5:1 pe fundal */
  --accent-hover: #c4161c;
  --border: #27272a;
  --header-bg: rgba(12, 12, 14, 0.94);
  --road-bg: #09090b;
  --footer-bg: #08080a;
  --input-bg: #101013;
  --map-box-bg: #101013;
  --map-land: #1b1b20;
  --map-land-stroke: #f4f4f5;
  --truck-line: #f4f4f5;
  --truck-cargo: #52525b;
  --truck-tire: #0c0c0e;
  --danger: #ff6b6b;
  --success: #4ade80;

  --font-display: 'Space Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-body: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --header-h: 76px;
  --truck-w: 175px;
  --lane-pad: 32px;
}

:root[data-theme="light"] {
  color-scheme: light;
  --bg: #f8f8fa;
  --bg-dark: #ffffff;
  --surface: #ffffff;
  --text: #18181b;
  --heading: #09090b;
  --muted: #52525b;
  --accent-text: #c4161c;
  --border: #e4e4e7;
  --header-bg: rgba(248, 248, 250, 0.94);
  --road-bg: #f1f1f4;
  --footer-bg: #ececef;
  --input-bg: #f8f8fa;
  --map-box-bg: #f4f4f6;
  --map-land: #eceef2;
  --map-land-stroke: #3f3f46;
  --truck-line: #18181b;
  --truck-cargo: #a1a1aa;
  --truck-tire: #ffffff;
  --danger: #b91c1c;
  --success: #15803d;
}

/* 2. Bază -------------------------------------------------- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
  font-family: var(--font-body);
  color: var(--text);
  background-color: var(--bg);
  line-height: 1.6;
  scroll-padding-top: calc(var(--header-h) + 12px);
  -webkit-text-size-adjust: 100%;
  transition: background-color 0.25s ease, color 0.25s ease;
}

@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}

body { min-height: 100vh; }

img, video { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
button, input { font: inherit; }

a:focus-visible,
button:focus-visible,
input:focus-visible,
summary:focus-visible {
  outline: 2px solid var(--accent-text);
  outline-offset: 2px;
}

.container { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 1.5rem; }

/* 3. Utilitare -------------------------------------------- */
.visually-hidden {
  position: absolute !important;
  width: 1px; height: 1px;
  margin: -1px; padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  left: 1rem; top: -4rem;
  z-index: 200;
  background: var(--accent);
  color: #fff;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  font-family: var(--font-display);
  font-weight: 600;
}
.skip-link:focus { top: 1rem; }

.link-underline { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.mt-1 { margin-top: 1rem; }
.mt-2 { margin-top: 1.75rem; }

/* 4. Header, navigare, comutator temă --------------------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--header-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-h);
  gap: 1rem;
}

.brand {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: -0.02em;
  color: var(--heading);
  white-space: nowrap;
}
.brand span { color: var(--accent-text); }

.nav { display: flex; gap: 1.5rem; font-weight: 500; font-size: 0.92rem; }
.nav a { padding: 0.25rem 0; white-space: nowrap; }
.nav a:hover { color: var(--accent-text); }

.header-actions { display: flex; align-items: center; gap: 0.75rem; }

.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 38px;
  background: var(--surface);
  color: var(--heading);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.42rem 0.8rem;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.theme-toggle:hover { border-color: var(--accent); transform: translateY(-1px); }

.phone {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--accent-text);
  white-space: nowrap;
}
.phone svg { width: 18px; height: 18px; flex-shrink: 0; }

.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}
.nav-toggle span {
  width: 24px; height: 2px;
  background: var(--heading);
  display: block;
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.nav-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.nav-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* 5. Hero -------------------------------------------------- */
.hero {
  position: relative;
  min-height: 78vh;
  display: flex;
  align-items: center;
  color: #ffffff;
  overflow: hidden;
  background-color: #0c0c0e;
}

.hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(12, 12, 14, 0.92) 0%, rgba(12, 12, 14, 0.65) 60%, rgba(12, 12, 14, 0.35) 100%);
  z-index: 1;
}

.hero-content { position: relative; z-index: 2; padding-top: 4rem; padding-bottom: 4rem; }
.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 5vw, 4rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin-bottom: 1.25rem;
  color: #ffffff;
}
.hero .eyebrow { color: #ff6a6f; }
.lead { max-width: 560px; font-size: 1.12rem; color: #e4e4e7; margin-bottom: 2rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 1rem; }
.hero .btn-ghost { color: #ffffff; border-color: rgba(255, 255, 255, 0.35); }

.eyebrow {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--accent-text);
  margin-bottom: 0.75rem;
}

/* 6. Butoane ---------------------------------------------- */
.btn {
  display: inline-block;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.92rem;
  padding: 0.9rem 1.75rem;
  border: 1px solid transparent;
  border-radius: 6px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  cursor: pointer;
  text-align: center;
}
.btn-primary { background: var(--accent); color: #ffffff; }
.btn-primary:hover { background: var(--accent-hover); }
.btn-ghost {
  border-color: var(--border);
  color: var(--heading);
  text-transform: uppercase;
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  background: transparent;
}
.btn-ghost:hover { border-color: var(--accent); background: rgba(227, 30, 36, 0.12); }

/* 7. Stats + animația camionului -------------------------- */
.band { background-color: var(--bg-dark); color: var(--text); }
.band-top { border-top: 1px solid var(--border); }
.stats { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  padding-top: 2.75rem;
  padding-bottom: 2.75rem;
}
.stat-value { font-family: var(--font-display); font-size: 2rem; font-weight: 700; color: var(--heading); }
.stat-label { font-size: 0.88rem; color: var(--muted); }

.truck-lane {
  position: relative;
  width: 100%;
  height: 76px;
  overflow: hidden;
  container-type: inline-size;   /* 100cqw = lățimea benzii, fără scrollbar */
  border-top: 1px dashed var(--border);
  background: var(--road-bg);
}
.truck-road-line {
  position: absolute;
  left: 0; right: 0; bottom: 11px;
  height: 1px;
  background: var(--muted);
  opacity: 0.35;
  z-index: 1;
}

.dock-station { position: absolute; bottom: 12px; z-index: 2; display: flex; align-items: flex-end; gap: 5px; }
.dock-left { left: 16px; }
.dock-right { right: 16px; }
.dock-label {
  position: absolute;
  bottom: 36px;
  font-family: var(--font-display);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--muted);
  white-space: nowrap;
}
.dock-right .dock-label { right: 0; }

.pallet-box { width: 14px; height: 14px; border: 1.5px solid var(--accent); border-radius: 2px; }
.pallet-load-1 { animation: loadPallet 14s linear infinite; }
.pallet-load-2 { animation: loadPallet 14s linear 0.25s infinite; }
.pallet-unload-1 { opacity: 0; animation: unloadPallet 14s linear infinite; }
.pallet-unload-2 { opacity: 0; animation: unloadPallet 14s linear 0.25s infinite; }

.pallex-truck-runner {
  position: absolute;
  bottom: 11px;
  left: 0;
  z-index: 3;
  animation: truckMove 14s linear infinite;
}
.pallex-truck-flip { display: block; animation: truckFlip 14s steps(1, end) infinite; }
.pallex-truck-svg { width: var(--truck-w); height: auto; display: block; }

/* culorile camionului vin din tokeni → funcționează automat în dark și light */
.pallex-truck-svg .t-line { stroke: var(--truck-line); stroke-width: 1.8; stroke-linejoin: round; }
.pallex-truck-svg .t-dim { stroke: var(--muted); stroke-width: 1.4; stroke-linejoin: round; }
.pallex-truck-svg .t-spoke { stroke: var(--muted); stroke-width: 1.1; }
.pallex-truck-svg .t-cargo { stroke: var(--truck-cargo); stroke-width: 1.2; stroke-dasharray: 4 3; }
.pallex-truck-svg .t-light,
.pallex-truck-svg .t-hub { stroke: var(--accent); stroke-width: 1.4; }
.pallex-truck-svg .t-tire { fill: var(--truck-tire); stroke: var(--truck-line); stroke-width: 1.8; }
.pallex-truck-svg .t-brand {
  fill: var(--accent);
  stroke: var(--accent);
  stroke-width: 0.4;
  font: 700 13px var(--font-display);
  letter-spacing: 2.2px;
}

.truck-wheel { transform-box: fill-box; transform-origin: center; animation: wheelSpin 0.75s linear infinite; }

@keyframes wheelSpin { to { transform: rotate(360deg); } }

@keyframes truckMove {
  0%   { transform: translateX(var(--lane-pad)); }
  12%  { transform: translateX(calc(var(--lane-pad) + 8px)); }
  44%  { transform: translateX(calc(100cqw - var(--truck-w) - var(--lane-pad) - 8px)); }
  54%  { transform: translateX(calc(100cqw - var(--truck-w) - var(--lane-pad) - 1px)); }
  88%  { transform: translateX(calc(var(--lane-pad) + 4px)); }
  100% { transform: translateX(var(--lane-pad)); }
}

@keyframes truckFlip {
  0%    { transform: scaleX(1); }
  54.5% { transform: scaleX(-1); }
  92%   { transform: scaleX(1); }
}

@keyframes loadPallet {
  0%       { opacity: 1; transform: translate(0, 0) scale(1); }
  7%       { opacity: 1; transform: translate(22px, -6px) scale(0.95); }
  11%, 88% { opacity: 0; transform: translate(34px, -9px) scale(0.7); }
  94%      { opacity: 1; transform: translate(12px, -3px) scale(0.92); }
  100%     { opacity: 1; transform: translate(0, 0) scale(1); }
}

@keyframes unloadPallet {
  0%, 43%  { opacity: 0; transform: translate(-22px, -8px) scale(0.75); }
  47%      { opacity: 1; transform: translate(-8px, -4px) scale(0.95); }
  53%      { opacity: 1; transform: translate(0, 0) scale(1); }
  56%, 100% { opacity: 0; transform: translate(-18px, -6px) scale(0.8); }
}

/* 8. Secțiuni, tipografie, carduri, media ----------------- */
.section { padding-top: 5.5rem; padding-bottom: 5.5rem; }
.section-head { margin-bottom: 3rem; }

.rule::before {
  content: "";
  display: block;
  width: 36px; height: 3px;
  background: var(--accent);
  margin-bottom: 1rem;
}

h2 {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3.2vw, 2.45rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
  color: var(--heading);
}

.muted { color: var(--muted); max-width: 620px; }

.split { display: grid; grid-template-columns: 1fr; gap: 3rem; }
@media (min-width: 860px) {
  .split { grid-template-columns: 1fr 1fr; }
  .split-center { align-items: center; }
}

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1.75rem; }

.card {
  background: var(--surface);
  padding: 2.25rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.card-video { padding: 1rem; }
.card-video h3 { margin-top: 1rem; }
@media (hover: hover) {
  .card:hover { transform: translateY(-6px); border-color: var(--accent); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.16); }
}
.card-num { font-family: var(--font-display); font-weight: 700; color: var(--accent-text); font-size: 0.9rem; display: block; margin-bottom: 1rem; }
.card h3 { font-family: var(--font-display); font-size: 1.3rem; margin-bottom: 0.65rem; color: var(--heading); }
.card p { color: var(--muted); font-size: 0.96rem; }

.media { border-radius: 10px; object-fit: cover; width: 100%; height: auto; border: 1px solid var(--border); }
.media-short { margin-top: 2rem; max-height: 320px; }
.media-tall { max-height: 480px; }
video.media { aspect-ratio: 16 / 10; background: #09090b; }

/* 9. Doar index.html -------------------------------------- */
.spec-list { list-style: none; display: flex; flex-direction: column; justify-content: center; }
.spec-list li { display: flex; justify-content: space-between; align-items: center; padding: 1.25rem 0; border-bottom: 1px solid var(--border); }
.spec-list li:last-child { border-bottom: none; }
.spec-name { font-family: var(--font-display); font-weight: 600; font-size: 1.15rem; color: var(--heading); }
.spec-weight { color: var(--muted); font-family: var(--font-display); }

#despre p + p { margin-top: 1rem; }

.ro-hubs-grid { display: grid; grid-template-columns: 1fr; gap: 3rem; align-items: center; }
@media (min-width: 920px) { .ro-hubs-grid { grid-template-columns: 1fr 1.1fr; } }

.hub-legend { display: grid; gap: 0.9rem; margin: 1.75rem 0; }
.hub-badge-main,
.hub-badge-local {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.9rem 1.1rem;
}
.hub-badge-main { border-color: rgba(227, 30, 36, 0.5); background: rgba(227, 30, 36, 0.08); }
.hub-badge-main strong,
.hub-badge-local strong { display: block; font-family: var(--font-display); font-size: 0.95rem; color: var(--heading); }
.hub-badge-main span:not([class]),
.hub-badge-local span:not([class]) { display: block; font-size: 0.84rem; color: var(--muted); }

.dot-main, .dot-local, .dot-covered { border-radius: 50%; flex-shrink: 0; }
.dot-main { width: 14px; height: 14px; background: var(--accent); box-shadow: 0 0 0 4px rgba(227, 30, 36, 0.25); }
.dot-local { width: 12px; height: 12px; background: var(--heading); border: 3px solid var(--accent); }
.dot-covered { width: 10px; height: 10px; background: var(--muted); border: 2px solid var(--accent); }

.ro-cities-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.55rem 0.75rem;
  font-size: 0.88rem;
}
.ro-cities-list li { display: flex; align-items: center; gap: 0.45rem; color: var(--muted); }
.ro-cities-list li::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--muted); border: 1px solid var(--accent); flex-shrink: 0; }
.ro-cities-list li.is-main { color: var(--heading); font-weight: 700; }
.ro-cities-list li.is-main::before { background: var(--accent); }
.ro-cities-list li.is-local { color: var(--heading); font-weight: 600; }
.ro-cities-list li.is-local::before { background: var(--heading); border-width: 1.5px; }

.ro-map-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 1.75rem; }
.ro-map-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
.ro-map-sub { font-size: 0.82rem; color: var(--muted); font-family: var(--font-display); }
.ro-map-svg { width: 100%; height: auto; display: block; }

/* culorile hărților SVG (înainte erau hard-codate → invizibile în Light Mode) */
.map-land { fill: var(--map-land); stroke: var(--map-land-stroke); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; }
.map-dots { fill: var(--muted); fill-opacity: 0.7; stroke: var(--accent); stroke-width: 1; }
.hub-dot { fill: var(--accent); stroke: var(--surface); stroke-width: 1.8; }
.map-buzau-halo { fill: var(--heading); fill-opacity: 0.18; }
.map-buzau-dot { fill: var(--heading); stroke: var(--accent); stroke-width: 2; }
.map-buzau-name { fill: var(--heading); font: 700 10.5px var(--font-display); }
.map-buzau-sub { fill: var(--muted); font: 8.8px var(--font-body); }
.map-label { fill: #ffffff; font: 700 9.5px var(--font-display); }

.contact-list { display: flex; flex-direction: column; gap: 1.75rem; }
.contact-list dt { font-family: var(--font-display); font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); margin-bottom: 0.35rem; }
.phone-lg { font-family: var(--font-display); font-size: 1.65rem; font-weight: 700; color: var(--accent-text); }
.address { font-size: 1.15rem; font-weight: 500; color: var(--heading); }
.contact-col { display: flex; flex-direction: column; gap: 1.75rem; align-items: flex-start; }

@media (min-width: 1100px) {
  #contact .split { grid-template-columns: 1fr 1fr 1.1fr; align-items: center; }
}

/* 10. Doar pallex.html ------------------------------------ */
.intl-grid { display: grid; grid-template-columns: 1fr; gap: 3rem; align-items: center; }
@media (min-width: 960px) { .intl-grid { grid-template-columns: 1.05fr 1fr; } }

.intl-title { text-transform: uppercase; font-size: clamp(1.85rem, 3.3vw, 2.55rem); line-height: 1.12; margin-bottom: 1.1rem; }
.intl-title span { color: var(--accent-text); }

.intl-features { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem 1.25rem; margin: 2.25rem 0; }
@media (min-width: 600px) { .intl-features { grid-template-columns: repeat(4, 1fr); } }
.intl-feature { display: flex; flex-direction: column; align-items: flex-start; gap: 0.65rem; }
.intl-icon {
  width: 46px; height: 46px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  background: rgba(227, 30, 36, 0.08);
  color: var(--accent-text);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.intl-icon svg { width: 22px; height: 22px; }
.intl-feature strong { display: block; font-family: var(--font-display); font-size: 0.95rem; color: var(--heading); line-height: 1.2; }
.intl-feature span { display: block; font-size: 0.82rem; color: var(--muted); line-height: 1.3; margin-top: 2px; }

.btn-full-intl { display: block; width: 100%; text-transform: uppercase; letter-spacing: 0.08em; padding: 1rem 1.5rem; font-size: 0.9rem; }

.intl-network {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: center;
}
@media (min-width: 560px) { .intl-network { grid-template-columns: auto 1fr; } }

.countries-list { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(115px, 1fr)); gap: 0.45rem 1rem; font-size: 0.9rem; }
@media (min-width: 560px) { .countries-list { grid-template-columns: 1fr; } }
.countries-list li { display: flex; align-items: center; gap: 0.55rem; transition: color 0.2s ease, transform 0.2s ease; }
.countries-list li::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
@media (hover: hover) {
  .countries-list li:hover { color: var(--heading); transform: translateX(3px); }
}

.europe-visual {
  background: var(--map-box-bg);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1rem;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.europe-visual .europe-badge { align-self: flex-start; margin-bottom: 0.5rem; }
.europe-svg { width: 100%; max-width: 320px; height: auto; }
.eu-land { fill: var(--map-land); stroke: var(--border); stroke-width: 2; }

/* insigna folosită și pe harta României */
.europe-badge {
  display: inline-flex; align-items: center; gap: 0.5rem;
  font-family: var(--font-display);
  font-size: 0.75rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.06em;
  color: var(--heading);
  background: rgba(227, 30, 36, 0.14);
  border: 1px solid rgba(227, 30, 36, 0.35);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
}
.pulse-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }

/* Triptic */
.triptych-section { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.triptych-grid { display: grid; grid-template-columns: 1fr; }
@media (min-width: 900px) { .triptych-grid { grid-template-columns: repeat(3, 1fr); } }

.triptych-panel {
  position: relative;
  min-height: 460px;
  display: flex; align-items: center; justify-content: center;
  text-align: center;
  padding: 3.5rem 2rem;
  overflow: hidden;
  color: #ffffff;
  transition: background-color 0.4s ease;
}
.panel-dark { background-color: #09090b; }
.panel-red { background-color: #c8161d; }

.panel-bg {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  opacity: 0.22;
  z-index: 0;
  transition: transform 0.5s ease, opacity 0.4s ease, filter 0.4s ease;
}
.panel-bg-tech { background-image: url("assets/WhatsApp Image 2026-12-02 at 19.35.58 (1).jpeg"); filter: grayscale(100%) contrast(1.2); }
.panel-bg-fleet { background-image: url("assets/WhatsApp Image 2026-12-02 at 19.35.58 (3).jpeg"); opacity: 0.26; }
.panel-bg-uit { background-image: url("assets/WhatsApp Image 2026-12-02 at 19.35.58 (2).jpeg"); filter: grayscale(100%) contrast(1.15); }

.panel-scrim,
.panel-scrim-red { position: absolute; inset: 0; z-index: 1; }
.panel-scrim { background: linear-gradient(180deg, rgba(9, 9, 11, 0.85) 0%, rgba(9, 9, 11, 0.94) 100%); transition: background 0.4s ease; }
.panel-scrim-red { background: linear-gradient(180deg, rgba(210, 24, 31, 0.86) 0%, rgba(165, 14, 20, 0.92) 100%); }

@media (hover: hover) {
  .triptych-panel:hover .panel-bg { transform: scale(1.06); opacity: 0.36; filter: sepia(100%) hue-rotate(-50deg) saturate(550%) contrast(1.1); }
  .panel-dark:hover { background-color: #c8161d; }
  .panel-dark:hover .panel-scrim { background: linear-gradient(180deg, rgba(210, 24, 31, 0.82) 0%, rgba(165, 14, 20, 0.9) 100%); }
  .triptych-panel:hover .panel-icon { transform: scale(1.08); border-color: #ffffff; }
}

.panel-content { position: relative; z-index: 2; max-width: 360px; }
.panel-icon {
  width: 58px; height: 58px;
  margin: 0 auto 1.1rem;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.65);
  display: flex; align-items: center; justify-content: center;
  color: #ffffff;
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.panel-icon svg { width: 28px; height: 28px; }
.panel-content h3 { font-family: var(--font-display); font-size: 1.45rem; font-weight: 600; line-height: 1.25; margin-bottom: 1rem; color: #ffffff; }
.panel-lead { font-size: 0.9rem; color: #e4e4e7; margin-bottom: 1.25rem; line-height: 1.5; }
.panel-subblock { margin-top: 1rem; }
.panel-subblock h4 { font-family: var(--font-display); font-size: 0.95rem; letter-spacing: 0.06em; text-transform: uppercase; color: #ffffff; margin-bottom: 0.25rem; }
.panel-subblock p { font-size: 0.88rem; color: #f4f4f5; }
.ops-list, .uit-list { list-style: none; display: grid; gap: 0.7rem; font-size: 0.88rem; line-height: 1.45; color: #f4f4f5; }
.ops-list strong { color: #ffffff; font-weight: 700; }

/* NEXUS Track & Trace */
.tracking-box { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 2.5rem; transition: border-color 0.25s ease; }
.tracking-box:hover, .tracking-box:focus-within { border-color: var(--accent); }
.tracking-box h3 { font-family: var(--font-display); font-size: 1.5rem; color: var(--heading); margin-bottom: 1.25rem; }

.nexus-fields { display: grid; gap: 1rem; }
.nexus-field { display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.86rem; }
.nexus-field input {
  width: 100%;
  min-height: 46px;
  background: var(--input-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.75rem 0.9rem;
  color: var(--heading);
  font-size: 1rem;               /* ≥16px: iOS nu mai face zoom la focus */
}
.nexus-field input:focus-visible { outline-offset: 0; border-color: var(--accent); }

.input-with-copy { display: flex; gap: 0.5rem; }
.copy-mini-btn {
  background: var(--bg);
  color: var(--heading);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0 0.85rem;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.copy-mini-btn:hover { border-color: var(--accent); background: rgba(227, 30, 36, 0.15); }

.nexus-status-msg { margin-top: 0.85rem; min-height: 1.35rem; font-size: 0.86rem; font-weight: 500; color: var(--muted); }
.nexus-status-msg[data-state="error"] { color: var(--danger); }
.nexus-status-msg[data-state="ok"] { color: var(--success); }

.tracking-actions { margin-top: 0.85rem; display: flex; flex-direction: column; gap: 0.85rem; }

/* 11. Footer ----------------------------------------------- */
.site-footer { background: var(--footer-bg); color: var(--muted); border-top: 1px solid var(--border); padding: 2rem 0; font-size: 0.9rem; }
.footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; }
.footer-brand { color: var(--heading); font-family: var(--font-display); font-weight: 600; }

/* 12. Buton lateral + modal (<dialog> nativ) -------------- */
.company-id-trigger {
  position: fixed;
  right: 0; top: 50%;
  transform: translateY(-50%);
  z-index: 90;
  background-color: var(--accent);
  color: #ffffff;
  border: none;
  border-radius: 8px 0 0 8px;
  padding: 14px 12px;
  padding-right: calc(12px + env(safe-area-inset-right, 0px));
  cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  box-shadow: -4px 4px 15px rgba(0, 0, 0, 0.35);
  transition: background-color 0.25s ease, transform 0.25s ease;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.85rem;
}
.company-id-trigger:hover { background-color: var(--accent-hover); transform: translateY(-50%) translateX(-4px); }
.company-id-trigger .vertical-text { writing-mode: vertical-rl; transform: rotate(180deg); letter-spacing: 0.05em; text-transform: uppercase; }

.modal {
  margin: auto;                  /* necesar: resetul global pune margin:0 */
  padding: 0;
  width: calc(100% - 2rem);
  max-width: 440px;
  max-height: 90vh;
  max-height: 90dvh;
  overflow-y: auto;
  background: var(--bg-dark);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}
.modal::backdrop { background: rgba(0, 0, 0, 0.82); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
.modal[open] { animation: modalIn 0.2s ease-out; }
@keyframes modalIn { from { opacity: 0; transform: translateY(8px) scale(0.98); } }
body:has(dialog[open]) { overflow: hidden; }

.modal-body { position: relative; padding: 1.75rem; }
.modal-close {
  position: absolute; top: 0.9rem; right: 0.9rem;
  width: 40px; height: 40px;
  background: transparent;
  border: none;
  color: var(--muted);
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
}
.modal-close:hover { color: var(--heading); }
.modal h3 { font-family: var(--font-display); margin: 0.25rem 2rem 1rem 0; font-size: 1.4rem; color: var(--heading); }
.id-card-img { width: 100%; height: auto; border-radius: 8px; margin-bottom: 1.25rem; border: 1px solid var(--border); }
.id-grid { display: grid; gap: 0.85rem; border-top: 1px solid var(--border); padding-top: 1.15rem; }
.id-row { display: flex; justify-content: space-between; gap: 1rem; font-size: 0.95rem; border-bottom: 1px solid var(--border); padding-bottom: 0.65rem; }
.id-row:last-child { border-bottom: none; padding-bottom: 0; }
.id-label { color: var(--muted); }
.id-val { font-weight: 500; text-align: right; color: var(--heading); }

/* 13. Reveal (activ doar dacă JS rulează) ----------------- */
.js .reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.6s ease, transform 0.6s ease; }
.js .reveal.is-visible { opacity: 1; transform: none; }

/* 14. Responsive ------------------------------------------ */
@media (max-width: 1180px) {
  .nav {
    position: absolute;
    top: var(--header-h); left: 0; right: 0;
    background: var(--bg);
    flex-direction: column;
    padding: 1.5rem;
    gap: 1.25rem;
    border-bottom: 1px solid var(--border);
    display: none;
  }
  .nav.is-open { display: flex; }
  .nav a { padding: 0.35rem 0; }
  .nav-toggle { display: flex; }

  /* telefonul rămâne apăsabil pe mobil, ca buton-pictogramă */
  .phone { width: 40px; height: 40px; justify-content: center; border: 1px solid var(--accent); border-radius: 50%; }
  .phone-text { display: none; }

  .header-back-btn { padding: 0.55rem 0.9rem; font-size: 0.74rem; }
}

@media (max-width: 600px) {
  :root { --truck-w: 145px; --lane-pad: 24px; }
  .ro-cities-list { grid-template-columns: repeat(2, 1fr); font-size: 0.84rem; }
  .tracking-box { padding: 1.5rem; }
  .card { padding: 1.75rem; }
  .company-id-trigger { padding: 12px 10px; }
  .company-id-trigger .vertical-text { display: none; }
}

@media (max-width: 480px) {
  .theme-label { display: none; }
  .brand { font-size: 1.2rem; }
  .header-back-btn { display: none; }
}

/* 16. Retușuri vizuale ------------------------------------ */
.header-back-btn { white-space: nowrap; padding: 0.6rem 1.1rem; }
::selection { background: var(--accent); color: #ffffff; }

.site-header { transition: box-shadow 0.25s ease; }
.site-header.is-scrolled { box-shadow: 0 6px 24px rgba(0, 0, 0, 0.18); }

.nav a { position: relative; }
.nav a::after {
  content: "";
  position: absolute; left: 0; right: 0; bottom: -2px;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}
.nav a:hover::after,
.nav a[aria-current="true"]::after { transform: scaleX(1); }
.nav a[aria-current="true"] { color: var(--heading); }

.hero::after {
  content: "";
  position: absolute; left: 0; right: 0; bottom: 0;
  height: 90px;
  background: linear-gradient(transparent, rgba(12, 12, 14, 0.55));
  z-index: 1;
  pointer-events: none;
}
.hero .eyebrow::before { content: ""; display: inline-block; width: 28px; height: 2px; background: currentColor; vertical-align: middle; margin-right: 0.65rem; }

.btn-primary { box-shadow: 0 6px 18px rgba(227, 30, 36, 0.28); }
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(227, 30, 36, 0.38); }
.btn-sm { padding: 0.55rem 1rem; font-size: 0.74rem; }

.stat { padding-left: 1.1rem; border-left: 2px solid var(--accent); }

@media (hover: hover) {
  .spec-list li { transition: background-color 0.2s ease, padding 0.2s ease; }
  .spec-list li:hover { background: rgba(227, 30, 36, 0.06); padding-left: 0.75rem; padding-right: 0.75rem; }
}

.to-top {
  position: fixed; right: 1rem; bottom: 1rem; z-index: 80;
  width: 44px; height: 44px;
  display: flex; align-items: center; justify-content: center;
  background: var(--surface); color: var(--heading);
  border: 1px solid var(--border); border-radius: 50%;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  opacity: 0; pointer-events: none; transform: translateY(8px);
  transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.2s ease;
}
.to-top svg { width: 20px; height: 20px; }
.to-top.is-visible { opacity: 1; pointer-events: auto; transform: none; }
.to-top:hover { border-color: var(--accent); }

/* Panou NEXUS integrat în pagină */
.tracking-result { grid-column: 1 / -1; background: var(--surface); border: 1px solid var(--accent); border-radius: 12px; overflow: hidden; }
.tracking-result[hidden] { display: none; }
.tracking-result-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); }
.tracking-result-head h3 { font-family: var(--font-display); font-size: 1.1rem; color: var(--heading); }
.tracking-result-meta { font-size: 0.85rem; color: var(--muted); }
.tracking-result-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; }
.tracking-frame-wrap { position: relative; background: var(--bg); }
.tracking-frame-wrap iframe { display: block; width: 100%; height: min(78vh, 720px); min-height: 480px; border: 0; background: transparent; }
.tracking-loading { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--muted); font-family: var(--font-display); pointer-events: none; }
.tracking-loading[hidden] { display: none; }
.tracking-hint { padding: 0.85rem 1.25rem; font-size: 0.82rem; color: var(--muted); border-top: 1px solid var(--border); }

/* 17. Responsive fin: telefoane, tablete, landscape, monitoare mari --- */
.container {
  padding-left: max(clamp(1rem, 4vw, 1.5rem), env(safe-area-inset-left, 0px));
  padding-right: max(clamp(1rem, 4vw, 1.5rem), env(safe-area-inset-right, 0px));
}
.section { padding-top: clamp(3.5rem, 9vw, 5.5rem); padding-bottom: clamp(3.5rem, 9vw, 5.5rem); }
.section-head { margin-bottom: clamp(2rem, 5vw, 3rem); }
.split, .ro-hubs-grid, .intl-grid { gap: clamp(2rem, 5vw, 3rem); }
/* fără asta, cuvintele lungi „împing” coloanele grilei în afara ecranului */
.split > *, .ro-hubs-grid > *, .intl-grid > *, .intl-network > *, .cards > * { min-width: 0; }

.hero { min-height: 78vh; min-height: clamp(440px, 74svh, 820px); }
.hero h1 { font-size: clamp(2rem, 6.2vw + 0.4rem, 4rem); overflow-wrap: break-word; }
.intl-title { font-size: clamp(1.5rem, 5.4vw, 2.55rem); overflow-wrap: anywhere; }
h2 { overflow-wrap: break-word; }
.stat-value { font-size: clamp(1.6rem, 4.5vw, 2rem); }

/* ținte tactile ≥ 40–44px */
.nav-toggle { width: 44px; height: 44px; padding: 0; align-items: center; justify-content: center; }
.phone { padding: 0.55rem 0; }
.theme-toggle { min-height: 40px; }

@media (max-width: 900px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; padding-top: 2rem; padding-bottom: 2rem; }
  .triptych-panel { min-height: 380px; padding: 3rem 1.5rem; }
}

/* tablete: ultimul card impar ocupă tot rândul (fără „orfan”) */
@media (min-width: 600px) and (max-width: 960px) {
  .cards > :last-child:nth-child(odd):not(.card-video) { grid-column: 1 / -1; }
  .cards:has(.card-video) { grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); }
}

/* contact: 2 coloane + imagine pe tot rândul între 860 și 1099px */
@media (min-width: 860px) and (max-width: 1099px) {
  #contact .split > :last-child { grid-column: 1 / -1; }
}

@media (max-width: 1180px) {
  .nav a { padding: 0.6rem 0; }
}

@media (max-width: 600px) {
  .media-tall { max-height: 320px; }
  .media-short { max-height: 240px; }
  .hero-actions .btn { flex: 1 1 100%; }
  .tracking-frame-wrap iframe { min-height: 420px; }
  /* butonul „Date firmă”: cerc jos-stânga, nu mai acoperă textul */
  .company-id-trigger {
    top: auto; right: auto;
    left: max(1rem, env(safe-area-inset-left, 0px));
    bottom: max(1rem, env(safe-area-inset-bottom, 0px));
    transform: none;
    width: 44px; height: 44px; padding: 0;
    justify-content: center;
    border-radius: 50%;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  }
  .company-id-trigger:hover { transform: none; }
  .to-top {
    right: max(1rem, env(safe-area-inset-right, 0px));
    bottom: max(1rem, env(safe-area-inset-bottom, 0px));
  }
}

@media (max-width: 380px) {
  .header-inner, .header-actions { gap: 0.5rem; }
  .brand { font-size: 1.05rem; }
  .theme-toggle { padding: 0.42rem 0.65rem; }
  .eyebrow { letter-spacing: 0.08em; }
  .stat { padding-left: 0.8rem; }
  .card { padding: 1.5rem; }
}

/* telefon în landscape și ecrane scurte */
@media (max-height: 520px) and (orientation: landscape) {
  :root { --header-h: 56px; }
  .hero { min-height: 0; }
  .hero-content { padding-top: 2.5rem; padding-bottom: 2.5rem; }
  .hero h1 { font-size: clamp(1.8rem, 5vw, 2.6rem); margin-bottom: 0.9rem; }
  .lead { margin-bottom: 1.25rem; }
  .section { padding-top: 3rem; padding-bottom: 3rem; }
  .triptych-panel { min-height: 0; }
  .brand { font-size: 1.15rem; }
}

/* monitoare mari: scalăm tot ce e în rem și lărgim containerul */
@media (min-width: 1600px) {
  html { font-size: 112.5%; }
  :root { --header-h: 84px; --truck-w: 200px; }
  .container { max-width: 1320px; }
  .truck-lane { height: 90px; }
}
@media (min-width: 2200px) {
  html { font-size: 125%; }
  :root { --header-h: 92px; --truck-w: 240px; --lane-pad: 48px; }
  .container { max-width: 1500px; }
  .truck-lane { height: 104px; }
}

/* 15. Mișcare redusă -------------------------------------- */
@media (prefers-reduced-motion: reduce) {
  .pallex-truck-runner, .pallex-truck-flip, .truck-wheel,
  .pallet-load-1, .pallet-load-2, .pallet-unload-1, .pallet-unload-2 { animation: none; }
  .js .reveal { opacity: 1; transform: none; transition: none; }
  .modal[open] { animation: none; }
  .card, .theme-toggle, .company-id-trigger, .to-top, .nav a::after { transition: none; }
}
