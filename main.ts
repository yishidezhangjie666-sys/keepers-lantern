import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const screenshots = join(root, 'screenshots');
const caps: DossierCaps = {
  text_max_bytes: 163840,
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

mkdirSync(output, { recursive: true });
cpSync(join(root, 'game'), join(output, 'game'), { recursive: true });
mkdirSync(join(output, 'screenshots'), { recursive: true });

const images = readdirSync(screenshots).filter(name => !name.startsWith('.')).sort();
if (images.length < 3 || images.length > 4) {
  console.error('Packaging requires 3 or 4 browser screenshots. Capture the presets in shots.json into screenshots/ and run again.');
  process.exitCode = 1;
} else {
  for (const image of images) cpSync(join(screenshots, image), join(output, 'screenshots', image));
  writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
}
