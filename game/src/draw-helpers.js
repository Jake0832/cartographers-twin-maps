// draw-helpers.js — small canvas primitives shared by every scene painter.
// All art in The Cartographer's Twin Maps is drawn with these helpers:
// no images, no fonts, no libraries, nothing loaded over the network.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededPoints(seed, count, x0, y0, x1, y1) {
  const rnd = mulberry32(seed);
  const pts = [];
  for (let i = 0; i < count; i++) {
    pts.push({ x: x0 + rnd() * (x1 - x0), y: y0 + rnd() * (y1 - y0), r: rnd(), s: rnd() });
  }
  return pts;
}

export function verticalGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function radialGlow(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function polygon(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function roundedRect(ctx, x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function strokeRoundedRect(ctx, x, y, w, h, r, stroke, width) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
}

export function line(ctx, x0, y0, x1, y1, stroke, width, cap = 'round') {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

export function curve(ctx, x0, y0, cx, cy, x1, y1, stroke, width) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.stroke();
}

export function star(ctx, x, y, outerR, innerR, points, fill, rotation = -Math.PI / 2) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, fill, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  polygon(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22],
    [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], fill);
  ctx.restore();
}

export function heart(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.25, y, x - s * 0.7, y - s * 1.05, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.7, y - s * 1.05, x + s * 1.25, y, x, y + s * 0.85);
  ctx.fill();
}

export function leaf(ctx, x, y, len, wid, angle, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -wid, len, 0);
  ctx.quadraticCurveTo(len * 0.5, wid, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.quadraticCurveTo(len * 0.55, wid * 0.08, len - 3, 0);
  ctx.stroke();
  ctx.restore();
}

export function pineTree(ctx, x, baseY, h, trunk, foliage, snow) {
  const w = h * 0.42;
  roundedRect(ctx, x - h * 0.035, baseY - h * 0.16, h * 0.07, h * 0.17, 2, trunk);
  for (let i = 0; i < 4; i++) {
    const tierY = baseY - h * 0.12 - i * h * 0.21;
    const tierW = w * (1 - i * 0.19);
    polygon(ctx, [[x - tierW / 2, tierY], [x + tierW / 2, tierY], [x, tierY - h * 0.34]], foliage);
    if (snow) {
      polygon(ctx, [[x - tierW * 0.3, tierY - h * 0.1], [x + tierW * 0.3, tierY - h * 0.1],
        [x, tierY - h * 0.34]], snow);
    }
  }
}

export function roundTree(ctx, x, baseY, h, trunk, foliage, fruit) {
  line(ctx, x, baseY, x, baseY - h * 0.45, trunk, h * 0.09);
  line(ctx, x, baseY - h * 0.35, x - h * 0.22, baseY - h * 0.58, trunk, h * 0.05);
  line(ctx, x, baseY - h * 0.4, x + h * 0.24, baseY - h * 0.62, trunk, h * 0.05);
  const blobs = [[0, -0.72, 0.34], [-0.26, -0.58, 0.25], [0.27, -0.6, 0.26], [0, -0.5, 0.3]];
  for (const [dx, dy, r] of blobs) circle(ctx, x + dx * h, baseY + dy * h, r * h, foliage);
  if (fruit) {
    const rnd = mulberry32(Math.round(x * 7 + baseY));
    for (let i = 0; i < 9; i++) {
      circle(ctx, x + (rnd() - 0.5) * h * 0.62, baseY - h * (0.48 + rnd() * 0.42), h * 0.035, fruit);
    }
  }
}

export function flower(ctx, x, y, r, petal, center, petals = 6) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.4, petal, a);
  }
  circle(ctx, x, y, r * 0.42, center);
}

export function cloudPuff(ctx, x, y, s, fill, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ellipse(ctx, x, y, s * 1.5, s * 0.62, fill);
  ellipse(ctx, x - s * 0.8, y + s * 0.14, s * 0.85, s * 0.46, fill);
  ellipse(ctx, x + s * 0.85, y + s * 0.12, s * 0.95, s * 0.5, fill);
  ellipse(ctx, x + s * 0.1, y - s * 0.34, s * 0.9, s * 0.55, fill);
  ctx.restore();
}

export function birdSilhouette(ctx, x, y, s, stroke, flap = 0) {
  const lift = Math.sin(flap) * s * 0.22;
  curve(ctx, x - s, y - lift, x - s * 0.4, y - s * 0.55, x, y, stroke, Math.max(1.6, s * 0.14));
  curve(ctx, x, y, x + s * 0.4, y - s * 0.55, x + s, y - lift, stroke, Math.max(1.6, s * 0.14));
}

export function butterfly(ctx, x, y, s, wing, spot, flap = 0) {
  const spread = 0.72 + Math.abs(Math.sin(flap)) * 0.4;
  ctx.save();
  ctx.translate(x, y);
  for (const side of [-1, 1]) {
    ellipse(ctx, side * s * 0.62 * spread, -s * 0.34, s * 0.66, s * 0.42, wing, side * -0.55);
    ellipse(ctx, side * s * 0.5 * spread, s * 0.36, s * 0.5, s * 0.34, wing, side * 0.5);
    circle(ctx, side * s * 0.66 * spread, -s * 0.4, s * 0.14, spot);
    circle(ctx, side * s * 0.44 * spread, s * 0.36, s * 0.1, spot);
  }
  ellipse(ctx, 0, 0, s * 0.16, s * 0.62, '#3a2a1e');
  circle(ctx, 0, -s * 0.66, s * 0.2, '#3a2a1e');
  curve(ctx, 0, -s * 0.8, -s * 0.4, -s * 1.25, -s * 0.62, -s * 1.2, '#3a2a1e', 1.6);
  curve(ctx, 0, -s * 0.8, s * 0.4, -s * 1.25, s * 0.62, -s * 1.2, '#3a2a1e', 1.6);
  ctx.restore();
}

export function fishShape(ctx, x, y, len, body, fin, flip = 1, wiggle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  const tailSway = Math.sin(wiggle) * len * 0.08;
  polygon(ctx, [[-len * 0.42, 0], [-len * 0.78, -len * 0.3 + tailSway],
    [-len * 0.7, tailSway], [-len * 0.78, len * 0.3 + tailSway]], fin);
  ellipse(ctx, 0, 0, len * 0.5, len * 0.27, body);
  polygon(ctx, [[-len * 0.05, -len * 0.22], [len * 0.18, -len * 0.44], [len * 0.3, -len * 0.18]], fin);
  ellipse(ctx, len * 0.08, len * 0.16, len * 0.2, len * 0.1, fin, 0.5);
  circle(ctx, len * 0.32, -len * 0.06, len * 0.055, '#ffffff');
  circle(ctx, len * 0.34, -len * 0.06, len * 0.032, '#10222e');
  ctx.restore();
}

export function bubble(ctx, x, y, r, alpha = 0.55) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ring(ctx, x, y, r, '#dff6ff', Math.max(1.2, r * 0.16));
  circle(ctx, x - r * 0.34, y - r * 0.36, r * 0.22, '#ffffff');
  ctx.restore();
}

export function lantern(ctx, x, y, r, body, glowAlpha = 0.35) {
  radialGlow(ctx, x, y, r * 2.6, `rgba(255,196,86,${glowAlpha})`, 'rgba(255,196,86,0)');
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(90,40,10,0.35)';
  ctx.lineWidth = 1.2;
  for (const f of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + r * 0.18, r * 0.98, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundedRect(ctx, x - r * 0.42, y - r * 1.14, r * 0.84, r * 0.24, 2, '#6b3a16');
  roundedRect(ctx, x - r * 0.42, y + r * 0.92, r * 0.84, r * 0.24, 2, '#6b3a16');
  line(ctx, x, y + r * 1.16, x, y + r * 1.55, '#c0392b', 2);
}

export function flagOnPole(ctx, x, y, poleH, cloth, flip = 1) {
  line(ctx, x, y, x, y - poleH, '#5a4632', 3);
  circle(ctx, x, y - poleH - 3, 3.4, '#f4c542');
  polygon(ctx, [[x, y - poleH], [x + flip * poleH * 0.72, y - poleH * 0.86],
    [x, y - poleH * 0.68]], cloth);
}

export function textLabel(ctx, text, x, y, size, fill, align = 'center', weight = 800, font = 'Georgia, serif') {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function compassRose(ctx, x, y, r, gold, dark) {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const len = i % 2 === 0 ? r : r * 0.58;
    const spread = 0.16;
    polygon(ctx, [
      [x + Math.cos(a - spread) * r * 0.2, y + Math.sin(a - spread) * r * 0.2],
      [x + Math.cos(a) * len, y + Math.sin(a) * len],
      [x + Math.cos(a + spread) * r * 0.2, y + Math.sin(a + spread) * r * 0.2],
    ], i % 2 === 0 ? gold : dark);
  }
  circle(ctx, x, y, r * 0.2, dark);
  circle(ctx, x, y, r * 0.11, gold);
}
