// scene-observatory.js — Level 3 painter: "The Botanical Observatory".
// A glass dome over night sky, a brass telescope among orchids and
// monstera leaves, a globe, a fountain, hanging lanterns and a cat.
// variant 1 (the twin map) changes exactly the ten listed differences.

import {
  butterfly, circle, curve, ellipse, fishShape, flagOnPole, flower, lantern,
  leaf, line, polygon, radialGlow, ring, roundedRect, seededPoints, sparkle,
  star, verticalGradient,
} from './draw-helpers.js';

export function paintBotanicalObservatory(ctx, variant, time) {
  paintNightSkyThroughDome(ctx, variant, time);
  paintGlassDomeRibs(ctx);
  paintBackWallAndWindows(ctx, variant);
  paintWoodenFloorAndRug(ctx);
  paintHangingVinesAndLights(ctx, variant, time);
  paintButterflies(ctx, variant, time);
  paintBrassTelescope(ctx, variant);
  paintLeafyPlants(ctx, time);
  paintOrchidStand(ctx, variant);
  paintGlobeOnStand(ctx, variant);
  paintFountain(ctx, variant, time);
  paintBookStackAndTeaTable(ctx, variant);
  paintObservatoryCat(ctx, variant, time);
  paintChartsAndInstruments(ctx);
}

function paintNightSkyThroughDome(ctx, variant, time) {
  ctx.fillStyle = verticalGradient(ctx, 0, 512, [
    [0, '#131a3e'], [0.42, '#27356e'], [0.72, '#1d4a52'], [1, '#14382e'],
  ]);
  ctx.fillRect(0, 0, 604, 512);
  for (const p of seededPoints(8808, 130, 6, 6, 598, 300)) {
    const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(time * 1.6 + p.r * 11));
    circle(ctx, p.x, p.y, 0.8 + p.s * 1.8, `rgba(255,248,220,${(0.9 * twinkle).toFixed(2)})`);
    if (p.s > 0.86) sparkle(ctx, p.x, p.y, 6, `rgba(255,244,200,${(0.7 * twinkle).toFixed(2)})`);
  }
  // Milky-way band of faint stars.
  for (const p of seededPoints(9909, 90, 60, 20, 520, 190)) {
    const bandY = 30 + (p.x - 60) * 0.24;
    if (Math.abs(p.y - bandY) < 34) {
      circle(ctx, p.x, p.y, 0.7 + p.s * 1.1, 'rgba(210,225,255,0.5)');
    }
  }
  // Crescent moon, top left.
  radialGlow(ctx, 76, 66, 62, 'rgba(255,240,190,0.45)', 'rgba(255,240,190,0)');
  circle(ctx, 76, 66, 26, '#ffeeb4');
  circle(ctx, 90, 56, 22, '#1a2450');
  // Difference 1: the ringed planet keeps its ring — or loses it.
  const px = 470;
  const py = 84;
  radialGlow(ctx, px, py, 66, 'rgba(255,190,140,0.4)', 'rgba(255,190,140,0)');
  if (variant === 0) {
    ctx.strokeStyle = '#f4c97a';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(px, py, 58, 17, -0.32, Math.PI * 0.95, Math.PI * 2.05);
    ctx.stroke();
  }
  circle(ctx, px, py, 33, '#e8875a');
  ellipse(ctx, px, py - 12, 30, 9, '#f2a56b');
  ellipse(ctx, px, py + 4, 32, 9, '#d96f45');
  ellipse(ctx, px, py + 18, 27, 8, '#f2a56b');
  circle(ctx, px + 12, py + 8, 8, '#c9502e');
  ellipse(ctx, px - 12, py - 18, 11, 6, 'rgba(255,230,200,0.65)', -0.4);
  if (variant === 0) {
    ctx.strokeStyle = '#ffd98f';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(px, py, 58, 17, -0.32, Math.PI * -0.05, Math.PI * 0.95);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(200,140,60,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(px, py, 66, 20, -0.32, Math.PI * -0.05, Math.PI * 0.95);
    ctx.stroke();
  }
  // Small companion moons and a comet.
  circle(ctx, 388, 52, 9, '#cfd8f2');
  circle(ctx, 556, 150, 7, '#e8d8f2');
  curve(ctx, 150, 150, 196, 118, 246, 104, 'rgba(190,230,255,0.75)', 3.4);
  curve(ctx, 150, 158, 200, 130, 248, 116, 'rgba(190,230,255,0.4)', 2.2);
  circle(ctx, 148, 152, 6, '#eaf6ff');
  sparkle(ctx, 148, 152, 13, 'rgba(220,245,255,0.85)');
}

function paintGlassDomeRibs(ctx) {
  // Radial ribs fanning from the dome crown.
  ctx.strokeStyle = 'rgba(150,200,190,0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(302, 330);
    ctx.quadraticCurveTo(302 + Math.cos(a) * 330, 330 + Math.sin(a) * 330,
      302 + Math.cos(a) * 356, 330 + Math.sin(a) * 356);
    ctx.stroke();
  }
  // Concentric glass bands.
  for (const r of [128, 208, 288, 352]) {
    ctx.strokeStyle = `rgba(150,200,190,${r === 352 ? 0.85 : 0.45})`;
    ctx.lineWidth = r === 352 ? 8 : 3.4;
    ctx.beginPath();
    ctx.arc(302, 330, r, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  // Glass sheen.
  polygon(ctx, [[70, 250], [190, 60], [250, 60], [130, 250]], 'rgba(190,240,255,0.07)');
  polygon(ctx, [[400, 240], [500, 70], [532, 70], [436, 240]], 'rgba(190,240,255,0.06)');
  // Crown finial and weathervane.
  circle(ctx, 302, 26, 10, '#c9a227');
  line(ctx, 302, 26, 302, 2, '#c9a227', 4);
  flagOnPole(ctx, 302, 16, 14, '#e2557a', 1);
}

function paintBackWallAndWindows(ctx, variant) {
  ctx.fillStyle = verticalGradient(ctx, 300, 430, [[0, '#1e4a3e'], [1, '#173a30']]);
  ctx.fillRect(0, 318, 604, 112);
  // Arched windows glowing with garden light.
  for (const wx of [66, 212, 392, 538]) {
    roundedRect(ctx, wx - 34, 330, 68, 88, 30, '#0f2e3e');
    roundedRect(ctx, wx - 28, 336, 56, 76, 24, '#2a6a7d');
    ellipse(ctx, wx, 398, 30, 18, '#1d4a3a');
    circle(ctx, wx - 14, 362, 3, '#ffeeb4');
    circle(ctx, wx + 16, 352, 2.4, '#ffeeb4');
    line(ctx, wx, 336, wx, 412, 'rgba(150,200,190,0.7)', 3.4);
    line(ctx, wx - 28, 374, wx + 28, 374, 'rgba(150,200,190,0.7)', 3.4);
    strokeArch(ctx, wx);
  }
  // Difference 9: the dome clock shows a different time on the twin.
  drawDomeClock(ctx, 212, 96, variant === 1);
}

function strokeArch(ctx, wx) {
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.roundRect(wx - 34, 330, 68, 88, 30);
  ctx.stroke();
}

function drawDomeClock(ctx, x, y, twinTime) {
  radialGlow(ctx, x, y, 52, 'rgba(255,224,150,0.35)', 'rgba(255,224,150,0)');
  circle(ctx, x, y, 31, '#f7ead2');
  ring(ctx, x, y, 31, '#8a5a2b', 6);
  ring(ctx, x, y, 24, 'rgba(138,90,43,0.4)', 1.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, x + Math.cos(a) * 20, y + Math.sin(a) * 20,
      x + Math.cos(a) * 24, y + Math.sin(a) * 24, '#5a3a1a', i % 3 === 0 ? 3.4 : 1.8);
  }
  const hourA = twinTime ? -Math.PI * 0.08 : -Math.PI * 0.72;
  const minA = twinTime ? Math.PI * 0.55 : Math.PI * 0.28;
  line(ctx, x, y, x + Math.cos(hourA) * 14, y + Math.sin(hourA) * 14, '#3a2410', 4.6);
  line(ctx, x, y, x + Math.cos(minA) * 20, y + Math.sin(minA) * 20, '#3a2410', 3.2);
  circle(ctx, x, y, 3.6, '#c0392b');
}

function paintWoodenFloorAndRug(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 424, 512, [[0, '#8a5a33'], [1, '#5e3a1e']]);
  ctx.fillRect(0, 424, 604, 88);
  for (let i = 0; i < 9; i++) {
    line(ctx, i * 76 - 30, 512, i * 76 + 26, 424, 'rgba(40,22,8,0.45)', 2.6);
  }
  line(ctx, 0, 452, 604, 452, 'rgba(40,22,8,0.35)', 2.4);
  line(ctx, 0, 484, 604, 484, 'rgba(40,22,8,0.35)', 2.4);
  // Round woven rug under the fountain.
  ellipse(ctx, 302, 488, 196, 30, '#7a2e4d');
  ellipse(ctx, 302, 488, 172, 25, '#a03d5e');
  ellipse(ctx, 302, 488, 138, 19, '#c95a7a');
  ellipse(ctx, 302, 488, 96, 13, '#e8a13a');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 302 + Math.cos(a) * 156, 488 + Math.sin(a) * 22, 4, '#ffd98f');
  }
}

function paintHangingVinesAndLights(ctx, variant, time) {
  // String lights sagging between the ribs.
  const strings = [
    { x0: 26, y0: 196, x1: 302, y1: 150, sag: 58 },
    { x0: 302, y0: 150, x1: 578, y1: 200, sag: 58 },
  ];
  const palette = ['#ffd23e', '#ff8ac2', '#7ae0c3', '#ffb84d', '#a8c8ff'];
  strings.forEach((s, si) => {
    curve(ctx, s.x0, s.y0, (s.x0 + s.x1) / 2, Math.max(s.y0, s.y1) + s.sag, s.x1, s.y1,
      'rgba(20,40,34,0.85)', 2.2);
    for (let i = 1; i < 10; i++) {
      const t = i / 10;
      const x = (1 - t) * (1 - t) * s.x0 + 2 * (1 - t) * t * ((s.x0 + s.x1) / 2) + t * t * s.x1;
      const y = (1 - t) * (1 - t) * s.y0 + 2 * (1 - t) * t * (Math.max(s.y0, s.y1) + s.sag) + t * t * s.y1;
      const glow = 0.55 + 0.45 * Math.sin(time * 2.6 + i * 1.4 + si * 3);
      radialGlow(ctx, x, y + 9, 17, `rgba(255,214,120,${(0.4 * glow).toFixed(2)})`, 'rgba(255,214,120,0)');
      circle(ctx, x, y + 9, 5.2, palette[(i + si * 2) % palette.length]);
      circle(ctx, x - 1.6, y + 7.4, 1.7, '#ffffff');
    }
  });
  // Hanging paper lanterns on cords.
  const lanterns = [[92, 262, '#ff8ac2'], [196, 226, '#ffd23e'], [420, 222, '#7ae0c3'], [548, 258, '#a8c8ff']];
  for (const [x, y, c] of lanterns) {
    line(ctx, x, y - 58, x, y - 16, 'rgba(20,40,34,0.8)', 2);
    lantern(ctx, x, y, 16, c, 0.42);
  }
  // Difference 5: this lantern hangs by the telescope — gone on the twin.
  if (variant === 0) {
    line(ctx, 486, 232, 486, 282, 'rgba(20,40,34,0.8)', 2.2);
    lantern(ctx, 486, 300, 19, '#ff6b6b', 0.5);
  }
  // Trailing vines with leaves from the dome edge.
  for (const vx of [38, 566, 262, 352]) {
    const len = 70 + (vx % 3) * 22;
    curve(ctx, vx, 238, vx + 14, 238 + len * 0.55, vx - 6, 238 + len, '#2e7d4f', 3.4);
    for (let i = 0; i < 6; i++) {
      leaf(ctx, vx + Math.sin(i * 1.7) * 10, 252 + i * (len / 6), 17, 7,
        i % 2 ? 0.5 : 2.4, i % 2 ? '#35a05c' : '#2e8a52');
    }
  }
}

function paintButterflies(ctx, variant, time) {
  // Difference 3: orange wings here, blue on the twin.
  butterfly(ctx, 128, 150, 21, variant === 0 ? '#ff8c1a' : '#3a9bdc',
    variant === 0 ? '#7a2e00' : '#123a6e', time * 9);
  butterfly(ctx, 512, 356, 15, '#c77dff', '#4a1e7a', time * 8 + 2);
  butterfly(ctx, 238, 322, 13, '#ff8ac2', '#7a1e4d', time * 10 + 4);
  butterfly(ctx, 428, 140, 12, '#7ae0c3', '#0e5a44', time * 9 + 1);
}

function paintBrassTelescope(ctx, variant) {
  const pivotX = 296;
  const pivotY = 292;
  // Tripod legs with brass feet.
  for (const [fx, fy] of [[228, 428], [296, 438], [368, 428]]) {
    line(ctx, pivotX, pivotY, fx, fy, '#6b3a20', 9);
    line(ctx, pivotX, pivotY, fx, fy, '#8a5a33', 4.4);
    circle(ctx, fx, fy + 3, 7, '#c9a227');
  }
  line(ctx, 248, 384, 344, 384, '#6b3a20', 5);
  // Difference 2: polished brass tube, teal enamel on the twin.
  const tube = variant === 0 ? '#c98a2b' : '#0e9aa7';
  const tubeDark = variant === 0 ? '#96650f' : '#0a6e78';
  ctx.save();
  ctx.translate(pivotX, pivotY);
  ctx.rotate(-0.62);
  roundedRect(ctx, -96, -19, 196, 38, 17, tube);
  roundedRect(ctx, -96, -19, 196, 13, 6, 'rgba(255,255,255,0.35)');
  roundedRect(ctx, 74, -24, 34, 48, 9, tubeDark);
  ellipse(ctx, 108, 0, 9, 21, '#bfe8ff');
  ellipse(ctx, 108, 0, 5, 13, '#eaf6ff');
  roundedRect(ctx, -118, -11, 26, 22, 6, tubeDark);
  circle(ctx, -122, 0, 8, '#2c2c44');
  for (const bx of [-64, -6, 52]) {
    roundedRect(ctx, bx, -21, 12, 42, 4, tubeDark);
    circle(ctx, bx + 6, -24, 4.4, '#ffd94d');
  }
  // Finder scope riding on top.
  roundedRect(ctx, 6, -38, 74, 13, 6, tubeDark);
  ellipse(ctx, 80, -31, 5, 6.4, '#bfe8ff');
  ctx.restore();
  circle(ctx, pivotX, pivotY, 17, '#8a5a2b');
  circle(ctx, pivotX, pivotY, 9, '#c9a227');
  star(ctx, pivotX, pivotY, 6.4, 2.8, 5, '#7a4a10');
  // Hanging counterweight chain and a star chart on an easel.
  curve(ctx, pivotX - 30, pivotY + 16, pivotX - 44, pivotY + 62, pivotX - 34, pivotY + 96, '#c9a227', 2.6);
  circle(ctx, pivotX - 34, pivotY + 104, 10, '#5e6a72');
}

function paintOrchidStand(ctx, variant) {
  const x = 150;
  // Plant stand with curved legs.
  line(ctx, x - 30, 392, x - 38, 448, '#4a3220', 6);
  line(ctx, x + 30, 392, x + 38, 448, '#4a3220', 6);
  line(ctx, x - 34, 424, x + 34, 424, '#4a3220', 4);
  ellipse(ctx, x, 392, 44, 10, '#6b3a20');
  // Glazed pot with a painted band.
  polygon(ctx, [[x - 36, 344], [x + 36, 344], [x + 27, 392], [x - 27, 392]], '#31556e');
  polygon(ctx, [[x - 36, 344], [x + 36, 344], [x + 33, 360], [x - 33, 360]], '#4db8ff');
  for (let i = -2; i <= 2; i++) flower(ctx, x + i * 14, 374, 5.4, '#ffd6e8', '#ffd23e', 5);
  // Broad leaves fanning from the pot.
  leaf(ctx, x - 6, 348, 62, 17, Math.PI + 0.55, '#2e8a52');
  leaf(ctx, x + 4, 348, 66, 18, -0.5, '#35a05c');
  leaf(ctx, x, 350, 52, 15, -1.25, '#2e7d4f');
  leaf(ctx, x - 12, 350, 46, 13, Math.PI + 1.05, '#35a05c');
  // Two arching stems; difference 4 drops the topmost bloom on the twin.
  curve(ctx, x, 346, x - 44, 296, x - 52, 252, '#2e7d4f', 4);
  curve(ctx, x + 6, 346, x + 48, 300, x + 44, 262, '#2e7d4f', 4);
  const blooms = [
    [-52, 252, 19], [-48, 284, 16], [-34, 310, 15],
    [44, 262, 18], [42, 294, 15],
  ];
  blooms.forEach(([dx, y, r], i) => {
    if (variant === 1 && i === 3) return;
    radialGlow(ctx, x + dx, y, r * 1.9, 'rgba(255,120,190,0.35)', 'rgba(255,120,190,0)');
    flower(ctx, x + dx, y, r, i % 2 ? '#ff6fb5' : '#e0218a', '#ffe066', 5);
    circle(ctx, x + dx, y, r * 0.26, '#8e0e4e');
    circle(ctx, x + dx - r * 0.3, y - r * 0.3, r * 0.14, '#ffffff');
  });
  circle(ctx, x - 54, 238, 6, '#ffb8d9');
  circle(ctx, x + 40, 248, 5.4, '#ffb8d9');
}

function paintLeafyPlants(ctx, time) {
  // Monstera giants in the corners.
  drawMonstera(ctx, 44, 470, 1, time);
  drawMonstera(ctx, 562, 474, -1, time + 2);
  // Ferns and flower beds along the wall.
  for (const fx of [228, 452]) drawFern(ctx, fx, 446, 56);
  const bedFlowers = ['#ff8ac2', '#ffd23e', '#c77dff', '#ff6b6b', '#7ae0c3'];
  for (let i = 0; i < 16; i++) {
    const x = 196 + i * 14 + (i % 3) * 4;
    if (x > 262 && x < 348) continue;
    line(ctx, x, 452, x, 434, '#2e7d4f', 2.6);
    flower(ctx, x, 430, 7.4, bedFlowers[i % bedFlowers.length], '#fff3d6', 6);
  }
  // Cactus in a terracotta pot, right of the telescope.
  roundedRect(ctx, 428, 404, 40, 34, 5, '#c96a45');
  roundedRect(ctx, 424, 398, 48, 12, 4, '#e08a5f');
  roundedRect(ctx, 440, 338, 17, 64, 8, '#2e9e5b');
  roundedRect(ctx, 420, 356, 12, 30, 6, '#35b56a');
  roundedRect(ctx, 420, 356, 24, 11, 5, '#35b56a');
  roundedRect(ctx, 462, 348, 12, 36, 6, '#35b56a');
  roundedRect(ctx, 452, 372, 22, 11, 5, '#35b56a');
  flower(ctx, 448, 334, 9, '#ff8ac2', '#ffe066', 6);
  for (const [dx, dy] of [[-4, -44], [5, -30], [-3, -16], [26, -24], [-22, -32]]) {
    circle(ctx, 448 + dx, 404 + dy, 1.8, '#dff5e2');
  }
  // Watering can by the fern.
  const wx = 492;
  const wy = 452;
  roundedRect(ctx, wx - 20, wy - 26, 40, 28, 7, '#0e9aa7');
  curve(ctx, wx - 20, wy - 20, wx - 44, wy - 30, wx - 50, wy - 44, '#0a6e78', 7);
  circle(ctx, wx - 51, wy - 46, 7, '#0a6e78');
  curve(ctx, wx + 20, wy - 24, wx + 40, wy - 34, wx + 38, wy - 8, '#0a6e78', 5);
  flower(ctx, wx, wy - 12, 7, '#ffd6e8', '#ffd23e', 5);
}

function drawMonstera(ctx, x, baseY, flip, time) {
  polygon(ctx, [[x - 30, baseY - 44], [x + 30, baseY - 44], [x + 22, baseY], [x - 22, baseY]], '#8a4a2b');
  roundedRect(ctx, x - 33, baseY - 54, 66, 14, 5, '#a85f38');
  const sway = Math.sin(time * 1.1 + x) * 0.03;
  const leaves = [
    [0, -150, 96, -1.45], [flip * 34, -128, 84, flip > 0 ? -0.8 : Math.PI + 0.8],
    [flip * -30, -118, 78, flip > 0 ? Math.PI + 0.75 : -0.75],
    [flip * 14, -96, 66, flip > 0 ? -0.35 : Math.PI + 0.35],
    [flip * -16, -84, 58, flip > 0 ? Math.PI + 0.4 : -0.4],
  ];
  for (const [dx, dy, len, angle] of leaves) {
    curve(ctx, x, baseY - 50, x + dx * 0.6, baseY + dy * 0.62, x + dx, baseY + dy, '#2e7d4f', 4.4);
    leaf(ctx, x + dx, baseY + dy, len, len * 0.34, angle + sway, '#2f9e5f');
    leaf(ctx, x + dx, baseY + dy, len * 0.72, len * 0.24, angle + sway + 0.16, '#35b56a');
  }
}

function drawFern(ctx, x, baseY, h) {
  for (let i = -3; i <= 3; i++) {
    const angle = -Math.PI / 2 + i * 0.34;
    const ex = x + Math.cos(angle) * h;
    const ey = baseY + Math.sin(angle) * h;
    curve(ctx, x, baseY, x + Math.cos(angle) * h * 0.6, baseY + Math.sin(angle) * h * 0.72,
      ex, ey + 12, '#2e8a52', 3.2);
    for (let j = 1; j <= 4; j++) {
      const t = j / 5;
      leaf(ctx, x + (ex - x) * t, baseY + (ey + 12 - baseY) * t, 15 - j * 2, 4.6,
        angle + 0.85, '#35a05c');
      leaf(ctx, x + (ex - x) * t, baseY + (ey + 12 - baseY) * t, 15 - j * 2, 4.6,
        angle - 0.85, '#2e9e5f');
    }
  }
}

function paintGlobeOnStand(ctx, variant) {
  const x = 96;
  const y = 436;
  // Wooden stand with a meridian arc.
  line(ctx, x, y + 34, x, y + 62, '#6b3a20', 8);
  ellipse(ctx, x, y + 66, 34, 8, '#6b3a20');
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.ellipse(x, y, 44, 44, 0.42, Math.PI * 0.6, Math.PI * 1.85);
  ctx.stroke();
  circle(ctx, x, y, 38, '#2a7ab8');
  ellipse(ctx, x - 12, y - 14, 20, 13, 'rgba(160,220,255,0.5)', -0.5);
  // Difference 6: one continent is green, then magenta on the twin.
  const continent = variant === 0 ? '#35b56a' : '#e83e8c';
  polygon(ctx, [[x - 26, y - 18], [x - 4, y - 26], [x + 4, y - 8], [x - 8, y + 2],
    [x - 20, y - 2], [x - 28, y - 10]], continent);
  polygon(ctx, [[x - 12, y + 8], [x + 2, y + 6], [x - 2, y + 26], [x - 14, y + 28]], '#7ac74f');
  polygon(ctx, [[x + 14, y - 22], [x + 30, y - 14], [x + 26, y + 2], [x + 12, y - 4]], '#e8c95a');
  polygon(ctx, [[x + 16, y + 14], [x + 30, y + 18], [x + 22, y + 30], [x + 12, y + 24]], '#35b56a');
  ring(ctx, x, y, 38, 'rgba(20,60,90,0.55)', 2.4);
  curve(ctx, x - 38, y + 8, x, y + 20, x + 38, y + 8, 'rgba(255,255,255,0.4)', 1.8);
  curve(ctx, x - 36, y - 16, x, y - 6, x + 36, y - 16, 'rgba(255,255,255,0.4)', 1.8);
}

function paintBookStackAndTeaTable(ctx, variant) {
  // Stack of astronomy tomes; difference 8 recolours the top book.
  const x = 392;
  const books = [
    [76, 18, '#31556e', 'STARS'], [66, 17, '#7a2e4d', 'MOONS'],
    [72, 18, '#2e7d4f', 'FERNS'], [62, 20, variant === 0 ? '#c0392b' : '#7c4dbd', 'MAPS'],
  ];
  let by = 470;
  for (const [w, h, color] of books) {
    roundedRect(ctx, x - w / 2, by - h, w, h, 3, color);
    roundedRect(ctx, x - w / 2 + 4, by - h + 3, w - 12, h - 6, 2, '#f7ead2');
    roundedRect(ctx, x - w / 2, by - h, 9, h, 3, color);
    star(ctx, x - w / 2 + 4.5, by - h / 2, 3.6, 1.6, 5, '#ffd94d');
    by -= h + 2;
  }
  // Reading glasses resting on the top book.
  ring(ctx, x - 12, by - 6, 8, '#3a2a1a', 2.2);
  ring(ctx, x + 10, by - 6, 8, '#3a2a1a', 2.2);
  line(ctx, x - 4, by - 7, x + 2, by - 7, '#3a2a1a', 2.2);
  // Tea table with a steaming pot and cups.
  const tx = 520;
  const ty = 402;
  ellipse(ctx, tx, ty, 52, 13, '#6b3a20');
  ellipse(ctx, tx, ty - 4, 52, 13, '#8a5a33');
  line(ctx, tx, ty + 6, tx, ty + 52, '#4a3220', 8);
  ellipse(ctx, tx, ty + 56, 30, 7, '#4a3220');
  ellipse(ctx, tx - 14, ty - 22, 20, 16, '#31556e');
  curve(ctx, tx - 32, ty - 26, tx - 46, ty - 34, tx - 48, ty - 22, '#31556e', 6);
  curve(ctx, tx + 6, ty - 28, tx + 22, ty - 34, tx + 20, ty - 14, '#31556e', 5);
  circle(ctx, tx - 14, ty - 40, 5, '#c9a227');
  flower(ctx, tx - 14, ty - 22, 7, '#ffd6e8', '#ffd23e', 5);
  curve(ctx, tx - 20, ty - 52, tx - 26, ty - 66, tx - 18, ty - 78, 'rgba(255,255,255,0.65)', 2.6);
  curve(ctx, tx - 6, ty - 52, tx, ty - 68, tx - 8, ty - 80, 'rgba(255,255,255,0.5)', 2.4);
  roundedRect(ctx, tx + 24, ty - 18, 20, 13, 4, '#f7ead2');
  curve(ctx, tx + 44, ty - 15, tx + 52, ty - 12, tx + 44, ty - 7, '#f7ead2', 3);
}

function paintFountain(ctx, variant, time) {
  const x = 330;
  const y = 466;
  // Stone basin with a scalloped rim.
  polygon(ctx, [[x - 88, y - 8], [x + 88, y - 8], [x + 66, y + 30], [x - 66, y + 30]], '#7d8b96');
  polygon(ctx, [[x - 88, y - 8], [x + 88, y - 8], [x + 80, y + 8], [x - 80, y + 8]], '#97a8b4');
  ellipse(ctx, x, y - 8, 88, 19, '#5e6a72');
  ellipse(ctx, x, y - 9, 80, 16, '#3ec6e0');
  ellipse(ctx, x, y - 10, 66, 12, '#7ae0f2');
  for (let i = 0; i < 5; i++) {
    const rx = x - 52 + i * 26;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(rx, y - 9 + (i % 2) * 4, 12 + Math.sin(time * 2.4 + i) * 3, 3.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Central spout with arcing water jets.
  roundedRect(ctx, x - 9, y - 58, 18, 52, 6, '#97a8b4');
  ellipse(ctx, x, y - 58, 30, 9, '#7d8b96');
  ellipse(ctx, x, y - 60, 24, 7, '#3ec6e0');
  circle(ctx, x, y - 72, 8, '#c9a227');
  for (const side of [-1, 1]) {
    curve(ctx, x, y - 72, x + side * 42, y - 88, x + side * 66, y - 16,
      'rgba(170,235,255,0.85)', 3.6);
    curve(ctx, x, y - 66, x + side * 30, y - 76, x + side * 44, y - 14,
      'rgba(170,235,255,0.55)', 2.6);
    for (let i = 0; i < 4; i++) {
      circle(ctx, x + side * (58 + i * 5), y - 22 - i * 7 + Math.sin(time * 5 + i) * 2, 2.6,
        'rgba(220,250,255,0.9)');
    }
  }
  // Difference 10: three goldfish circle the basin, two on the twin.
  const fish = [[-44, -6, '#ff8c1a', 1], [38, -12, '#ff5a5a', -1], [2, -2, '#ffd23e', 1]];
  fish.forEach(([dx, dy, color, flip], i) => {
    if (variant === 1 && i === 2) return;
    fishShape(ctx, x + dx, y + dy, 30, color, '#ffffff', flip, time * 8 + i * 2);
  });
  // Lily pads with a pink bloom.
  ellipse(ctx, x - 64, y - 13, 15, 6, '#2e9e5b');
  ellipse(ctx, x + 62, y - 6, 13, 5.4, '#35b56a');
  flower(ctx, x - 64, y - 18, 8, '#ff8ac2', '#ffe066', 6);
}

function paintObservatoryCat(ctx, variant, time) {
  // Velvet cushion; difference 7 removes the cat on the twin.
  ellipse(ctx, 512, 484, 52, 15, '#7a2e4d');
  ellipse(ctx, 512, 478, 52, 15, '#a03d5e');
  for (const dx of [-34, -12, 12, 34]) circle(ctx, 512 + dx, 478, 3.4, '#ffd94d');
  if (variant === 1) {
    // A ball of yarn left behind where the cat was.
    circle(ctx, 512, 466, 15, '#4db8ff');
    curve(ctx, 500, 456, 512, 466, 524, 456, '#2a7ab8', 2.6);
    curve(ctx, 499, 468, 512, 476, 525, 468, '#2a7ab8', 2.6);
    curve(ctx, 526, 474, 552, 486, 576, 480, '#4db8ff', 3);
    return;
  }
  const x = 512;
  const y = 452;
  const tailSway = Math.sin(time * 1.8) * 7;
  curve(ctx, x + 26, y + 22, x + 58, y + 16, x + 62, y - 18 + tailSway, '#e8871e', 11);
  curve(ctx, x + 56, y - 2 + tailSway * 0.6, x + 62, y - 18 + tailSway, x + 60, y - 26 + tailSway,
    '#8a4a10', 11);
  ellipse(ctx, x, y + 8, 31, 27, '#f49a2e');
  ellipse(ctx, x - 4, y + 14, 19, 19, '#ffd9a8');
  for (let i = 0; i < 3; i++) {
    curve(ctx, x - 26, y - 8 + i * 13, x - 14, y - 4 + i * 13, x - 26, y + 2 + i * 13, '#c96a10', 4);
  }
  ellipse(ctx, x - 16, y + 32, 13, 7, '#f49a2e');
  ellipse(ctx, x + 14, y + 32, 13, 7, '#f49a2e');
  circle(ctx, x, y - 26, 23, '#f49a2e');
  polygon(ctx, [[x - 20, y - 38], [x - 14, y - 60], [x - 2, y - 44]], '#f49a2e');
  polygon(ctx, [[x + 20, y - 38], [x + 14, y - 60], [x + 2, y - 44]], '#f49a2e');
  polygon(ctx, [[x - 16, y - 42], [x - 13, y - 54], [x - 6, y - 44]], '#ffb8c8');
  polygon(ctx, [[x + 16, y - 42], [x + 13, y - 54], [x + 6, y - 44]], '#ffb8c8');
  for (let i = -1; i <= 1; i++) line(ctx, x + i * 8, y - 46, x + i * 8, y - 38, '#c96a10', 3.4);
  // Sleepy closed eyes, pink nose, whiskers.
  curve(ctx, x - 15, y - 27, x - 9, y - 23, x - 3, y - 27, '#5e3408', 3);
  curve(ctx, x + 3, y - 27, x + 9, y - 23, x + 15, y - 27, '#5e3408', 3);
  polygon(ctx, [[x - 4, y - 18], [x + 4, y - 18], [x, y - 13]], '#e2557a');
  curve(ctx, x, y - 13, x - 4, y - 9, x - 8, y - 11, '#5e3408', 2.4);
  curve(ctx, x, y - 13, x + 4, y - 9, x + 8, y - 11, '#5e3408', 2.4);
  for (const side of [-1, 1]) {
    line(ctx, x + side * 14, y - 16, x + side * 32, y - 19, 'rgba(255,255,255,0.85)', 1.8);
    line(ctx, x + side * 14, y - 13, x + side * 32, y - 11, 'rgba(255,255,255,0.85)', 1.8);
  }
  circle(ctx, x - 17, y - 15, 5, 'rgba(255,150,160,0.6)');
  circle(ctx, x + 17, y - 15, 5, 'rgba(255,150,160,0.6)');
  // Brass bell collar.
  curve(ctx, x - 16, y - 4, x, y + 4, x + 16, y - 4, '#c0392b', 6);
  circle(ctx, x, y + 5, 6, '#ffd94d');
  sparkle(ctx, x + 34, y - 52, 7, 'rgba(255,244,200,0.8)');
}

function paintChartsAndInstruments(ctx) {
  // Pinned star chart on the left wall.
  ctx.save();
  ctx.translate(238, 372);
  ctx.rotate(-0.04);
  roundedRect(ctx, -42, -34, 84, 68, 4, '#f2e3c8');
  circle(ctx, 0, 0, 26, '#27356e');
  ring(ctx, 0, 0, 26, '#c9a227', 2.4);
  ring(ctx, 0, 0, 17, 'rgba(201,162,39,0.6)', 1.6);
  const chartStars = [[-14, -10], [-4, -16], [8, -8], [14, 4], [2, 12], [-12, 8]];
  chartStars.forEach(([dx, dy], i) => {
    if (i > 0) line(ctx, chartStars[i - 1][0], chartStars[i - 1][1], dx, dy, 'rgba(255,240,200,0.7)', 1.6);
    sparkle(ctx, dx, dy, 4.4, '#ffeeb4');
  });
  circle(ctx, -38, -30, 3.4, '#c0392b');
  circle(ctx, 38, -30, 3.4, '#c0392b');
  ctx.restore();
  // Armillary sphere on a shelf, right wall.
  const ax = 452;
  const ay = 356;
  line(ctx, ax, ay + 26, ax, ay + 44, '#6b3a20', 6);
  ellipse(ctx, ax, ay + 47, 24, 6, '#6b3a20');
  ring(ctx, ax, ay, 27, '#c9a227', 3.4);
  ctx.strokeStyle = '#e8c95a';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.ellipse(ax, ay, 27, 10, 0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(ax, ay, 10, 27, 0.5, 0, Math.PI * 2);
  ctx.stroke();
  circle(ctx, ax, ay, 8, '#31556e');
  star(ctx, ax, ay, 5.4, 2.4, 5, '#ffd94d');
  // Ladder leaning to the dome walkway.
  ctx.save();
  ctx.translate(36, 330);
  ctx.rotate(0.16);
  line(ctx, -14, 118, -14, -64, '#8a5a33', 6);
  line(ctx, 14, 118, 14, -64, '#8a5a33', 6);
  for (let i = 0; i < 7; i++) line(ctx, -14, 100 - i * 26, 14, 100 - i * 26, '#a06a3a', 5);
  ctx.restore();
  // Candles in brass holders flanking the fountain.
  for (const cx of [216, 444]) {
    roundedRect(ctx, cx - 6, 452, 12, 30, 3, '#f7ead2');
    radialGlow(ctx, cx, 442, 26, 'rgba(255,190,90,0.55)', 'rgba(255,190,90,0)');
    ellipse(ctx, cx, 443, 5, 9, '#ffb84d');
    ellipse(ctx, cx, 446, 2.6, 5, '#fff3c8');
    ellipse(ctx, cx, 486, 16, 5, '#c9a227');
  }
}
