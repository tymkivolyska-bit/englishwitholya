// Original comic-strip art for the calendar: simple SVG scenes drawn in code.
// window.COMIC_SCENES[name]() returns the inner SVG for a 400x300 panel.
window.COMIC_SCENES = (() => {
  const ink = "#2b211c";
  const S = (o) => `stroke="${ink}" stroke-width="${o || 3}" stroke-linejoin="round" stroke-linecap="round"`;

  // a simple original cartoon person: x,y = feet centre; s = scale
  function person(x, y, o = {}) {
    const s = o.s || 1, skin = o.skin || "#f6cfae", shirt = o.shirt || "#c4473a", hair = o.hair || "#7a4b2a", legs = o.legs || "#3b4a66";
    const arm = o.arms || "down"; // down | up | out | hold
    const h = 120 * s, head = 20 * s, body = 42 * s;
    const hy = y - h + head, by = hy + head, ly = by + body;
    const arms = {
      down: `M${x - 14 * s} ${by + 8 * s} L${x - 22 * s} ${by + 36 * s} M${x + 14 * s} ${by + 8 * s} L${x + 22 * s} ${by + 36 * s}`,
      up: `M${x - 14 * s} ${by + 8 * s} L${x - 30 * s} ${by - 22 * s} M${x + 14 * s} ${by + 8 * s} L${x + 30 * s} ${by - 22 * s}`,
      out: `M${x - 14 * s} ${by + 8 * s} L${x - 40 * s} ${by + 14 * s} M${x + 14 * s} ${by + 8 * s} L${x + 40 * s} ${by + 14 * s}`,
      hold: `M${x - 14 * s} ${by + 8 * s} L${x - 4 * s} ${by + 28 * s} M${x + 14 * s} ${by + 8 * s} L${x + 4 * s} ${by + 28 * s}`
    }[arm];
    const mouth = o.mouth === "o" ? `<ellipse cx="${x}" cy="${hy + 8 * s}" rx="${4 * s}" ry="${5 * s}" fill="${ink}"/>`
      : o.mouth === "frown" ? `<path d="M${x - 7 * s} ${hy + 11 * s} Q${x} ${hy + 4 * s} ${x + 7 * s} ${hy + 11 * s}" fill="none" ${S(2.5)}/>`
      : `<path d="M${x - 8 * s} ${hy + 5 * s} Q${x} ${hy + 13 * s} ${x + 8 * s} ${hy + 5 * s}" fill="none" ${S(2.5)}/>`;
    const hat = o.hat ? `<path d="M${x - 22 * s} ${hy - 12 * s} L${x + 22 * s} ${hy - 12 * s} L${x + 15 * s} ${hy - 30 * s} L${x - 15 * s} ${hy - 30 * s} Z" fill="${o.hat}" ${S()}/>` : "";
    const hairD = o.bald ? "" : `<path d="M${x - 20 * s} ${hy - 2 * s} Q${x - 18 * s} ${hy - 26 * s} ${x} ${hy - 22 * s} Q${x + 20 * s} ${hy - 26 * s} ${x + 20 * s} ${hy - 2 * s} Q${x + 8 * s} ${hy - 14 * s} ${x - 20 * s} ${hy - 2 * s} Z" fill="${hair}" ${S(2)}/>`;
    return `<g>
      <path d="M${x - 10 * s} ${ly} L${x - 14 * s} ${y} M${x + 10 * s} ${ly} L${x + 14 * s} ${y}" ${S(9 * s)} stroke="${legs}"/>
      <path d="M${x - 10 * s} ${ly} L${x - 14 * s} ${y} M${x + 10 * s} ${ly} L${x + 14 * s} ${y}" fill="none" stroke="${legs}" stroke-width="${8 * s}" stroke-linecap="round"/>
      <path d="${arms}" stroke="${ink}" stroke-width="${8 * s}" stroke-linecap="round"/>
      <path d="${arms}" stroke="${skin}" stroke-width="${5 * s}" stroke-linecap="round"/>
      <rect x="${x - 16 * s}" y="${by}" width="${32 * s}" height="${body}" rx="${10 * s}" fill="${shirt}" ${S()}/>
      <circle cx="${x}" cy="${hy}" r="${head}" fill="${skin}" ${S()}/>
      ${hairD}${hat}
      <circle cx="${x - 7 * s}" cy="${hy - 3 * s}" r="${2.6 * s}" fill="${ink}"/><circle cx="${x + 7 * s}" cy="${hy - 3 * s}" r="${2.6 * s}" fill="${ink}"/>
      ${mouth}
    </g>`;
  }
  const kid = (x, y, o = {}) => person(x, y, Object.assign({ s: 0.75, shirt: "#c4473a", hair: "#d9a441" }, o));
  const mum = (x, y, o = {}) => person(x, y, Object.assign({ shirt: "#3d6b55", hair: "#6b3b23" }, o));
  const tallThief = (x, y, o = {}) => person(x, y, Object.assign({ s: 1.12, shirt: "#5b5f6e", hair: "#3a2a22", skin: "#efc6a4", legs: "#2d2d36" }, o));
  const shortThief = (x, y, o = {}) => person(x, y, Object.assign({ s: 0.95, shirt: "#8a5a3a", hat: "#3a3f4f", bald: true, legs: "#2d2d36" }, o));

  const room = (wall = "#f3e2c4", floor = "#b97c4c") => `<rect width="400" height="300" fill="${wall}"/><rect y="230" width="400" height="70" fill="${floor}"/><path d="M0 230 H400" ${S()}/>`;
  const windowNight = (x, y) => `<rect x="${x}" y="${y}" width="80" height="70" fill="#22305a" ${S()}/><path d="M${x + 40} ${y} V${y + 70} M${x} ${y + 35} H${x + 80}" ${S()}/><circle cx="${x + 20}" cy="${y + 15}" r="2" fill="#fff"/><circle cx="${x + 60}" cy="${y + 50}" r="2" fill="#fff"/><circle cx="${x + 62}" cy="${y + 14}" r="7" fill="#fff6c8"/>`;
  const tree = (x, y, s = 1) => `<path d="M${x} ${y - 110 * s} L${x - 45 * s} ${y - 20 * s} L${x + 45 * s} ${y - 20 * s} Z" fill="#2f6b45" ${S()}/><rect x="${x - 8 * s}" y="${y - 22 * s}" width="${16 * s}" height="${22 * s}" fill="#7a4b2a" ${S()}/><circle cx="${x - 14 * s}" cy="${y - 50 * s}" r="${5 * s}" fill="#d64b3c"/><circle cx="${x + 16 * s}" cy="${y - 38 * s}" r="${5 * s}" fill="#f2c14e"/><circle cx="${x + 4 * s}" cy="${y - 76 * s}" r="${5 * s}" fill="#d64b3c"/><path d="M${x} ${y - 124 * s} l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#f2c14e" ${S(2)}/>`;
  const suitcase = (x, y, c) => `<rect x="${x}" y="${y}" width="44" height="34" rx="5" fill="${c}" ${S()}/><path d="M${x + 14} ${y} v-8 h16 v8" fill="none" ${S()}/>`;
  const stars = (n) => Array.from({ length: n }, (_, k) => `<circle cx="${(k * 67) % 400}" cy="${(k * 37) % 120 + 10}" r="1.8" fill="#fff"/>`).join("");

  return {
    packing: () => `${room()}${suitcase(40, 196, "#3d6b9a")}${suitcase(300, 196, "#c4473a")}${suitcase(320, 164, "#f2c14e")}
      ${mum(110, 232, { arms: "out", mouth: "o" })}${person(220, 232, { shirt: "#3b4a66", hair: "#3a2a22", arms: "hold" })}${kid(290, 232, { arms: "down", mouth: "frown" })}`,
    attic: () => `<rect width="400" height="300" fill="#e9d2a8"/><path d="M0 0 L200 -40 L400 0 V300 H0Z" fill="#e9d2a8"/><path d="M0 90 L200 10 L400 90" fill="none" stroke="#9c6b3f" stroke-width="10"/>
      <rect y="230" width="400" height="70" fill="#9c6b3f"/><path d="M0 230 H400" ${S()}/>${windowNight(250, 110)}
      <rect x="40" y="190" width="170" height="44" rx="6" fill="#6a8fc4" ${S()}/><rect x="40" y="178" width="46" height="24" rx="8" fill="#fff" ${S()}/>${kid(150, 232, { arms: "down", mouth: "frown" })}`,
    airport: () => `<rect width="400" height="300" fill="#bfe0f2"/><rect y="220" width="400" height="80" fill="#8f9aa6"/><path d="M0 220 H400" ${S()}/>
      <path d="M250 70 h120 a14 14 0 0 1 0 28 h-120 l-30 -14 z" fill="#fff" ${S()}/><path d="M300 84 l-25 40 h22 l30 -40" fill="#c4473a" ${S()}/><path d="M350 70 l12 -22 h10 l-6 24" fill="#c4473a" ${S()}/>
      ${mum(70, 290, { arms: "out", mouth: "o" })}${person(150, 290, { shirt: "#3b4a66", hair: "#3a2a22", arms: "out", mouth: "o" })}${suitcase(195, 252, "#f2c14e")}`,
    alone: () => `${room("#f6e7cf")}${tree(330, 232, 1)}<rect x="30" y="140" width="80" height="60" fill="#fff" ${S()}/><path d="M30 140 l40 -20 l40 20" fill="none" ${S()}/>${kid(190, 240, { arms: "up", mouth: "o", s: 0.9 })}
      <path d="M120 90 l10 10 M270 90 l-10 10 M190 60 v14" ${S(4)}/>`,
    icecream: () => `${room("#e7d9f0", "#8c6a9c")}<rect x="250" y="120" width="120" height="80" rx="6" fill="#2b2b2b" ${S()}/><rect x="258" y="128" width="104" height="64" fill="#6fb6d8"/><path d="M290 200 l-10 30 M330 200 l10 30" ${S()}/>
      <rect x="40" y="190" width="150" height="40" rx="10" fill="#c4473a" ${S()}/><rect x="40" y="160" width="150" height="40" rx="12" fill="#d96a5c" ${S()}/>
      ${kid(115, 220, { arms: "hold", s: 0.8 })}<path d="M112 156 l8 26 l8 -26 z" fill="#e7b36a" ${S(2)}/><circle cx="120" cy="150" r="11" fill="#f6c3d4" ${S(2)}/><circle cx="120" cy="138" r="9" fill="#fff4dc" ${S(2)}/>`,
    burglars: () => `<rect width="400" height="300" fill="#1f2a4a"/>${stars(14)}<circle cx="340" cy="50" r="22" fill="#fff6c8"/>
      <path d="M20 230 V120 l70 -50 l70 50 V230 Z" fill="#7a3b33" ${S()}/><rect x="45" y="140" width="30" height="30" fill="#f2c14e" ${S()}/><rect x="100" y="170" width="34" height="60" fill="#4a2a22" ${S()}/>
      <rect y="230" width="400" height="70" fill="#dfe8f2"/><path d="M0 230 H400" ${S()}/>
      <rect x="250" y="190" width="130" height="58" rx="10" fill="#4f7a8c" ${S()}/><circle cx="280" cy="250" r="12" fill="#2b2b2b"/><circle cx="350" cy="250" r="12" fill="#2b2b2b"/>
      ${tallThief(200, 262, { mouth: "frown", arms: "out" })}${shortThief(250, 262, { mouth: "frown" })}`,
    plan: () => `${room("#f3e2c4")}<rect x="60" y="70" width="280" height="150" fill="#fffdf4" ${S()} transform="rotate(-3 200 145)"/>
      <path d="M100 190 V120 l50 -30 l50 30 V190 Z M220 190 V130 h80 v60" fill="none" stroke="#3d6b9a" stroke-width="3"/>
      <text x="230" y="110" font-family="Comic Neue, Comic Sans MS, cursive" font-weight="700" font-size="22" fill="#c4473a" transform="rotate(-3 200 145)">MY PLAN</text>
      <path d="M120 160 h12 M180 150 l10 10 M250 160 h20" stroke="#c4473a" stroke-width="5" stroke-linecap="round"/>
      ${kid(60, 290, { arms: "hold", s: 0.85 })}<path d="M60 200 l30 -20" stroke="#f2c14e" stroke-width="6" stroke-linecap="round"/>`,
    ice: () => `<rect width="400" height="300" fill="#1f2a4a"/>${stars(10)}<path d="M0 300 L0 230 H120 V200 H200 V170 H280 V140 H400 V300 Z" fill="#cfe8f5" ${S()}/>
      <path d="M130 205 h60 M210 175 h60 M290 145 h60" stroke="#fff" stroke-width="4"/>
      <g transform="rotate(28 170 200)">${tallThief(170, 200, { mouth: "o", arms: "up", s: 0.95 })}</g><path d="M250 130 l22 -8 M255 160 l26 0 M245 100 l14 -14" ${S(4)}/><path d="M120 200 q20 -8 40 0 M200 170 q20 -8 40 0" stroke="#fff" stroke-width="3" fill="none"/>`,
    paint: () => `${room("#f6e7cf", "#9c6b3f")}<path d="M60 0 L150 120 M120 0 L210 120" stroke="${ink}" stroke-width="2"/>
      <path d="M130 110 h40 v46 a20 6 0 0 1 -40 0 z" fill="#c4473a" ${S()}/><path d="M190 110 h40 v46 a20 6 0 0 1 -40 0 z" fill="#3d6b55" ${S()}/>
      <path d="M0 300 V230 H100 V200 H180 V170 H400 V300 Z" fill="#b97c4c" ${S()}/>${shortThief(300, 238, { mouth: "o", arms: "up" })}<path d="M250 120 l18 10 M250 150 l22 0" ${S(4)}/>`,
    police: () => `<rect width="400" height="300" fill="#2a375e"/>${stars(12)}<rect y="230" width="400" height="70" fill="#dfe8f2"/><path d="M0 230 H400" ${S()}/>
      <rect x="40" y="180" width="170" height="60" rx="14" fill="#fff" ${S()}/><path d="M80 180 l20 -26 h60 l20 26" fill="#fff" ${S()}/><rect x="112" y="140" width="26" height="12" rx="3" fill="#3d7fd8" ${S(2)}/><rect x="40" y="200" width="170" height="12" fill="#3d7fd8"/>
      <circle cx="80" cy="242" r="14" fill="#2b2b2b"/><circle cx="170" cy="242" r="14" fill="#2b2b2b"/>
      ${tallThief(270, 290, { mouth: "frown" })}${shortThief(335, 290, { mouth: "frown" })}<path d="M300 210 h10" stroke="#aaa" stroke-width="6"/>`,
    hug: () => `${room("#f6e7cf")}${tree(330, 232, 1.1)}<rect x="20" y="70" width="80" height="160" fill="#7a4b2a" ${S()}/><rect x="28" y="80" width="64" height="150" fill="#bfe0f2"/>
      ${mum(150, 252, { arms: "out" })}${kid(200, 252, { arms: "out" })}<path d="M175 60 c-10 -14 -30 -4 -20 12 l20 18 l20 -18 c10 -16 -10 -26 -20 -12 z" fill="#d64b3c" ${S(2)}/>`
  };
})();
