import { HOTSPOTS, TIME_LIMIT } from './config.js';

export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(1664525, value) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function createWorld(seed = 1) {
  return {
    seed, mode: 'title', result: null, paused: false, elapsed: 0,
    stage: 0, owned: new Set(), selected: null, dialogue: null,
    mira: { x: 278, y: 549, facing: 1, stride: 0, target: null },
    hotspots: HOTSPOTS,
  };
}

export function advanceClock(world, seconds) {
  if (world.paused || !['playing', 'dialogue'].includes(world.mode)) return;
  world.elapsed = Math.min(TIME_LIMIT, world.elapsed + seconds);
  if (world.elapsed >= TIME_LIMIT) finish(world, 'lost');
}

export function finish(world, result) {
  world.result = result;
  world.mode = 'end';
  world.dialogue = null;
  world.mira.target = null;
}

export function score(world) {
  return world.stage * 1000 + (world.result === 'won' ? Math.floor(TIME_LIMIT - world.elapsed) : 0);
}

export function clockText(seconds) {
  const whole = Math.ceil(seconds);
  return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
}
