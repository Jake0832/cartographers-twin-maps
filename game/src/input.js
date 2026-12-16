// input.js — mouse and keyboard for The Cartographer's Twin Maps.
// Translates raw events into game actions supplied by main.js:
// clicking either panel, the bottom-bar buttons, and the H/M/R/N/1-3 keys.

import { VIEW_H, VIEW_W, buttonRects, panelAtPoint } from './render.js';

export function canvasPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = VIEW_W / rect.width;
  const scaleY = VIEW_H / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

export function attachInput(canvas, state, actions) {
  canvas.addEventListener('pointermove', (event) => {
    const point = canvasPointFromEvent(canvas, event);
    const panel = panelAtPoint(point.x, point.y);
    state.mouse.x = point.x;
    state.mouse.y = point.y;
    state.mouse.inside = Boolean(panel);
    if (panel) {
      state.mouse.localX = panel.localX;
      state.mouse.localY = panel.localY;
      state.mouse.panel = panel.index;
    }
    canvas.style.cursor = panel || buttonAtPoint(state, point) ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerleave', () => {
    state.mouse.inside = false;
  });

  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const point = canvasPointFromEvent(canvas, event);
    actions.onAnyInput();
    const button = buttonAtPoint(state, point);
    if (button) {
      actions.onButton(button.id);
      return;
    }
    if (state.phase !== 'playing') {
      actions.onOverlayClick();
      return;
    }
    const panel = panelAtPoint(point.x, point.y);
    if (panel) actions.onPanelClick(panel.localX, panel.localY, panel.index);
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    actions.onAnyInput();
    if (key === '1' || key === '2' || key === '3') actions.onButton(`level-${Number(key) - 1}`);
    else if (key === 'h') actions.onButton('hint');
    else if (key === 'm' || key === 'l') actions.onButton('lens');
    else if (key === 'r') actions.onButton('restart');
    else if (key === 'n' || key === 'enter' || key === ' ') {
      if (state.phase !== 'playing') actions.onOverlayClick();
      else if (key === 'n') actions.onButton('next');
    }
  });
}

function buttonAtPoint(state, point) {
  return buttonRects(state).find((btn) =>
    point.x >= btn.x && point.x < btn.x + btn.w &&
    point.y >= btn.y && point.y < btn.y + btn.h) || null;
}
