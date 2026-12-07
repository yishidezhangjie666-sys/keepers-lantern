export const WIDTH = 1280;
export const HEIGHT = 620;
export const TIME_LIMIT = 600;

export const ITEMS = {
  key: { name: 'Brass Key', source: 'hook', target: 'chest' },
  oil: { name: 'Oil Flask', source: 'shelf', target: 'lamp' },
};

export const HOTSPOTS = {
  hook:  { name: 'Key hook',   verb: 'Take', x: 208, y: 224, w: 50, h: 86, stand: [235, 536] },
  shelf: { name: 'Oil shelf',  verb: 'Take', x: 1083, y: 166, w: 105, h: 100, stand: [1036, 508] },
  pip:   { name: 'Pip',        verb: 'Talk', x: 385, y: 298, w: 106, h: 73, stand: [485, 522] },
  lamp:  { name: 'Great lamp', verb: 'Look', x: 654, y: 184, w: 152, h: 215, stand: [645, 506], marked: true },
  chest: { name: 'Sea chest',  verb: 'Look', x: 326, y: 394, w: 197, h: 98, stand: [430, 544], marked: true },
  log:   { name: 'Tide log',   verb: 'Read', x: 946, y: 357, w: 121, h: 66, stand: [914, 517], marked: true },
};

export const PIP_LINES = [
  'That ship is running blind. Read your tide log, Mira. You wrote down where you put the spare lens.',
  'I can see my feathers in that lens. Now feed the burner some oil. Your flask is up on the shelf.',
  'Lens fitted, oil in the burner. Strike the flint, Mira. I’ll watch for an answer.',
  'Two flashes from the ship! They’ve seen us. They’re turning out to sea.',
];
