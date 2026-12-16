// levels.js — the three twin maps and every hidden difference between them.
// Coordinates live in one panel's local space: 604 wide, 512 tall.
// The scene painters read `variant` (0 = original map, 1 = twin map) and
// change exactly the objects listed here, so a click can be judged fairly.

export const PANEL_W = 604;
export const PANEL_H = 512;

export const LEVELS = [
  {
    id: 'alpine',
    name: 'Alpine Village at Dusk',
    shortName: 'ALPINE VILLAGE',
    painter: 'paintAlpineVillage',
    timeLimit: 150,
    intro: 'Eight things changed while the ink dried.',
    differences: [
      { x: 522, y: 64, r: 40, kind: 'shape', label: 'the moon lost its crescent shadow' },
      { x: 428, y: 118, r: 42, kind: 'colour', label: 'the cable car changed colour' },
      { x: 146, y: 168, r: 40, kind: 'missing', label: 'the church pennant vanished' },
      { x: 246, y: 252, r: 36, kind: 'colour', label: 'one festival lantern turned teal' },
      { x: 330, y: 322, r: 42, kind: 'count', label: 'a cottage window went dark' },
      { x: 542, y: 352, r: 42, kind: 'missing', label: 'the tall pine lost its star' },
      { x: 96, y: 428, r: 44, kind: 'colour', label: 'the snowman swapped its scarf' },
      { x: 382, y: 448, r: 46, kind: 'missing', label: 'a gift fell off the sled' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef Lagoon',
    shortName: 'CORAL REEF',
    painter: 'paintCoralReef',
    timeLimit: 180,
    intro: 'Nine things drifted in the lagoon current.',
    differences: [
      { x: 300, y: 128, r: 52, kind: 'pattern', label: 'the turtle lost a shell jewel' },
      { x: 112, y: 108, r: 40, kind: 'colour', label: 'the lead fish changed colour' },
      { x: 496, y: 96, r: 42, kind: 'colour', label: 'a jellyfish turned violet' },
      { x: 452, y: 238, r: 44, kind: 'shape', label: 'the clam closed on its pearl' },
      { x: 150, y: 268, r: 44, kind: 'count', label: 'the octopus tucked an arm away' },
      { x: 330, y: 330, r: 46, kind: 'missing', label: 'a ruby vanished from the chest' },
      { x: 84, y: 428, r: 42, kind: 'colour', label: 'the starfish changed colour' },
      { x: 520, y: 420, r: 44, kind: 'missing', label: 'a coral branch snapped off' },
      { x: 238, y: 452, r: 40, kind: 'moved', label: 'the seahorse turned to face away' },
    ],
  },
  {
    id: 'observatory',
    name: 'The Botanical Observatory',
    shortName: 'OBSERVATORY',
    painter: 'paintBotanicalObservatory',
    timeLimit: 210,
    intro: 'Ten things moved among the leaves and lenses.',
    differences: [
      { x: 470, y: 84, r: 46, kind: 'missing', label: 'the ringed planet lost its ring' },
      { x: 302, y: 210, r: 52, kind: 'colour', label: 'the telescope tube changed colour' },
      { x: 128, y: 150, r: 38, kind: 'colour', label: 'a butterfly changed its wings' },
      { x: 150, y: 318, r: 40, kind: 'count', label: 'one orchid bloom is missing' },
      { x: 486, y: 300, r: 42, kind: 'missing', label: 'a hanging lantern vanished' },
      { x: 96, y: 448, r: 44, kind: 'colour', label: 'the globe repainted a continent' },
      { x: 512, y: 452, r: 44, kind: 'missing', label: 'the cat slipped away' },
      { x: 392, y: 428, r: 40, kind: 'colour', label: 'a book changed its cover' },
      { x: 212, y: 96, r: 38, kind: 'shape', label: 'the dome clock tells a new time' },
      { x: 330, y: 462, r: 42, kind: 'count', label: 'a fountain fish is missing' },
    ],
  },
];

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

export function remainingCount(level, foundSet) {
  return level.differences.length - foundSet.size;
}

export function starRatingFor(timeLeft, timeLimit, mistakes, hintsUsed) {
  const timeShare = timeLimit > 0 ? timeLeft / timeLimit : 0;
  if (mistakes === 0 && hintsUsed === 0 && timeShare > 0.35) return 3;
  if (mistakes <= 3 && timeShare > 0.15) return 3;
  if (mistakes <= 6) return 2;
  return 1;
}
