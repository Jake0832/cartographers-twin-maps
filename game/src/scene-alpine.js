// scene-alpine.js — Level 1 painter: "Alpine Village at Dusk".
// Layered dusk sky, snow peaks, a cable car, church, market cottages,
// lantern strings, a frozen lake, a snowman and a gift sled.
// variant 1 (the twin map) changes exactly the eight listed differences.

import {
  birdSilhouette, circle, cloudPuff, curve, ellipse, flagOnPole, lantern,
  line, pineTree, polygon, radialGlow, ring, roundedRect, seededPoints,
  sparkle, star, verticalGradient,
} from './draw-helpers.js';

export function paintAlpineVillage(ctx, variant, time) {
  paintDuskSky(ctx, variant, time);
  paintSnowPeaks(ctx);
  paintCableCarLine(ctx, variant);
  paintPineForestBand(ctx);
  paintVillageGround(ctx);
  paintChurch(ctx, variant);
  paintMarketCottages(ctx, variant);
  paintFestivalLanternString(ctx, variant);
  paintFrozenLake(ctx, time);
  paintSnowman(ctx, variant);
  paintGiftSled(ctx, variant);
  paintDecoratedPine(ctx, variant);
  paintVillagersAndDetails(ctx, time);
}

function paintDuskSky(ctx, variant, time) {
  ctx.fillStyle = verticalGradient(ctx, 0, 512, [
    [0, '#241d4e'], [0.34, '#5b2a63'], [0.58, '#b84a5e'], [0.74, '#ee8a4c'], [1, '#f7c873'],
  ]);
  ctx.fillRect(0, 0, 604, 512);
  for (const p of seededPoints(1101, 90, 6, 6, 598, 210)) {
    const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(time * 1.4 + p.r * 9));
    circle(ctx, p.x, p.y, 0.8 + p.s * 1.7, `rgba(255,246,214,${(0.85 * twinkle).toFixed(2)})`);
  }
  cloudPuff(ctx, 110, 66, 30, 'rgba(255,183,165,0.5)');
  cloudPuff(ctx, 300, 44, 24, 'rgba(255,205,180,0.42)');
  cloudPuff(ctx, 420, 86, 20, 'rgba(255,170,160,0.4)');
  // Difference 1: crescent moon on the original, full moon on the twin.
  radialGlow(ctx, 522, 64, 74, 'rgba(255,238,180,0.5)', 'rgba(255,238,180,0)');
  circle(ctx, 522, 64, 31, '#ffeeb4');
  circle(ctx, 512, 54, 6, '#f2d98c');
  circle(ctx, 534, 76, 4.5, '#f2d98c');
  circle(ctx, 526, 48, 3.4, '#f2d98c');
  if (variant === 0) circle(ctx, 540, 52, 27, '#3a2560');
  birdSilhouette(ctx, 196, 92, 13, '#2c1e4a', time * 6);
  birdSilhouette(ctx, 238, 112, 10, '#2c1e4a', time * 6 + 1.4);
  birdSilhouette(ctx, 164, 122, 9, '#2c1e4a', time * 6 + 2.6);
}

function paintSnowPeaks(ctx) {
  polygon(ctx, [[-10, 300], [70, 168], [138, 252], [214, 132], [300, 262], [382, 150],
    [462, 268], [540, 176], [614, 292], [614, 512], [-10, 512]], '#4a356e');
  const caps = [[70, 168, 34], [214, 132, 40], [382, 150, 36], [540, 176, 30]];
  for (const [x, y, s] of caps) {
    polygon(ctx, [[x - s, y + s * 1.15], [x, y], [x + s, y + s * 1.15],
      [x + s * 0.42, y + s * 0.82], [x + s * 0.1, y + s * 1.12], [x - s * 0.34, y + s * 0.8]], '#f6e8f2');
  }
  polygon(ctx, [[-10, 512], [-10, 330], [90, 272], [196, 338], [310, 282], [430, 344],
    [524, 292], [614, 352], [614, 512]], '#5d447e');
  for (const p of seededPoints(2202, 46, 0, 286, 604, 360)) {
    sparkle(ctx, p.x, p.y, 2.6 + p.s * 2.4, 'rgba(255,240,250,0.55)');
  }
}

function paintCableCarLine(ctx, variant) {
  line(ctx, 286, 44, 614, 168, 'rgba(30,20,50,0.85)', 2.4);
  line(ctx, 286, 56, 614, 180, 'rgba(30,20,50,0.55)', 1.6);
  roundedRect(ctx, 278, 34, 12, 96, 4, '#3c2a55');
  line(ctx, 262, 48, 310, 48, '#3c2a55', 6);
  drawGondola(ctx, 340, 92, '#7c4dbd', 0.72);
  // Difference 2: the big gondola is crimson, then teal on the twin.
  drawGondola(ctx, 428, 118, variant === 0 ? '#d92b3a' : '#0e9aa7', 1);
  drawGondola(ctx, 548, 152, '#e8871e', 0.8);
}

function drawGondola(ctx, x, y, body, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  line(ctx, 0, -34, 0, -14, '#2c1e4a', 4);
  circle(ctx, 0, -36, 6, '#2c1e4a');
  roundedRect(ctx, -27, -16, 54, 46, 10, body);
  roundedRect(ctx, -27, -16, 54, 12, 6, 'rgba(255,255,255,0.28)');
  roundedRect(ctx, -20, -8, 16, 20, 4, '#ffe9a8');
  roundedRect(ctx, 4, -8, 16, 20, 4, '#ffe9a8');
  circle(ctx, -12, 4, 5, '#8a5a3b');
  circle(ctx, 12, 4, 5, '#5b3a8a');
  roundedRect(ctx, -20, 18, 40, 6, 3, 'rgba(0,0,0,0.25)');
  ctx.restore();
}

function paintPineForestBand(ctx) {
  const rows = [
    { y: 356, h: 74, color: '#2e4a5e', xs: [18, 58, 252, 292, 470, 586] },
    { y: 380, h: 92, color: '#23424e', xs: [8, 196, 452, 574] },
  ];
  for (const row of rows) {
    for (const x of row.xs) pineTree(ctx, x, row.y, row.h, '#4a3220', row.color, 'rgba(246,232,242,0.8)');
  }
}

function paintVillageGround(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 344, 512, [[0, '#f3e3ee'], [0.4, '#e8d7f0'], [1, '#cdb9e6']]);
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.quadraticCurveTo(150, 338, 320, 364);
  ctx.quadraticCurveTo(470, 386, 604, 356);
  ctx.lineTo(604, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();
  for (const p of seededPoints(3303, 70, 4, 386, 600, 506)) {
    sparkle(ctx, p.x, p.y, 2 + p.s * 2.6, 'rgba(255,255,255,0.75)');
  }
  ellipse(ctx, 150, 452, 120, 20, 'rgba(160,140,205,0.35)');
  ellipse(ctx, 470, 486, 130, 18, 'rgba(160,140,205,0.3)');
}

function paintChurch(ctx, variant) {
  const x = 146;
  roundedRect(ctx, x - 44, 300, 88, 84, 5, '#f2e3c8');
  polygon(ctx, [[x - 54, 304], [x + 54, 304], [x, 262]], '#8a3b4d');
  polygon(ctx, [[x - 54, 304], [x + 54, 304], [x + 40, 292], [x - 40, 292]], '#fff4fa');
  roundedRect(ctx, x - 26, 196, 52, 116, 5, '#f7ead2');
  roundedRect(ctx, x - 26, 196, 14, 116, 5, 'rgba(190,150,110,0.45)');
  polygon(ctx, [[x - 34, 200], [x + 34, 200], [x, 146]], '#31556e');
  polygon(ctx, [[x - 34, 200], [x + 34, 200], [x + 24, 188], [x - 24, 188]], '#fff4fa');
  // Difference 3: a scarlet pennant flies here — gone on the twin map.
  if (variant === 0) flagOnPole(ctx, x, 152, 34, '#e02b3c', 1);
  else line(ctx, x, 152, x, 122, '#5a4632', 3);
  circle(ctx, x, 232, 19, '#fff8e2');
  ring(ctx, x, 232, 19, '#8a5a2b', 4);
  line(ctx, x, 232, x, 218, '#5a3a1a', 3.4);
  line(ctx, x, 232, x + 11, 238, '#5a3a1a', 3.4);
  roundedRect(ctx, x - 13, 268, 26, 34, 12, '#ffd98a');
  line(ctx, x, 268, x, 302, '#8a5a2b', 3);
  roundedRect(ctx, x - 15, 336, 30, 48, 14, '#6b3a20');
  circle(ctx, x + 8, 362, 3, '#f4c542');
  // Wreath with berries on the door.
  ring(ctx, x, 348, 10, '#2e7d4f', 5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 10, 348 + Math.sin(a) * 10, 2.2, '#e02b3c');
  }
  lantern(ctx, x - 52, 330, 9, '#ffb84d');
  lantern(ctx, x + 52, 330, 9, '#ffb84d');
}

function paintCottage(ctx, x, baseY, w, wall, roof, variant, isWindowHouse) {
  const h = w * 0.78;
  roundedRect(ctx, x - w / 2, baseY - h, w, h, 4, wall);
  for (let i = 0; i < 4; i++) {
    line(ctx, x - w / 2 + 4, baseY - h + 12 + i * (h / 4), x + w / 2 - 4,
      baseY - h + 12 + i * (h / 4), 'rgba(120,80,50,0.18)', 2);
  }
  polygon(ctx, [[x - w * 0.62, baseY - h + 6], [x + w * 0.62, baseY - h + 6], [x, baseY - h - w * 0.44]], roof);
  polygon(ctx, [[x - w * 0.62, baseY - h + 6], [x + w * 0.62, baseY - h + 6],
    [x + w * 0.44, baseY - h - w * 0.1], [x - w * 0.44, baseY - h - w * 0.1]], '#fff4fa');
  // Chimney with curling smoke.
  roundedRect(ctx, x + w * 0.24, baseY - h - w * 0.42, 13, 26, 2, '#9a5a4a');
  for (let i = 0; i < 3; i++) {
    circle(ctx, x + w * 0.24 + 7 + i * 7, baseY - h - w * 0.42 - 10 - i * 12, 6 + i * 3,
      `rgba(255,240,248,${0.75 - i * 0.18})`);
  }
  // Windows: warm lamplight, cross frames, flower boxes.
  const wins = [[-0.3, -0.62], [0.3, -0.62], [-0.3, -0.24]];
  wins.forEach(([dx, dy], i) => {
    const wx = x + dx * w;
    const wy = baseY + dy * h;
    // Difference 5: this cottage's top-right window is dark on the twin.
    const dark = isWindowHouse && variant === 1 && i === 1;
    roundedRect(ctx, wx - 11, wy - 13, 22, 26, 3, dark ? '#33415e' : '#ffd98a');
    line(ctx, wx, wy - 13, wx, wy + 13, '#7a4a24', 2.4);
    line(ctx, wx - 11, wy, wx + 11, wy, '#7a4a24', 2.4);
    roundedRect(ctx, wx - 13, wy + 13, 26, 7, 2, '#7a4a24');
    circle(ctx, wx - 7, wy + 12, 3.4, '#e2557a');
    circle(ctx, wx, wy + 10, 3.4, '#f4c542');
    circle(ctx, wx + 7, wy + 12, 3.4, '#e2557a');
  });
  roundedRect(ctx, x + w * 0.16, baseY - h * 0.44, 24, h * 0.44, 10, '#6b3a20');
  circle(ctx, x + w * 0.16 + 17, baseY - h * 0.22, 2.6, '#f4c542');
  // Icicles under the eaves.
  for (let i = 0; i < 6; i++) {
    const ix = x - w * 0.5 + i * w * 0.2;
    polygon(ctx, [[ix, baseY - h + 8], [ix + 5, baseY - h + 8], [ix + 2.5, baseY - h + 20 + (i % 3) * 4]],
      'rgba(210,240,255,0.9)');
  }
}

function paintMarketCottages(ctx, variant) {
  paintCottage(ctx, 238, 392, 86, '#f6d9b8', '#a03d4e', variant, false);
  // Difference 5 lives on the middle cottage (window at ~330, 322).
  paintCottage(ctx, 356, 398, 96, '#f9e7c9', '#31556e', variant, true);
  paintCottage(ctx, 472, 390, 82, '#f3cfc0', '#7c4dbd', variant, false);
  paintCottage(ctx, 52, 398, 72, '#e9dcf2', '#2e7d6b', variant, false);
  // Market stall with striped awning, crates and barrels.
  const sx = 252;
  const sy = 414;
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [[sx - 42 + i * 14, sy - 44], [sx - 28 + i * 14, sy - 44],
      [sx - 24 + i * 14, sy - 26], [sx - 38 + i * 14, sy - 26]], i % 2 ? '#f6ead2' : '#d92b3a');
  }
  line(ctx, sx - 36, sy - 28, sx - 36, sy + 12, '#6b3a20', 4);
  line(ctx, sx + 36, sy - 28, sx + 36, sy + 12, '#6b3a20', 4);
  roundedRect(ctx, sx - 40, sy - 10, 80, 22, 3, '#8a5a33');
  const goods = ['#e8871e', '#d92b3a', '#f4c542', '#7ac74f', '#e2557a', '#f4c542', '#e8871e'];
  goods.forEach((c, i) => circle(ctx, sx - 30 + i * 10, sy - 14 - (i % 2) * 5, 5.4, c));
  roundedRect(ctx, sx + 48, sy - 4, 22, 26, 4, '#a06a3a');
  line(ctx, sx + 48, sy + 4, sx + 70, sy + 4, '#6b3a20', 3);
  line(ctx, sx + 48, sy + 14, sx + 70, sy + 14, '#6b3a20', 3);
  roundedRect(ctx, sx - 70, sy + 2, 20, 20, 3, '#b07a45');
  circle(ctx, sx - 60, sy, 6, '#f4c542');
  circle(ctx, sx - 52, sy + 2, 5, '#d92b3a');
}

function paintFestivalLanternString(ctx, variant) {
  const strings = [
    { x0: 60, y0: 228, x1: 330, y1: 216, sag: 52, n: 9 },
    { x0: 330, y0: 216, x1: 584, y1: 238, sag: 46, n: 8 },
  ];
  const palette = ['#ff5a5a', '#ffb84d', '#ffe066', '#7ac74f', '#4db8ff', '#c77dff'];
  strings.forEach((s, si) => {
    ctx.strokeStyle = 'rgba(40,26,60,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x0, s.y0);
    ctx.quadraticCurveTo((s.x0 + s.x1) / 2, Math.max(s.y0, s.y1) + s.sag, s.x1, s.y1);
    ctx.stroke();
    for (let i = 1; i < s.n; i++) {
      const t = i / s.n;
      const x = (1 - t) * (1 - t) * s.x0 + 2 * (1 - t) * t * ((s.x0 + s.x1) / 2) + t * t * s.x1;
      const y = (1 - t) * (1 - t) * s.y0 + 2 * (1 - t) * t * (Math.max(s.y0, s.y1) + s.sag) + t * t * s.y1;
      // Difference 4: the lantern nearest (246, 252) turns teal on the twin.
      const isDiff = si === 0 && i === 6;
      const color = isDiff ? (variant === 0 ? '#ff5a5a' : '#0e9aa7') : palette[(i + si * 3) % palette.length];
      line(ctx, x, y, x, y + 7, '#3a2a4a', 1.8);
      lantern(ctx, x, y + 17, isDiff ? 11 : 9, color, 0.3);
    }
  });
  line(ctx, 60, 228, 60, 392, '#4a3220', 5);
  line(ctx, 584, 238, 584, 398, '#4a3220', 5);
}

function paintFrozenLake(ctx, time) {
  ellipse(ctx, 318, 474, 238, 34, '#9fd4e8');
  ellipse(ctx, 318, 470, 228, 29, '#c4e9f5');
  for (let i = 0; i < 7; i++) {
    const y = 456 + i * 6;
    curve(ctx, 120 + i * 18, y, 300, y - 8, 500 - i * 14, y + 2,
      `rgba(255,255,255,${0.5 - i * 0.05})`, 2);
  }
  // Skaters leaving looping trails.
  drawSkater(ctx, 196, 462, '#d92b3a', time);
  drawSkater(ctx, 452, 478, '#31556e', time + 2);
  curve(ctx, 150, 486, 220, 500, 300, 488, 'rgba(255,255,255,0.65)', 2.4);
  curve(ctx, 400, 492, 470, 504, 540, 490, 'rgba(255,255,255,0.6)', 2.4);
}

function drawSkater(ctx, x, y, coat, time) {
  const lean = Math.sin(time * 2.2 + x) * 0.16;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  line(ctx, 0, 0, -9, 16, '#2c2c44', 4);
  line(ctx, 0, 0, 11, 13, '#2c2c44', 4);
  line(ctx, -14, 18, -4, 18, '#e8f4ff', 2.4);
  line(ctx, 6, 15, 17, 15, '#e8f4ff', 2.4);
  polygon(ctx, [[-7, 2], [7, 2], [5, -20], [-5, -20]], coat);
  line(ctx, -4, -14, -17, -4, coat, 4.4);
  line(ctx, 4, -14, 16, -20, coat, 4.4);
  circle(ctx, 0, -27, 7, '#f2c49b');
  polygon(ctx, [[-8, -30], [8, -30], [0, -42]], '#f4c542');
  circle(ctx, 0, -43, 3.4, '#ffffff');
  ctx.restore();
}

function paintSnowman(ctx, variant) {
  const x = 96;
  ellipse(ctx, x, 492, 44, 10, 'rgba(140,120,190,0.4)');
  circle(ctx, x, 468, 30, '#ffffff');
  circle(ctx, x, 430, 22, '#ffffff');
  circle(ctx, x, 398, 16, '#ffffff');
  circle(ctx, x - 6, 394, 2.4, '#223');
  circle(ctx, x + 6, 394, 2.4, '#223');
  polygon(ctx, [[x, 398], [x + 22, 402], [x, 405]], '#e8871e');
  circle(ctx, x - 11, 404, 4, 'rgba(255,150,160,0.7)');
  circle(ctx, x + 11, 404, 4, 'rgba(255,150,160,0.7)');
  // Difference 7: crimson scarf with stripes, violet on the twin.
  const scarf = variant === 0 ? '#d92b3a' : '#7c4dbd';
  roundedRect(ctx, x - 17, 410, 34, 11, 5, scarf);
  roundedRect(ctx, x + 6, 418, 12, 30, 4, scarf);
  line(ctx, x + 6, 432, x + 18, 432, '#ffe066', 3);
  line(ctx, x + 6, 442, x + 18, 442, '#ffe066', 3);
  circle(ctx, x, 438, 3, '#223');
  circle(ctx, x, 452, 3, '#223');
  line(ctx, x - 20, 432, x - 46, 412, '#6b3a20', 4);
  line(ctx, x + 20, 432, x + 44, 416, '#6b3a20', 4);
  line(ctx, x - 38, 418, x - 46, 404, '#6b3a20', 3);
  roundedRect(ctx, x - 15, 372, 30, 7, 3, '#2c2c44');
  roundedRect(ctx, x - 10, 350, 20, 24, 3, '#2c2c44');
  roundedRect(ctx, x - 10, 366, 20, 6, 2, '#d92b3a');
}

function paintGiftSled(ctx, variant) {
  const x = 382;
  const y = 462;
  ellipse(ctx, x, y + 22, 66, 9, 'rgba(140,120,190,0.4)');
  curve(ctx, x - 58, y + 16, x + 30, y + 24, x + 62, y + 6, '#8a5a33', 5);
  curve(ctx, x + 62, y + 6, x + 70, y - 8, x + 58, y - 12, '#8a5a33', 5);
  for (let i = 0; i < 5; i++) {
    roundedRect(ctx, x - 52 + i * 24, y + 2, 18, 7, 3, '#a06a3a');
  }
  line(ctx, x - 44, y + 9, x - 44, y + 17, '#6b3a20', 4);
  line(ctx, x + 40, y + 9, x + 40, y + 17, '#6b3a20', 4);
  // Stacked gifts; difference 8 removes the tall green one on the twin.
  drawGift(ctx, x - 34, y - 2, 34, 30, '#31556e', '#f4c542');
  drawGift(ctx, x + 2, y - 2, 38, 34, '#d92b3a', '#ffe066');
  drawGift(ctx, x - 16, y - 34, 30, 26, '#7c4dbd', '#ffd6f2');
  if (variant === 0) drawGift(ctx, x + 26, y - 36, 26, 34, '#2e9e5b', '#ffffff');
  // Little fir tree tied at the back of the sled.
  pineTree(ctx, x - 56, y + 2, 56, '#4a3220', '#2e7d4f', 'rgba(255,255,255,0.85)');
  curve(ctx, x + 58, y + 2, x + 92, y + 10, x + 116, y + 2, '#c0392b', 3);
}

function drawGift(ctx, x, baseY, w, h, box, ribbon) {
  roundedRect(ctx, x - w / 2, baseY - h, w, h, 3, box);
  roundedRect(ctx, x - w / 2 - 2, baseY - h - 6, w + 4, 9, 3, box);
  roundedRect(ctx, x - 3, baseY - h - 6, 6, h + 6, 2, ribbon);
  ellipse(ctx, x - 7, baseY - h - 11, 8, 5, ribbon, -0.5);
  ellipse(ctx, x + 7, baseY - h - 11, 8, 5, ribbon, 0.5);
}

function paintDecoratedPine(ctx, variant) {
  const x = 542;
  pineTree(ctx, x, 500, 168, '#4a3220', '#1f6b4a', 'rgba(255,255,255,0.75)');
  const baubles = ['#ff5a5a', '#f4c542', '#4db8ff', '#ff8ac2', '#ffe066', '#c77dff'];
  const spots = [[-26, 452], [22, 446], [-14, 424], [28, 416], [0, 402], [-30, 392],
    [18, 384], [-10, 366], [24, 356], [-20, 352]];
  spots.forEach(([dx, y], i) => {
    radialGlow(ctx, x + dx, y, 13, 'rgba(255,220,130,0.45)', 'rgba(255,220,130,0)');
    circle(ctx, x + dx, y, 5.4, baubles[i % baubles.length]);
    circle(ctx, x + dx - 1.8, y - 1.8, 1.7, '#ffffff');
  });
  for (let i = 0; i < 4; i++) {
    curve(ctx, x - 34 + i * 4, 458 - i * 26, x, 472 - i * 26, x + 34 - i * 4, 458 - i * 26,
      '#f4c542', 2.2);
  }
  // Difference 6: a gold star crowns the pine — missing on the twin.
  if (variant === 0) {
    radialGlow(ctx, x, 340, 34, 'rgba(255,224,120,0.65)', 'rgba(255,224,120,0)');
    star(ctx, x, 340, 17, 7.5, 5, '#ffd94d');
    star(ctx, x, 340, 10, 4.4, 5, '#fff0a8');
  }
  drawGift(ctx, x - 38, 502, 26, 22, '#e2557a', '#ffffff');
  drawGift(ctx, x + 40, 502, 24, 20, '#31556e', '#ffe066');
}

function paintVillagersAndDetails(ctx, time) {
  drawVillager(ctx, 176, 442, '#2e9e5b', '#f4c542');
  drawVillager(ctx, 206, 448, '#e2557a', '#31556e');
  drawVillager(ctx, 486, 436, '#7c4dbd', '#ffe066');
  // Dog with a red collar trotting by the lake.
  const dx = 292;
  const dy = 446;
  ellipse(ctx, dx, dy, 17, 10, '#b07a45');
  circle(ctx, dx + 18, dy - 8, 9, '#b07a45');
  polygon(ctx, [[dx + 12, dy - 15], [dx + 20, dy - 22], [dx + 22, dy - 12]], '#8a5a33');
  circle(ctx, dx + 21, dy - 9, 1.8, '#223');
  line(ctx, dx - 16, dy - 4, dx - 26, dy - 14, '#8a5a33', 4);
  line(ctx, dx - 10, dy + 8, dx - 12, dy + 18, '#8a5a33', 4);
  line(ctx, dx + 10, dy + 8, dx + 13, dy + 18, '#8a5a33', 4);
  line(ctx, dx + 12, dy - 3, dx + 16, dy + 4, '#d92b3a', 4);
  // Footprints wandering through the snow.
  for (let i = 0; i < 8; i++) {
    ellipse(ctx, 130 + i * 22, 486 - (i % 2) * 7, 5, 3, 'rgba(150,130,195,0.55)', 0.4);
  }
  // Lamp posts with warm halos.
  for (const lx of [28, 322, 576]) {
    line(ctx, lx, 452, lx, 396, '#3c2a55', 4.4);
    lantern(ctx, lx, 388, 10, '#ffcf7a', 0.5);
  }
  sparkle(ctx, 90, 300, 6, `rgba(255,255,255,${0.5 + 0.4 * Math.sin(time * 3)})`);
  sparkle(ctx, 500, 272, 5, `rgba(255,255,255,${0.5 + 0.4 * Math.cos(time * 2.6)})`);
}

function drawVillager(ctx, x, y, coat, hat) {
  polygon(ctx, [[x - 10, y + 22], [x + 10, y + 22], [x + 7, y - 12], [x - 7, y - 12]], coat);
  line(ctx, x - 7, y - 6, x - 16, y + 8, coat, 5);
  line(ctx, x + 7, y - 6, x + 15, y + 4, coat, 5);
  circle(ctx, x, y - 20, 8, '#f2c49b');
  polygon(ctx, [[x - 9, y - 24], [x + 9, y - 24], [x, y - 38]], hat);
  circle(ctx, x, y - 39, 3.6, '#ffffff');
  roundedRect(ctx, x - 9, y - 13, 18, 6, 3, '#ffe066');
}
