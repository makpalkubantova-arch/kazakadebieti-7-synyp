/* Киіз үй суреті (SVG): дала, тау, күн, киіз үй — шаңырақ, уық (күмбез), кереге, есік, басқұр */
window.yurtArt = function (p = {}) {
  const P = p.id || "ya", sky = p.sky !== false, c = p.counts;
  const orn = (x, y, s = 1, col = "#f2c14e") => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 C-6 -10 -18 -8 -18 0 C-18 7 -9 9 -7 3 M0 0 C6 -10 18 -8 18 0 C18 7 9 9 7 3 M0 0 V10" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
  const tulip = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q2 -14 0 -26" stroke="#4f7a2a" stroke-width="2.2" fill="none"/><path d="M-6 -26 Q-7 -38 -3 -40 L0 -34 L3 -40 Q7 -38 6 -26 Q0 -21 -6 -26Z" fill="#d6334a"/><path d="M0 -12 Q8 -18 10 -12 Q4 -8 0 -10Z" fill="#6e9a3a"/></g>`;
  const grass = Array.from({ length: 46 }, (_, i) => { const x = 20 + i * 17 + (i * 37 % 9), y = 520 + (i * 53 % 60); return `<path d="M${x} ${y} q-3 -12 -7 -16 M${x} ${y} q1 -14 3 -20 M${x} ${y} q4 -10 9 -13" stroke="#7d8a2a" stroke-width="2" fill="none" opacity=".7"/>`; }).join("");
  const uyq = Array.from({ length: 15 }, (_, i) => { const t = i / 14, x = 236 + t * 328, y = 336 + Math.sin(t * Math.PI) * 18; return `<path d="M${400 + (t - .5) * 78} 226 Q${400 + (t - .5) * 250} ${250 + Math.abs(t - .5) * 30} ${x} ${y}" stroke="#c9a77a" stroke-width="1.4" fill="none" opacity=".55"/>`; }).join("");
  const kerege = Array.from({ length: 13 }, (_, i) => { const x = 238 + i * 26; return `<path d="M${x} 352 L${x + 26} 452 M${x + 26} 352 L${x} 452" stroke="#b9925e" stroke-width="1.3" opacity=".35"/>`; }).join("");
  const band = Array.from({ length: 16 }, (_, i) => { const t = (i + .5) / 16, x = 230 + t * 340, y = 340 + Math.sin(t * Math.PI) * 24; return orn(x, y - 2, .45); }).join("");
  const scene = sky ? `
    <rect width="800" height="600" fill="url(#${P}sky)"/>
    <circle cx="612" cy="236" r="140" fill="url(#${P}sun)"/><circle cx="612" cy="236" r="46" fill="#fff4cf"/>
    <path d="M0 360 L90 250 L130 280 L210 190 L270 250 L330 210 L420 300 L500 220 L560 270 L640 180 L720 260 L800 220 V420 H0Z" fill="#b56a6e" opacity=".55"/>
    <path d="M210 190 L232 214 L218 212 L204 224 L196 206Z M640 180 L664 206 L650 204 L634 216 L626 198Z M500 220 L518 240 L506 238 L494 248 L488 234Z" fill="#fff3e6" opacity=".9"/>
    <path d="M0 400 Q120 330 260 372 T520 360 T800 380 V600 H0Z" fill="url(#${P}hill)"/>
    <path d="M0 470 Q200 420 420 450 T800 440 V600 H0Z" fill="url(#${P}ground)"/>
    ${grass}
    ${tulip(110, 560, 1.1)}${tulip(140, 575, .9)}${tulip(660, 565, 1.15)}${tulip(700, 580, .9)}${tulip(735, 558, 1)}${tulip(60, 585, .8)}` : "";
  return `<svg viewBox="0 0 800 600" class="yurt-art" preserveAspectRatio="${p.slice ? "xMidYMid slice" : "xMidYMid meet"}" role="img" aria-label="Киіз үй"><defs>
    <linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d58a"/><stop offset=".45" stop-color="#f4a45c"/><stop offset="1" stop-color="#e0704f"/></linearGradient>
    <radialGradient id="${P}sun"><stop offset="0" stop-color="#fff6d6" stop-opacity=".95"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a24a"/><stop offset="1" stop-color="#8f7a2c"/></linearGradient>
    <linearGradient id="${P}ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b59a42"/><stop offset="1" stop-color="#6e5a1e"/></linearGradient>
    <linearGradient id="${P}felt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8c4a0"/><stop offset=".18" stop-color="#fff9ec"/><stop offset=".55" stop-color="#f3e6cc"/><stop offset="1" stop-color="#bfa27a"/></linearGradient>
    <linearGradient id="${P}dome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2d0ae"/><stop offset=".25" stop-color="#fffbf1"/><stop offset=".6" stop-color="#f1e2c4"/><stop offset="1" stop-color="#b89b72"/></linearGradient>
    <linearGradient id="${P}red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e1d16"/><stop offset=".3" stop-color="#d6332a"/><stop offset=".7" stop-color="#b3261e"/><stop offset="1" stop-color="#6e1410"/></linearGradient>
    <linearGradient id="${P}gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#a8781f"/></linearGradient>
    <linearGradient id="${P}door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1912"/><stop offset=".5" stop-color="#c0392b"/><stop offset="1" stop-color="#7a1912"/></linearGradient>
    <radialGradient id="${P}shine" cx="35%" cy="20%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="${P}soft"><feGaussianBlur stdDeviation="8"/></filter></defs>
    ${scene}
    <ellipse cx="400" cy="486" rx="230" ry="26" fill="#3a1d08" opacity=".35" filter="url(#${P}soft)"/>
    <g class="p" data-r="kere">
      <path d="M230 334 L230 470 Q400 500 570 470 L570 334 Q400 362 230 334Z" fill="url(#${P}felt)"/>${kerege}
      <path d="M230 448 Q400 478 570 448 L570 470 Q400 500 230 470Z" fill="url(#${P}red)"/>
      <path d="M230 455 Q400 485 570 455" stroke="url(#${P}gold)" stroke-width="2.5" fill="none" stroke-dasharray="10 6"/>
    </g>
    <g class="p" data-r="uyq">
      <path d="M220 338 Q246 258 358 226 L442 226 Q554 258 580 338 Q400 368 220 338Z" fill="url(#${P}dome)"/>${uyq}
      <path d="M244 300 Q400 326 556 300" stroke="url(#${P}red)" stroke-width="9" fill="none"/><path d="M244 300 Q400 326 556 300" stroke="#f2c14e" stroke-width="2" fill="none" stroke-dasharray="8 6"/>
      <path d="M220 338 Q246 258 358 226 L442 226 Q554 258 580 338 Q400 368 220 338Z" fill="url(#${P}shine)"/>
    </g>
    <path d="M226 336 Q400 364 574 336 L574 356 Q400 386 226 356Z" fill="url(#${P}red)"/>${band}
    <g transform="translate(366 374)"><path d="M0 0 H68 V96 Q34 102 0 96Z" fill="url(#${P}gold)"/><path d="M5 5 H63 V91 Q34 97 5 91Z" fill="url(#${P}door)"/>
      <path d="M34 5 V93" stroke="#f2c14e" stroke-width="2"/>${orn(19, 30, .7)}${orn(49, 30, .7)}${orn(19, 64, .7)}${orn(49, 64, .7)}</g>
    <g class="p" data-r="shan">
      <ellipse cx="400" cy="224" rx="50" ry="13" fill="url(#${P}gold)" stroke="#7a4a10" stroke-width="2"/>
      <ellipse cx="400" cy="222" rx="36" ry="8" fill="#6e2a10"/>
      <path d="M368 222 Q400 200 432 222 M378 223 Q400 196 422 223" stroke="url(#${P}gold)" stroke-width="4" fill="none"/>
      <ellipse cx="392" cy="219" rx="18" ry="3" fill="#fff" opacity=".5"/>
    </g>
    ${c ? `<g class="ylab"><path d="M450 214 L560 150" stroke="#f2c14e" stroke-width="2"/><rect x="556" y="122" width="200" height="50" rx="14" fill="#f2c14e"/><text x="656" y="155" text-anchor="middle">Шаңырақ · ${c.shan}</text>
      <path d="M262 280 L150 220" stroke="#f2c14e" stroke-width="2"/><rect x="30" y="192" width="170" height="50" rx="14" fill="#c0392b"/><text x="115" y="225" text-anchor="middle">Уық · ${c.uyq}</text>
      <path d="M560 420 L650 470" stroke="#f2c14e" stroke-width="2"/><rect x="600" y="462" width="180" height="50" rx="14" fill="#1f9aa8"/><text x="690" y="495" text-anchor="middle">Кереге · ${c.kere}</text></g>` : ""}
  </svg>`;
};
