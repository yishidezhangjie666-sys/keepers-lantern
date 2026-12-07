import { ITEMS } from './config.js';
import { pipLine } from './dialogue.js';
import { finish } from './world.js';

export function selectItem(world, item) {
  if (world.owned.has(item)) world.selected = world.selected === item ? null : item;
}

export function interact(world, hotspot) {
  if (world.result === 'lost') return null;
  if (hotspot === 'pip') return { speaker: 'Pip', text: pipLine(world), sound: 'gull' };
  if (world.result) return null;
  if (hotspot === 'log') return {
    speaker: 'Mira’s tide log', sound: 'page',
    text: 'Spare lens locked in the sea chest. Key on the door hook. Fit the lens first, then fill the dry burner from the shelf flask. Strike the built-in flint last.',
  };
  const pickup = Object.keys(ITEMS).find(item => ITEMS[item].source === hotspot);
  if (pickup) {
    if (world.owned.has(pickup) || (pickup === 'key' && world.stage >= 1) || (pickup === 'oil' && world.stage >= 2)) {
      return { text: 'I’ve already taken what I need here.' };
    }
    world.owned.add(pickup);
    return { text: `I’ll take the ${ITEMS[pickup].name.toLowerCase()}.`, sound: 'click' };
  }

  if (world.selected && world.selected !== 'key' && hotspot === 'chest' ||
      world.selected && world.selected !== 'oil' && hotspot === 'lamp') {
    return { text: `The ${ITEMS[world.selected].name.toLowerCase()} has another job.` };
  }
  if (hotspot === 'chest') {
    if (world.stage >= 1) return { text: 'The chest is empty. The lens is seated in the lamp.' };
    if (world.selected !== 'key') return { text: 'Locked. That old brass key should fit.' };
    world.owned.delete('key');
    world.selected = null;
    world.stage = 1;
    return { text: 'There’s the lens. I’ve fitted it into the lamp’s empty frame.', sound: 'key' };
  }
  if (hotspot === 'lamp') {
    if (world.stage === 0) return { text: 'The lens frame is empty. I need to fit the lens before I prime the burner.' };
    if (world.stage === 1) {
      if (world.selected !== 'oil') return { text: 'Lens seated. The burner needs oil from the flask.' };
      world.owned.delete('oil');
      world.selected = null;
      world.stage = 2;
      return { text: 'Burner full. One more touch to strike the flint.', sound: 'pour' };
    }
    world.stage = 3;
    finish(world, 'won');
    return { sound: 'flint' };
  }
  return null;
}
