import assert from 'node:assert/strict';
import { PIP_LINES, TIME_LIMIT } from '../game/src/config.js';
import { pipLine, speak } from '../game/src/dialogue.js';
import { interact, selectItem } from '../game/src/inventory.js';
import { stageShot } from '../game/src/shots.js';
import { advanceClock, createWorld, score } from '../game/src/world.js';

const world = createWorld();
world.mode = 'playing';
assert.equal(pipLine(world), PIP_LINES[0]);
assert.match(interact(world, 'log').text, /spare lens/i);
assert.match(interact(world, 'chest').text, /locked/i);
selectItem(world, 'key');
assert.equal(world.selected, null);
interact(world, 'shelf');
selectItem(world, 'oil');
assert.match(interact(world, 'lamp').text, /fit the lens/i);
assert.match(interact(world, 'chest').text, /another job/i);
assert.equal(world.stage, 0);
assert.equal(world.owned.has('oil'), true);

interact(world, 'hook');
selectItem(world, 'key');
assert.equal(interact(world, 'chest').sound, 'key');
assert.equal(world.stage, 1);
assert.equal(world.owned.has('key'), false);
assert.equal(world.selected, null);
assert.equal(interact(world, 'pip').text, PIP_LINES[1]);
assert.match(interact(world, 'lamp').text, /needs oil/i);

selectItem(world, 'oil');
assert.equal(interact(world, 'lamp').sound, 'pour');
assert.equal(world.stage, 2);
assert.equal(world.owned.has('oil'), false);
assert.equal(interact(world, 'pip').text, PIP_LINES[2]);
advanceClock(world, 73);
assert.equal(interact(world, 'lamp').sound, 'flint');
assert.equal(world.mode, 'end');
assert.equal(world.result, 'won');
assert.equal(world.stage, 3);
assert.equal(interact(world, 'pip').text, PIP_LINES[3]);
assert.equal(score(world), 3527);
advanceClock(world, TIME_LIMIT);
assert.equal(world.elapsed, 73);

const late = createWorld();
advanceClock(late, TIME_LIMIT);
assert.equal(late.elapsed, 0);
speak(late, 'Pip', pipLine(late));
late.paused = true;
advanceClock(late, TIME_LIMIT);
assert.equal(late.elapsed, 0);
late.paused = false;
advanceClock(late, TIME_LIMIT - 1);
assert.equal(late.mode, 'dialogue');
advanceClock(late, 1);
assert.equal(late.result, 'lost');
assert.equal(late.mode, 'end');
assert.equal(late.dialogue, null);
assert.equal(interact(late, 'lamp'), null);
assert.equal(score(late), 0);

for (const name of ['cover', 'start', 'dialogue', 'end']) {
  const first = createWorld(1);
  const second = createWorld(1);
  assert.equal(stageShot(name, first), stageShot(name, second));
  assert.deepEqual(first, second);
}
console.log('PASS — puzzle order, inventory, Pip’s memory, timer, score and deterministic presets');
