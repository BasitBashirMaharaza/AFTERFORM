import { cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = path.resolve(root, 'dist');
// Only this fixed, generated output directory may be cleared.
if (output !== path.join(root, 'dist')) throw new Error('Unexpected build output directory');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const runtime = new Set(['theme.css','theme.js','winter.js','index.html', 'site.css', 'edition.css', 'site.js', 'edition.js', 'sequence.js', 'media.js']);
const mediaExtensions = new Set(['.svg', '.woff2', '.jpg', '.jpeg', '.png', '.webp', '.mp4', '.txt']);
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && (runtime.has(entry.name) || mediaExtensions.has(path.extname(entry.name)))) {
    await cp(path.join(root, entry.name), path.join(output, entry.name));
  }
}
for (const directory of ['card', 'tools', 'visions', 'generated']) {
  await cp(path.join(root, directory), path.join(output, directory), { recursive: true });
}
for (const required of ['index.html', 'generated/services.js', 'generated/services.css', 'tools/index.html', 'card/index.html', 'visions/lake.webp', 'Afterform-Launch.mp4']) {
  if (!(await stat(path.join(output, required))).isFile()) throw new Error(`Missing deployment file: ${required}`);
}
console.log('Complete static website packaged in dist/');
