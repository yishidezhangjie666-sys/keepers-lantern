import { speak } from './dialogue.js';
import { interact, selectItem } from './inventory.js';

export function stageShot(name, world) {
  if (name === 'start') return 1.4;
  world.mode = 'playing';
  world.elapsed = name === 'end' ? 73 : 34;
  interact(world, 'hook');
  interact(world, 'shelf');
  if (name === 'end') {
    selectItem(world, 'key');
    interact(world, 'chest');
    selectItem(world, 'oil');
    interact(world, 'lamp');
    interact(world, 'lamp');
  } else {
    const line = interact(world, 'pip');
    speak(world, line.speaker, line.text, true);
  }
  Object.assign(world.mira, name === 'dialogue' ? { x: 500, y: 544, facing: -1 } : { x: 592, y: 522, facing: 1 });
  return name === 'end' ? 5.1 : 2.6;
}
