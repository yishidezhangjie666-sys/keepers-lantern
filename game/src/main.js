import { createAudio } from './audio.js';
import { ITEMS, TIME_LIMIT } from './config.js';
import { advanceDialogue, dismissDialogue, pipLine, speak } from './dialogue.js';
import { bindInput } from './input.js';
import { interact, selectItem } from './inventory.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';
import { advanceClock, clockText, createWorld, score } from './world.js';

const id = name => document.getElementById(name);
const slots = [...document.querySelectorAll('.slot')];
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');
let world = createWorld(seed);
let still = ['cover', 'start', 'dialogue', 'end'].includes(shot) ? stageShot(shot, world) : null;
const paint = createRenderer(id('painting'), seed);
const audio = createAudio();
let previous = performance.now();
let sceneTime = 0;

bindInput(id('scene'), id('cursor'), id('hotspots'), { world: () => world, walk, mute, pause });
const hotspotButtons = [...document.querySelectorAll('.hotspot')];

function playing() {
  return (world.mode === 'playing' || world.mode === 'dialogue') && !world.paused;
}

function begin() {
  audio.activate();
  audio.play('click');
  world = createWorld(seed);
  world.mode = 'playing';
  still = null;
  previous = performance.now();
  speak(world, 'Mira', 'The lamp’s gone out. I should check the tide log by the candle.');
  id('scene').focus({ preventScroll: true });
}

function walk(x, y, hotspot) {
  if (!playing()) return;
  still = null;
  audio.activate();
  audio.play('click');
  dismissDialogue(world);
  const mira = world.mira;
  mira.target = { x, y, hotspot };
  if (Math.abs(x - mira.x) > 3) mira.facing = Math.sign(x - mira.x);
}

function advanceMira(seconds) {
  const mira = world.mira;
  const target = mira.target;
  if (!target) return;
  const dx = target.x - mira.x;
  const dy = target.y - mira.y;
  const distance = Math.hypot(dx, dy);
  const speed = 665;
  if (distance > seconds * speed) {
    mira.x += dx / distance * seconds * speed;
    mira.y += dy / distance * seconds * speed;
    mira.stride += seconds * 24;
    return;
  }
  mira.x = target.x;
  mira.y = target.y;
  mira.target = null;
  if (!target.hotspot) return;
  const response = interact(world, target.hotspot);
  if (response?.text) speak(world, response.speaker ?? 'Mira', response.text);
  if (response?.sound) audio.play(response.sound);
}

function mute() {
  const muted = audio.toggle();
  id('mute').setAttribute('aria-pressed', String(muted));
  id('mute').firstChild.textContent = muted ? 'Sound off ' : 'Sound on ';
}

function pause() {
  if (world.mode === 'title' || world.mode === 'end') return;
  world.paused = !world.paused;
  id('cursor').hidden = true;
  if (world.paused) id('resume').hidden = false;
}

id('scene').tabIndex = -1;
id('begin').addEventListener('click', begin);
id('replay').addEventListener('click', begin);
id('pause').addEventListener('click', pause);
id('resume').addEventListener('click', pause);
id('mute').addEventListener('click', mute);
id('dialogue').addEventListener('click', () => {
  still = null;
  if (world.dialogue.shown < world.dialogue.text.length) world.dialogue.shown = world.dialogue.text.length;
  else dismissDialogue(world);
});
for (const button of slots) {
  button.addEventListener('click', () => {
    if (!playing()) return;
    still = null;
    world.mira.target = null;
    selectItem(world, button.dataset.item);
    audio.activate();
    audio.play('click');
  });
}

function syncHud() {
  const ended = world.mode === 'end';
  const title = world.mode === 'title';
  const won = world.result === 'won';
  const remaining = TIME_LIMIT - world.elapsed;
  id('overlay').hidden = !title && !ended && !world.paused;
  id('title').hidden = !title;
  id('ending').hidden = !ended;
  id('pauseCard').hidden = !world.paused;
  id('pause').disabled = title || ended;
  id('hotspots').hidden = !playing();
  if (!playing()) id('cursor').hidden = true;
  id('clockLabel').textContent = won ? 'Ship clear of rocks' : 'Ship arrives in';
  id('clock').textContent = clockText(remaining);
  id('clock').parentElement.classList.toggle('urgent', !won && remaining <= 60);
  id('objective').textContent = won ? 'The ship has turned out to sea.'
    : ended ? 'The ship never saw the light'
    : world.stage === 2 ? 'The lamp is ready. Strike the flint.'
    : 'Light the lamp before the ship arrives.';

  for (const button of hotspotButtons) {
    const spot = world.hotspots[button.dataset.hotspot];
    button.classList.toggle('marked', Boolean(still !== null && spot.marked));
  }
  const line = world.dialogue;
  id('dialogue').hidden = !line || world.paused;
  if (line) {
    id('speaker').textContent = line.speaker;
    id('line').textContent = line.text.slice(0, Math.floor(line.shown));
    id('dialogue').setAttribute('aria-label', `${line.speaker}. ${line.text}`);
  }

  id('itemHint').textContent = world.selected ? `Using ${ITEMS[world.selected].name}` : 'Select an item to use it';
  for (const button of slots) {
    const item = button.dataset.item;
    const owned = world.owned.has(item);
    const spent = world.stage >= (item === 'key' ? 1 : 2);
    button.disabled = !owned || !playing();
    button.setAttribute('aria-pressed', String(world.selected === item));
    button.querySelector('small').textContent = owned ? (world.selected === item ? 'Selected' : 'Ready')
      : spent ? (item === 'key' ? 'Chest unlocked' : 'Burner filled') : 'In the room';
  }

  if (ended) {
    id('endStation').textContent = won ? 'Gull Rock • Signal received' : 'Gull Rock • Watch ended';
    id('result').textContent = won ? 'THE LIGHT IS LIT' : 'THE SHIP IS LOST';
    id('epilogue').textContent = won ? `Pip · ${pipLine(world)}` : 'The lamp stayed dark. The ship never saw the rocks.';
    id('solved').textContent = `${world.stage}/3`;
    id('used').textContent = clockText(world.elapsed);
    id('score').textContent = score(world).toLocaleString('en-US');
  }
}

function fit() {
  id('game').style.setProperty('--scale', Math.min(innerWidth / 1280, innerHeight / 800));
}
window.addEventListener('resize', fit);
fit();

function frame(now) {
  const elapsed = Math.max(0, (now - previous) / 1000);
  previous = now;
  if (still === null && !world.paused) {
    const step = Math.min(elapsed, .05);
    sceneTime += step;
    advanceClock(world, elapsed);
    if (playing()) {
      advanceMira(step);
      advanceDialogue(world, step);
    }
  }
  paint(world, still ?? sceneTime, world.mira.target);
  syncHud();
  requestAnimationFrame(frame);
}
frame(previous);
