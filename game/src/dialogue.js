import { PIP_LINES } from './config.js';

export function pipLine(world) {
  return PIP_LINES[world.stage];
}

export function speak(world, speaker, text, complete = false) {
  world.dialogue = { speaker, text, shown: complete ? text.length : 0 };
  world.mode = 'dialogue';
}

export function dismissDialogue(world) {
  world.dialogue = null;
  if (world.mode === 'dialogue') world.mode = 'playing';
}

export function advanceDialogue(world, seconds) {
  const line = world.dialogue;
  if (line && !world.paused) line.shown = Math.min(line.text.length, line.shown + seconds * 74);
}
