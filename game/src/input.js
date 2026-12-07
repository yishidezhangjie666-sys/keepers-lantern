import { HEIGHT, HOTSPOTS, ITEMS, WIDTH } from './config.js';

export function bindInput(scene, cursor, hotspots, actions) {
  for (const [id, data] of Object.entries(HOTSPOTS)) {
    const button = document.createElement('button');
    button.className = 'hotspot';
    button.type = 'button';
    button.dataset.hotspot = id;
    button.setAttribute('aria-label', `${data.verb} · ${data.name}`);
    Object.assign(button.style, { left: data.x + 'px', top: data.y + 'px', width: data.w + 'px', height: data.h + 'px' });
    const label = document.createElement('span');
    label.textContent = data.name;
    button.append(label);
    hotspots.append(button);
  }

  function point(event) {
    const bounds = scene.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * WIDTH / bounds.width,
      y: (event.clientY - bounds.top) * HEIGHT / bounds.height,
    };
  }

  scene.addEventListener('pointermove', event => {
    const world = actions.world();
    const id = event.target.closest('.hotspot')?.dataset.hotspot;
    if (world.mode === 'title' || world.mode === 'end' || world.paused || event.target.closest('#dialogue')) {
      cursor.hidden = true;
      return;
    }
    const spot = HOTSPOTS[id];
    const item = ITEMS[world.selected];
    const use = item && (id === 'chest' || id === 'lamp');
    const verb = use ? `Use ${item.name} → ${spot.name}` : spot ? `${spot.verb} · ${spot.name}` : 'Walk';
    const p = point(event);
    cursor.textContent = (spot ? '◇  ' : '↗  ') + verb;
    cursor.hidden = false;
    cursor.style.left = Math.min(p.x + 18, WIDTH - cursor.offsetWidth - 8) + 'px';
    cursor.style.top = Math.min(p.y + 19, HEIGHT - cursor.offsetHeight - 8) + 'px';
    scene.style.cursor = spot ? 'pointer' : 'crosshair';
  });
  scene.addEventListener('pointerleave', () => { cursor.hidden = true; });

  scene.addEventListener('click', event => {
    if (event.target.closest('#overlay, #dialogue')) return;
    const id = event.target.closest('.hotspot')?.dataset.hotspot;
    if (id) {
      const [x, y] = HOTSPOTS[id].stand;
      actions.walk(x, y, id);
    } else {
      const { x, y } = point(event);
      actions.walk(Math.max(75, Math.min(WIDTH - 75, x)), Math.max(501, Math.min(595, y)));
    }
  });

  window.addEventListener('keydown', event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key.toLowerCase() === 'm') actions.mute();
    if (event.key === 'Escape') actions.pause();
  });
}
