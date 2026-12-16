// scene-reef.js — Level 2 painter: "Coral Reef Lagoon".
// Sun rays through teal water, a jewel-shelled turtle, fish schools,
// jellyfish, an octopus, a treasure chest, a pearl clam and coral gardens.
// variant 1 (the twin map) changes exactly the nine listed differences.

import {
  bubble, circle, curve, ellipse, fishShape, flower, line, polygon,
  radialGlow, ring, roundedRect, seededPoints, sparkle, star,
  verticalGradient,
} from './draw-helpers.js';

export function paintCoralReef(ctx, variant, time) {
  paintLagoonWater(ctx, time);
  paintDistantWreckAndArch(ctx);
  paintSandAndRocks(ctx);
  paintFishSchools(ctx, variant, time);
  paintJellyfishDrift(ctx, variant, time);
  paintJewelTurtle(ctx, variant, time);
  paintOctopusOnRock(ctx, variant, time);
  paintPearlClam(ctx, variant);
  paintTreasureChest(ctx, variant);
  paintCoralGardens(ctx, variant, time);
  paintSandCreatures(ctx, variant, time);
  paintBubbleColumns(ctx, time);
}

function paintLagoonWater(ctx, time) {
  ctx.fillStyle = verticalGradient(ctx, 0, 512, [
    [0, '#7fe3e0'], [0.25, '#2fb3c9'], [0.6, '#14719b'], [1, '#0b4a73'],
  ]);
  ctx.fillRect(0, 0, 604, 512);
  // Sun rays slanting through the surface.
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 104 + Math.sin(time * 0.4 + i) * 8;
    polygon(ctx, [[x, 0], [x + 34, 0], [x + 96, 512], [x + 30, 512]],
      `rgba(255,255,210,${0.1 - i * 0.008})`);
  }
  // Rippling surface band.
  ctx.fillStyle = 'rgba(230,255,252,0.75)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (let x = 0; x <= 604; x += 28) {
    ctx.quadraticCurveTo(x + 14, 12 + Math.sin(time * 2 + x * 0.05) * 5, x + 28, 4);
  }
  ctx.lineTo(604, 0);
  ctx.closePath();
  ctx.fill();
  for (const p of seededPoints(4404, 80, 4, 30, 600, 430)) {
    circle(ctx, p.x, p.y, 0.8 + p.s * 1.6, `rgba(220,250,255,${0.25 + p.r * 0.4})`);
  }
  radialGlow(ctx, 302, 60, 190, 'rgba(255,255,190,0.35)', 'rgba(255,255,190,0)');
}

function paintDistantWreckAndArch(ctx) {
  // Sunken ship silhouette on the left horizon.
  ctx.save();
  ctx.globalAlpha = 0.5;
  polygon(ctx, [[18, 356], [150, 356], [128, 392], [44, 392]], '#0d3d5c');
  line(ctx, 84, 356, 84, 268, '#0d3d5c', 7);
  polygon(ctx, [[84, 272], [84, 330], [132, 330]], 'rgba(210,235,240,0.55)');
  polygon(ctx, [[80, 286], [80, 334], [40, 334]], 'rgba(190,220,232,0.45)');
  circle(ctx, 62, 370, 6, '#ffe9a8');
  circle(ctx, 92, 370, 6, '#ffe9a8');
  circle(ctx, 120, 370, 6, '#ffe9a8');
  ctx.restore();
  // Rock arch on the right with hanging weed.
  ctx.strokeStyle = '#175a7d';
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.arc(540, 330, 96, Math.PI * 1.02, Math.PI * 1.98);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120,220,200,0.5)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 7; i++) {
    const x = 462 + i * 26;
    curve(ctx, x, 258 + Math.abs(i - 3) * 9, x + 6, 292, x - 3, 322, 'rgba(46,160,110,0.75)', 4);
  }
}

function paintSandAndRocks(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 408, 512, [[0, '#f7dc9a'], [1, '#e0aa5e']]);
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(160, 420, 330, 444);
  ctx.quadraticCurveTo(480, 462, 604, 438);
  ctx.lineTo(604, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();
  for (const p of seededPoints(5505, 90, 4, 448, 600, 508)) {
    ellipse(ctx, p.x, p.y, 2 + p.s * 4, 1.4 + p.r * 2, 'rgba(180,120,60,0.4)');
  }
  // Central rock mound the treasure chest rests on.
  polygon(ctx, [[238, 452], [268, 382], [330, 360], [402, 384], [430, 452]], '#5b7d8c');
  polygon(ctx, [[268, 382], [330, 360], [366, 398], [300, 420]], '#7498a8');
  polygon(ctx, [[330, 360], [402, 384], [430, 452], [366, 398]], '#4a6a7a');
  // Left rock for the octopus, right shelf for the clam.
  ellipse(ctx, 150, 336, 86, 42, '#4a7a8c');
  ellipse(ctx, 150, 322, 70, 32, '#6392a5');
  ellipse(ctx, 466, 300, 92, 34, '#4a7a8c');
  ellipse(ctx, 466, 288, 76, 26, '#6392a5');
  for (const [x, y, r] of [[96, 330, 12], [208, 344, 10], [408, 296, 11], [528, 302, 13], [60, 462, 16], [556, 470, 18]]) {
    ellipse(ctx, x, y, r * 1.5, r, '#7fa5b5');
    ellipse(ctx, x - r * 0.3, y - r * 0.3, r * 0.8, r * 0.5, '#9fc0cc');
  }
}

function paintFishSchools(ctx, variant, time) {
  // Difference 2: the lead fish is tangerine, then magenta on the twin.
  fishShape(ctx, 112, 108, 74, variant === 0 ? '#ff8c1a' : '#e83e8c', '#ffd23e', 1, time * 7);
  fishShape(ctx, 52, 146, 44, '#ffb84d', '#ff8c1a', 1, time * 7 + 1);
  fishShape(ctx, 176, 142, 40, '#ffd23e', '#ff8c1a', 1, time * 7 + 2);
  fishShape(ctx, 86, 76, 36, '#ff8ac2', '#e83e8c', 1, time * 7 + 3);
  // Blue tang school sweeping right to left.
  const tangs = [[540, 178, 52], [486, 202, 42], [576, 216, 38], [440, 176, 34]];
  tangs.forEach(([x, y, len], i) => {
    fishShape(ctx, x + Math.sin(time * 1.2 + i) * 6, y, len, '#2456d6', '#ffd23e', -1, time * 8 + i);
  });
  // Tiny silver bait ball shimmering mid-water.
  for (const p of seededPoints(6606, 34, 210, 232, 392, 292)) {
    const shimmer = 0.55 + 0.45 * Math.sin(time * 4 + p.r * 12);
    fishShape(ctx, p.x, p.y, 17 + p.s * 9, `rgba(210,240,250,${shimmer.toFixed(2)})`,
      'rgba(140,200,225,0.8)', 1, time * 10 + p.r * 6);
  }
  fishShape(ctx, 392, 88, 46, '#2ec4b6', '#0e7a6e', -1, time * 7 + 1);
  fishShape(ctx, 432, 122, 34, '#7ac74f', '#2e7d4f', -1, time * 7 + 2);
}

function drawJellyfish(ctx, x, y, r, body, tentacle, time) {
  const pulse = 1 + Math.sin(time * 2.4 + x) * 0.07;
  radialGlow(ctx, x, y, r * 2.1, 'rgba(255,190,230,0.28)', 'rgba(255,190,230,0)');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, 1 / pulse);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI, 0);
  ctx.quadraticCurveTo(r * 0.6, r * 0.34, r * 0.3, r * 0.1);
  ctx.quadraticCurveTo(0, r * 0.38, -r * 0.3, r * 0.1);
  ctx.quadraticCurveTo(-r * 0.6, r * 0.34, -r, 0);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, -r * 0.34, -r * 0.44, r * 0.3, r * 0.18, 'rgba(255,255,255,0.55)', -0.5);
  circle(ctx, r * 0.28, -r * 0.3, r * 0.12, 'rgba(255,255,255,0.5)');
  ctx.restore();
  for (let i = -2; i <= 2; i++) {
    const sway = Math.sin(time * 2.2 + i * 1.3 + x) * 7;
    curve(ctx, x + i * r * 0.36, y + r * 0.16, x + i * r * 0.36 + sway, y + r * 1.1,
      x + i * r * 0.3 - sway, y + r * 1.9, tentacle, 3.4);
  }
}

function paintJellyfishDrift(ctx, variant, time) {
  // Difference 3: the big jellyfish is pink, then violet on the twin.
  drawJellyfish(ctx, 496, 96, 34, variant === 0 ? 'rgba(255,122,182,0.92)' : 'rgba(150,90,255,0.92)',
    variant === 0 ? 'rgba(255,160,205,0.85)' : 'rgba(190,150,255,0.85)', time);
  drawJellyfish(ctx, 404, 168, 20, 'rgba(120,220,255,0.85)', 'rgba(170,235,255,0.8)', time + 1);
  drawJellyfish(ctx, 566, 170, 16, 'rgba(255,210,120,0.88)', 'rgba(255,225,160,0.8)', time + 2);
}

function paintJewelTurtle(ctx, variant, time) {
  const x = 300;
  const y = 128 + Math.sin(time * 1.1) * 4;
  const paddle = Math.sin(time * 2.6) * 0.35;
  // Flippers behind the shell.
  ellipse(ctx, x - 62, y + 26, 34, 13, '#2e9e7b', 0.7 + paddle);
  ellipse(ctx, x + 58, y + 30, 32, 12, '#2e9e7b', -0.6 - paddle);
  ellipse(ctx, x - 70, y - 24, 30, 12, '#35b58c', -0.8 - paddle);
  // Head with a cheerful eye.
  circle(ctx, x + 92, y - 8, 21, '#35b58c');
  circle(ctx, x + 99, y - 14, 4.6, '#ffffff');
  circle(ctx, x + 101, y - 14, 2.6, '#0b2e3e');
  curve(ctx, x + 96, y + 2, x + 106, y + 6, x + 112, y - 1, '#0b5a44', 2.6);
  circle(ctx, x + 88, y + 2, 5, 'rgba(255,150,160,0.65)');
  // Domed shell with patterned scutes.
  ellipse(ctx, x, y, 86, 56, '#1f7a5c');
  ellipse(ctx, x, y - 6, 76, 47, '#2e9e7b');
  const scutes = [[-46, -18, 20], [-8, -30, 24], [34, -20, 20], [-30, 14, 20], [10, 8, 24], [48, 14, 16]];
  for (const [dx, dy, r] of scutes) {
    polygon(ctx, [[x + dx - r, y + dy], [x + dx - r * 0.4, y + dy - r * 0.8],
      [x + dx + r * 0.5, y + dy - r * 0.8], [x + dx + r, y + dy],
      [x + dx + r * 0.4, y + dy + r * 0.8], [x + dx - r * 0.5, y + dy + r * 0.8]], '#57c79a');
  }
  // Difference 1: a ruby jewel sits in the centre scute — gone on the twin.
  if (variant === 0) {
    radialGlow(ctx, x + 2, y - 22, 30, 'rgba(255,90,120,0.55)', 'rgba(255,90,120,0)');
    polygon(ctx, [[x + 2, y - 38], [x + 16, y - 24], [x + 2, y - 6], [x - 12, y - 24]], '#e01e4e');
    polygon(ctx, [[x + 2, y - 38], [x + 16, y - 24], [x + 2, y - 24]], '#ff7a9c');
    sparkle(ctx, x + 14, y - 36, 8, '#ffffff');
  }
  ellipse(ctx, x, y + 48, 62, 13, '#f2e2ac');
}

function paintOctopusOnRock(ctx, variant, time) {
  const x = 150;
  const y = 268;
  // Difference 5: eight curling arms, seven on the twin.
  const arms = variant === 0 ? 8 : 7;
  for (let i = 0; i < arms; i++) {
    const spread = (i / 7 - 0.5) * 150;
    const sway = Math.sin(time * 2 + i * 1.1) * 6;
    curve(ctx, x + spread * 0.42, y + 26, x + spread, y + 52,
      x + spread * 1.08 + sway, y + 34 + (i % 2) * 22, '#b83a8c', 14);
    curve(ctx, x + spread * 0.42, y + 26, x + spread, y + 52,
      x + spread * 1.08 + sway, y + 34 + (i % 2) * 22, '#e05aa8', 9);
    circle(ctx, x + spread * 1.08 + sway, y + 34 + (i % 2) * 22, 6.5, '#f49ac8');
    circle(ctx, x + spread * 0.78, y + 44, 3.2, '#ffd6ec');
    circle(ctx, x + spread * 0.55, y + 36, 2.8, '#ffd6ec');
  }
  ellipse(ctx, x, y - 6, 46, 52, '#e05aa8');
  ellipse(ctx, x - 14, y - 34, 20, 14, 'rgba(255,255,255,0.4)', -0.5);
  for (const [dx, dy] of [[-26, -38], [18, -44], [30, -16], [-34, -8]]) {
    circle(ctx, x + dx, y + dy, 5, '#f49ac8');
  }
  circle(ctx, x - 16, y - 8, 10, '#ffffff');
  circle(ctx, x + 16, y - 8, 10, '#ffffff');
  circle(ctx, x - 14, y - 7, 5, '#2a1030');
  circle(ctx, x + 18, y - 7, 5, '#2a1030');
  circle(ctx, x - 12, y - 10, 1.8, '#ffffff');
  circle(ctx, x + 20, y - 10, 1.8, '#ffffff');
  curve(ctx, x - 9, y + 12, x, y + 19, x + 9, y + 12, '#7a1e58', 3.4);
  circle(ctx, x - 30, y + 8, 7, 'rgba(255,150,180,0.7)');
  circle(ctx, x + 30, y + 8, 7, 'rgba(255,150,180,0.7)');
  // A tiny shell hat perched on top.
  polygon(ctx, [[x - 16, y - 54], [x + 18, y - 54], [x + 2, y - 76]], '#ffb84d');
  line(ctx, x + 2, y - 76, x - 8, y - 54, '#e8871e', 2.6);
  line(ctx, x + 2, y - 76, x + 10, y - 54, '#e8871e', 2.6);
}

function paintPearlClam(ctx, variant) {
  const x = 452;
  const y = 252;
  // Scalloped lower shell.
  ctx.fillStyle = '#8a6fd6';
  ctx.beginPath();
  ctx.moveTo(x - 52, y);
  for (let i = 0; i < 6; i++) {
    ctx.quadraticCurveTo(x - 44 + i * 18, y + 30, x - 34 + i * 18, y + 8);
  }
  ctx.quadraticCurveTo(x, y + 44, x - 52, y);
  ctx.fill();
  for (let i = -2; i <= 2; i++) {
    line(ctx, x, y + 4, x + i * 22, y + 30, 'rgba(60,30,110,0.4)', 3);
  }
  ellipse(ctx, x, y + 2, 44, 15, '#f6c8e8');
  if (variant === 0) {
    // Difference 4: open clam showing a glowing pearl; shut on the twin.
    ctx.fillStyle = '#a586e8';
    ctx.beginPath();
    ctx.moveTo(x - 52, y - 2);
    ctx.quadraticCurveTo(x - 30, y - 62, x + 6, y - 66);
    ctx.quadraticCurveTo(x + 44, y - 58, x + 52, y - 2);
    ctx.quadraticCurveTo(x, y - 20, x - 52, y - 2);
    ctx.fill();
    for (let i = -2; i <= 2; i++) {
      curve(ctx, x, y - 8, x + i * 16, y - 40, x + i * 23, y - 52, 'rgba(60,30,110,0.35)', 3);
    }
    radialGlow(ctx, x, y - 16, 42, 'rgba(255,240,250,0.8)', 'rgba(255,240,250,0)');
    circle(ctx, x, y - 16, 17, '#fff6fb');
    circle(ctx, x - 6, y - 23, 5.5, '#ffffff');
    sparkle(ctx, x + 20, y - 34, 9, '#ffffff');
  } else {
    ctx.fillStyle = '#a586e8';
    ctx.beginPath();
    ctx.moveTo(x - 54, y + 2);
    ctx.quadraticCurveTo(x - 34, y - 40, x, y - 42);
    ctx.quadraticCurveTo(x + 38, y - 40, x + 54, y + 2);
    ctx.quadraticCurveTo(x, y + 14, x - 54, y + 2);
    ctx.fill();
    for (let i = -2; i <= 2; i++) {
      curve(ctx, x, y + 2, x + i * 18, y - 24, x + i * 24, y - 34, 'rgba(60,30,110,0.4)', 3.4);
    }
    curve(ctx, x - 54, y + 2, x, y + 14, x + 54, y + 2, '#5e3fa8', 4);
  }
}

function paintTreasureChest(ctx, variant) {
  const x = 330;
  const y = 368;
  ellipse(ctx, x, y + 8, 76, 12, 'rgba(20,60,80,0.35)');
  // Open lid leaning back.
  ctx.save();
  ctx.translate(x - 58, y - 52);
  ctx.rotate(-0.5);
  roundedRect(ctx, 0, -30, 116, 34, 14, '#7a4a24');
  roundedRect(ctx, 0, -30, 116, 10, 5, '#96602f');
  roundedRect(ctx, 50, -30, 16, 34, 3, '#c9a227');
  ctx.restore();
  // Heaped gold coins spilling out.
  for (const p of seededPoints(7707, 42, x - 52, y - 62, x + 52, y - 34)) {
    circle(ctx, p.x, p.y, 6 + p.s * 4, p.r > 0.4 ? '#ffd23e' : '#f4b41a');
    ring(ctx, p.x, p.y, 6 + p.s * 4, 'rgba(160,100,10,0.5)', 1.4);
  }
  // Difference 6: a ruby crowns the gold — missing on the twin.
  if (variant === 0) {
    radialGlow(ctx, x, y - 58, 36, 'rgba(255,90,120,0.6)', 'rgba(255,90,120,0)');
    polygon(ctx, [[x, y - 80], [x + 17, y - 60], [x, y - 38], [x - 17, y - 60]], '#e01e4e');
    polygon(ctx, [[x, y - 80], [x + 17, y - 60], [x, y - 60]], '#ff7a9c');
    sparkle(ctx, x + 16, y - 76, 9, '#ffffff');
  }
  polygon(ctx, [[x - 34, y - 52], [x - 18, y - 68], [x - 4, y - 50]], '#2ec4b6');
  polygon(ctx, [[x + 26, y - 50], [x + 40, y - 66], [x + 52, y - 48]], '#7c4dbd');
  // Chest body with iron bands and a big lock.
  roundedRect(ctx, x - 60, y - 46, 120, 54, 7, '#8a5a33');
  for (let i = 0; i < 3; i++) {
    line(ctx, x - 58, y - 30 + i * 16, x + 58, y - 30 + i * 16, 'rgba(70,40,16,0.5)', 2.6);
  }
  roundedRect(ctx, x - 60, y - 46, 14, 54, 4, '#5e6a72');
  roundedRect(ctx, x + 46, y - 46, 14, 54, 4, '#5e6a72');
  roundedRect(ctx, x - 9, y - 46, 18, 54, 3, '#c9a227');
  circle(ctx, x, y - 22, 12, '#ffd23e');
  ring(ctx, x, y - 22, 12, '#a87e10', 3);
  circle(ctx, x, y - 25, 3.6, '#5e4300');
  roundedRect(ctx, x - 2.4, y - 24, 4.8, 9, 2, '#5e4300');
  // Coins spilled onto the rock.
  for (const [dx, dy] of [[-78, 2], [-64, 10], [72, 4], [86, 12], [58, 14]]) {
    circle(ctx, x + dx, y + dy, 7, '#ffd23e');
    ring(ctx, x + dx, y + dy, 7, 'rgba(160,100,10,0.5)', 1.4);
  }
}

function drawBranchCoral(ctx, x, baseY, h, color, tip) {
  const branches = [[0, 1, 0], [-0.42, 0.72, -14], [0.42, 0.78, 14], [-0.2, 0.9, -7], [0.22, 0.62, 9]];
  for (const [lean, share, bend] of branches) {
    curve(ctx, x, baseY, x + lean * h * 0.5 + bend, baseY - h * share * 0.55,
      x + lean * h, baseY - h * share, color, Math.max(5, h * 0.09));
    circle(ctx, x + lean * h, baseY - h * share, Math.max(4, h * 0.06), tip);
  }
}

function drawFanCoral(ctx, x, baseY, r, color) {
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.arc(x, baseY, r, Math.PI * 1.08, Math.PI * 1.92);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (1.14 + i * 0.12);
    line(ctx, x, baseY, x + Math.cos(a) * r, baseY + Math.sin(a) * r, 'rgba(255,255,255,0.4)', 2);
  }
  ctx.restore();
}

function drawAnemone(ctx, x, y, r, tentacle, tip, time) {
  ellipse(ctx, x, y + r * 0.4, r * 0.8, r * 0.42, tentacle);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const sway = Math.sin(time * 2.4 + i) * 3;
    const tx = x + Math.cos(a) * r * 0.95 + sway;
    const ty = y + Math.sin(a) * r * 0.5 - r * 0.42;
    curve(ctx, x, y, x + Math.cos(a) * r * 0.6, y - r * 0.3, tx, ty, tentacle, 4.4);
    circle(ctx, tx, ty, 3.6, tip);
  }
}

function drawSeaweed(ctx, x, baseY, h, color, time) {
  for (let i = -1; i <= 1; i++) {
    const sway = Math.sin(time * 1.6 + x + i * 2) * 10;
    ctx.strokeStyle = color;
    ctx.lineWidth = 8 - Math.abs(i) * 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + i * 12, baseY);
    ctx.bezierCurveTo(x + i * 12 + sway, baseY - h * 0.4, x + i * 12 - sway,
      baseY - h * 0.7, x + i * 12 + sway * 1.4, baseY - h);
    ctx.stroke();
  }
}

function paintCoralGardens(ctx, variant, time) {
  drawBranchCoral(ctx, 44, 478, 118, '#ff6b9d', '#ffd6e8');
  drawBranchCoral(ctx, 118, 492, 76, '#ff9f43', '#ffe3b3');
  drawFanCoral(ctx, 176, 486, 52, '#c77dff');
  drawAnemone(ctx, 66, 408, 30, '#2ec4b6', '#c8fff5', time);
  drawAnemone(ctx, 238, 486, 24, '#ff8ac2', '#ffe0f0', time + 1);
  drawSeaweed(ctx, 196, 500, 128, 'rgba(30,150,90,0.9)', time);
  drawSeaweed(ctx, 418, 504, 104, 'rgba(24,130,84,0.9)', time + 2);
  drawSeaweed(ctx, 24, 506, 92, 'rgba(36,168,102,0.9)', time + 3);
  // Right garden; difference 8 removes its tallest branch on the twin.
  drawBranchCoral(ctx, 520, 486, variant === 0 ? 132 : 84, '#ff5a5a', '#ffd6d6');
  if (variant === 0) {
    curve(ctx, 520, 430, 500, 398, 488, 372, '#ff5a5a', 10);
    circle(ctx, 488, 372, 7, '#ffd6d6');
  }
  drawBranchCoral(ctx, 576, 494, 88, '#ffa62b', '#ffe9c4');
  drawFanCoral(ctx, 452, 492, 44, '#4db8ff');
  drawAnemone(ctx, 548, 404, 26, '#ffd23e', '#fff6c8', time + 4);
  // Brain coral domes with maze grooves.
  for (const [x, y, r, c] of [[300, 492, 30, '#7ac74f'], [140, 458, 22, '#e8a13a'], [470, 452, 24, '#e87ab8']]) {
    ellipse(ctx, x, y, r * 1.25, r * 0.72, c);
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = 'rgba(40,70,30,0.4)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(x, y - 2, r * (1.05 - i * 0.3), r * (0.58 - i * 0.16), 0, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
  }
  // Tube sponges.
  for (const [x, h, c] of [[352, 54, '#c77dff'], [372, 40, '#9d6bf5'], [96, 46, '#4db8ff']]) {
    roundedRect(ctx, x - 11, 498 - h, 22, h, 9, c);
    ellipse(ctx, x, 498 - h, 11, 5.5, 'rgba(30,20,60,0.55)');
  }
}

function paintSandCreatures(ctx, variant, time) {
  // Difference 7: orange starfish, teal on the twin.
  star(ctx, 84, 428, 34, 15, 5, variant === 0 ? '#ff8c1a' : '#0e9aa7');
  star(ctx, 84, 428, 22, 10, 5, variant === 0 ? '#ffb84d' : '#35c4d6');
  for (const [dx, dy] of [[0, -16], [-14, 8], [14, 8], [0, 2]]) {
    circle(ctx, 84 + dx, 428 + dy, 3, '#fff3d6');
  }
  star(ctx, 404, 466, 20, 9, 5, '#e2557a');
  star(ctx, 168, 486, 16, 7, 5, '#ffd23e');
  // Crab sidling across the sand with raised claws.
  const cx = 486;
  const cy = 478;
  ellipse(ctx, cx, cy, 26, 16, '#e04a3a');
  circle(ctx, cx - 8, cy - 16, 4, '#ffffff');
  circle(ctx, cx + 8, cy - 16, 4, '#ffffff');
  circle(ctx, cx - 8, cy - 16, 2, '#2a1030');
  circle(ctx, cx + 8, cy - 16, 2, '#2a1030');
  for (const side of [-1, 1]) {
    curve(ctx, cx + side * 22, cy - 4, cx + side * 40, cy - 18, cx + side * 44, cy - 30, '#e04a3a', 7);
    circle(ctx, cx + side * 46, cy - 34, 11, '#f0604a');
    polygon(ctx, [[cx + side * 46, cy - 34], [cx + side * 60, cy - 44], [cx + side * 58, cy - 28]], '#f0604a');
    for (let i = 0; i < 3; i++) {
      line(ctx, cx + side * 24, cy + 6 + i * 4, cx + side * (40 + i * 4), cy + 16 + i * 3, '#c93a2c', 4.4);
    }
  }
  curve(ctx, cx - 8, cy + 4, cx, cy + 9, cx + 8, cy + 4, '#7a1e14', 2.8);
  drawSeahorse(ctx, 238, 452, variant, time);
  // Scattered shells.
  for (const [x, y, c] of [[130, 446, '#ffd6e8'], [316, 470, '#ffe9c4'], [430, 494, '#d6f2ff'], [36, 486, '#ffe0f0']]) {
    polygon(ctx, [[x - 12, y + 8], [x + 12, y + 8], [x, y - 12]], c);
    line(ctx, x, y - 12, x - 7, y + 8, 'rgba(160,100,120,0.5)', 2);
    line(ctx, x, y - 12, x + 7, y + 8, 'rgba(160,100,120,0.5)', 2);
  }
}

function drawSeahorse(ctx, x, y, variant, time) {
  // Difference 9: the seahorse faces left, then right on the twin.
  const flip = variant === 0 ? -1 : 1;
  const bob = Math.sin(time * 1.8) * 3;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(flip, 1);
  // Curled tail.
  ctx.strokeStyle = '#f4b41a';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.bezierCurveTo(26, 40, 30, 62, 10, 66);
  ctx.bezierCurveTo(-6, 69, -8, 52, 6, 50);
  ctx.stroke();
  // Belly and back ridges.
  ellipse(ctx, 2, 2, 19, 34, '#ffd23e');
  ellipse(ctx, 9, 6, 13, 27, '#ffe9a8');
  for (let i = 0; i < 5; i++) {
    line(ctx, -8, -24 + i * 13, 14, -20 + i * 13, 'rgba(180,110,10,0.55)', 3);
    polygon(ctx, [[-14, -26 + i * 14], [-26, -20 + i * 14], [-13, -14 + i * 14]], '#f4b41a');
  }
  // Head with coronet and tube snout.
  ellipse(ctx, 10, -40, 17, 13, '#ffd23e', -0.4);
  roundedRect(ctx, 22, -46, 24, 9, 4, '#f4b41a');
  circle(ctx, 47, -41, 4.6, '#e8871e');
  for (let i = 0; i < 4; i++) {
    line(ctx, -2 + i * 6, -50, -4 + i * 7, -64, '#f4b41a', 3.4);
    circle(ctx, -4 + i * 7, -65, 3, '#ff8c1a');
  }
  circle(ctx, 14, -44, 4.4, '#ffffff');
  circle(ctx, 15, -44, 2.4, '#2a1e08');
  circle(ctx, 6, -34, 4.6, 'rgba(255,150,140,0.7)');
  // Fluttering dorsal fin.
  const flutter = Math.sin(time * 9) * 0.3;
  ellipse(ctx, -22, -2, 15, 8, 'rgba(255,180,80,0.8)', -0.7 + flutter);
  ctx.restore();
}

function paintBubbleColumns(ctx, time) {
  const columns = [[70, 300], [262, 210], [560, 300], [386, 260]];
  columns.forEach(([x, baseY], ci) => {
    for (let i = 0; i < 6; i++) {
      const rise = ((time * 26 + i * 44 + ci * 30) % 240);
      bubble(ctx, x + Math.sin(time * 2 + i * 1.7) * 7, baseY - rise + 60, 3.4 + (i % 3) * 2.2, 0.6);
    }
  });
}
