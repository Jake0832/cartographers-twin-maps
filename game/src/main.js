// main.js — game state and rules for The Cartographer's Twin Maps.
// Three twin illustrated maps, click either panel to mark a difference,
// combo streaks multiply the score, wrong clicks cost five seconds,
// hints cost eight, and the brass lens zooms both maps together.

import { LEVELS, levelByIndex, starRatingFor } from './levels.js';
import { PANEL_LEFT, PANEL_RIGHT, VIEW_H, VIEW_W, drawGame } from './render.js';
import { attachInput } from './input.js';
import {
  ensureAudio, playFindChime, playHintShimmer, playLensClick,
  playLevelStart, playTickTock, playTimeUp, playVictoryFanfare, playWrongBuzz,
} from './audio.js';

const canvas = document.getElementById('game');
const statusLine = document.getElementById('status');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

const state = {
  levelIndex: 0,
  level: LEVELS[0],
  found: new Set(),
  score: 0,
  combo: 0,
  bestCombo: 0,
  mistakes: 0,
  hintsUsed: 0,
  hintIndex: -1,
  hintUntil: 0,
  hintCooldown: 0,
  timeLeft: LEVELS[0].timeLimit,
  phase: 'playing',
  stars: 0,
  message: '',
  messageUntil: 0,
  particles: [],
  popups: [],
  wrongMarks: [],
  shake: 0,
  lensOn: false,
  mouse: { x: 0, y: 0, localX: 302, localY: 256, panel: 0, inside: false },
  lastTickSecond: -1,
};

let clock = 0;
let lastFrame = performance.now();

function announce(text) {
  if (statusLine) statusLine.textContent = text;
}

function showMessage(text, seconds = 2.6) {
  state.message = text;
  state.messageUntil = clock + seconds;
  announce(text);
}

function startLevel(index, keepScore = false) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.level = levelByIndex(state.levelIndex);
  state.found = new Set();
  state.combo = 0;
  state.bestCombo = 0;
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.hintIndex = -1;
  state.hintUntil = 0;
  state.hintCooldown = 0;
  state.timeLeft = state.level.timeLimit;
  state.phase = 'playing';
  state.stars = 0;
  state.particles = [];
  state.popups = [];
  state.wrongMarks = [];
  state.shake = 0;
  state.lensOn = false;
  state.mouse.inside = false;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  showMessage(`${state.level.name} — ${state.level.intro}`, 3.4);
}

function panelOrigin(panelIndex) {
  return panelIndex === 0 ? PANEL_LEFT : PANEL_RIGHT;
}

function burstParticles(localX, localY) {
  const colors = ['#7ee787', '#ffd94d', '#ff8ac2', '#7ae0c3', '#ffffff'];
  for (const panel of [PANEL_LEFT, PANEL_RIGHT]) {
    for (let i = 0; i < 26; i++) {
      const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 60 + Math.random() * 170;
      state.particles.push({
        x: panel.x + localX,
        y: panel.y + localY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 70,
        life: 0.85 + Math.random() * 0.5,
        size: 3 + Math.random() * 5.5,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? 'star' : 'dot',
        rotation: Math.random() * Math.PI,
      });
    }
  }
}

function addPopup(localX, localY, panelIndex, text, color, size = 30) {
  const panel = panelOrigin(panelIndex);
  state.popups.push({
    x: panel.x + localX,
    y: panel.y + localY - 44,
    text,
    color,
    size,
    life: 1.25,
  });
}

function markDifferenceFound(index, panelIndex) {
  const diff = state.level.differences[index];
  state.found.add(index);
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = 100 * state.combo;
  state.score += points;
  if (state.hintIndex === index) state.hintIndex = -1;
  burstParticles(diff.x, diff.y);
  addPopup(diff.x, diff.y, panelIndex, `+${points}`, '#7ee787', 32);
  if (state.combo >= 2) {
    addPopup(diff.x, diff.y + 34, panelIndex, `COMBO ×${state.combo}`, '#ff8ac2', 24);
  }
  playFindChime(state.combo - 1);
  const remaining = state.level.differences.length - state.found.size;
  if (remaining > 0) {
    showMessage(`Found — ${diff.label}. ${remaining} to go!`);
  } else {
    finishLevel();
  }
}

function finishLevel() {
  state.phase = 'won';
  const timeBonus = Math.round(state.timeLeft) * 10;
  state.score += timeBonus;
  state.stars = starRatingFor(state.timeLeft, state.level.timeLimit, state.mistakes, state.hintsUsed);
  showMessage(`Map complete! Time bonus +${timeBonus}`, 4);
  playVictoryFanfare();
  for (let i = 0; i < 5; i++) {
    burstParticles(90 + i * 106, 120 + (i % 2) * 90);
  }
}

function registerWrongClick(localX, localY, panelIndex) {
  state.mistakes += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.shake = 1;
  state.wrongMarks.push({ x: localX, y: localY, life: 1.1 });
  addPopup(localX, localY, panelIndex, '−5s', '#ff7a7a', 30);
  playWrongBuzz();
  showMessage('Not a difference — five seconds lost, combo broken.');
  if (state.timeLeft <= 0) loseLevel();
}

function loseLevel() {
  if (state.phase !== 'playing') return;
  state.phase = 'lost';
  state.timeLeft = 0;
  playTimeUp();
  announce('Time up. Press R to try again.');
}

function handlePanelClick(localX, localY, panelIndex) {
  if (state.phase !== 'playing') return;
  let nearest = -1;
  let nearestDist = Infinity;
  state.level.differences.forEach((diff, index) => {
    if (state.found.has(index)) return;
    const dist = Math.hypot(localX - diff.x, localY - diff.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = index;
    }
  });
  if (nearest >= 0 && nearestDist <= state.level.differences[nearest].r) {
    markDifferenceFound(nearest, panelIndex);
  } else {
    registerWrongClick(localX, localY, panelIndex);
  }
}

function useHint() {
  if (state.phase !== 'playing') return false;
  if (state.hintCooldown > 0) {
    showMessage(`The ink needs ${Math.ceil(state.hintCooldown)}s before another hint.`);
    return false;
  }
  const unfound = state.level.differences
    .map((diff, index) => index)
    .filter((index) => !state.found.has(index));
  if (unfound.length === 0) return false;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = clock + 2.8;
  state.hintCooldown = 12;
  state.hintsUsed += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 8);
  playHintShimmer();
  showMessage('Gold pulse = one difference (−8s)');
  if (state.timeLeft <= 0) loseLevel();
  return true;
}

function toggleLens() {
  state.lensOn = !state.lensOn;
  playLensClick();
  showMessage(state.lensOn
    ? 'Brass lens on — it zooms both maps together. Move to compare.'
    : 'Brass lens tucked away.');
}

function handleButton(id) {
  if (id.startsWith('level-')) {
    startLevel(Number(id.slice(6)));
    playLevelStart();
  } else if (id === 'hint') {
    useHint();
  } else if (id === 'lens') {
    toggleLens();
  } else if (id === 'restart') {
    startLevel(state.levelIndex);
    playLevelStart();
  } else if (id === 'next') {
    startLevel(Math.min(LEVELS.length - 1, state.levelIndex + 1), true);
    playLevelStart();
  }
}

function handleOverlayClick() {
  if (state.phase === 'won' && state.levelIndex < LEVELS.length - 1) {
    startLevel(state.levelIndex + 1, true);
  } else {
    startLevel(state.levelIndex);
  }
  playLevelStart();
}

function update(dt) {
  clock += dt;
  if (state.phase === 'playing') {
    state.timeLeft -= dt;
    if (state.hintCooldown > 0) state.hintCooldown -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTickTock();
    }
    if (state.timeLeft <= 0) loseLevel();
  }
  state.shake = Math.max(0, state.shake - dt * 3.2);
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    p.vx *= 0.985;
    p.rotation += dt * 4;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const popup of state.popups) {
    popup.life -= dt * 0.8;
    popup.y -= dt * 46;
  }
  state.popups = state.popups.filter((popup) => popup.life > 0);
  for (const mark of state.wrongMarks) mark.life -= dt * 0.85;
  state.wrongMarks = state.wrongMarks.filter((mark) => mark.life > 0);
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  update(dt);
  drawGame(ctx, state, clock);
  requestAnimationFrame(frame);
}

function fitCanvasToWindow() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}

window.addEventListener('resize', fitCanvasToWindow);
fitCanvasToWindow();
attachInput(canvas, state, {
  onAnyInput: ensureAudio,
  onButton: handleButton,
  onPanelClick: handlePanelClick,
  onOverlayClick: handleOverlayClick,
});
startLevel(0);
requestAnimationFrame(frame);

// Small debug surface so screenshot tooling can stage real mid-game states
// through the same rules a player uses (no fake overlays, no edited art).
window.__cartographer = {
  startLevel(index) {
    startLevel(index);
    return this.state();
  },
  findDifference(index) {
    if (state.phase === 'playing' && !state.found.has(index)
      && index >= 0 && index < state.level.differences.length) {
      markDifferenceFound(index, 0);
    }
    return this.state();
  },
  useHint() {
    state.hintCooldown = 0;
    useHint();
    return this.state();
  },
  setTimeLeft(seconds) {
    state.timeLeft = seconds;
    return this.state();
  },
  setLens(on, localX = 302, localY = 256) {
    state.lensOn = Boolean(on);
    state.mouse.inside = Boolean(on);
    state.mouse.localX = localX;
    state.mouse.localY = localY;
    return this.state();
  },
  clickAt(localX, localY, panelIndex = 0) {
    handlePanelClick(localX, localY, panelIndex);
    return this.state();
  },
  state() {
    return {
      levelIndex: state.levelIndex,
      levelName: state.level.name,
      found: [...state.found],
      remaining: state.level.differences.length - state.found.size,
      score: state.score,
      combo: state.combo,
      mistakes: state.mistakes,
      timeLeft: Math.round(state.timeLeft),
      phase: state.phase,
      stars: state.stars,
      hintIndex: state.hintIndex,
      lensOn: state.lensOn,
      differences: state.level.differences.map((d) => ({ x: d.x, y: d.y, r: d.r })),
    };
  },
};
