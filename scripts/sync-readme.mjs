import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const profileReadme = resolve(rootDir, 'profile/README.md');
const rootReadme = resolve(rootDir, 'README.md');

if (!existsSync(profileReadme)) {
  console.error('Error: profile/README.md does not exist. Run npm run build first.');
  process.exit(1);
}

const content = readFileSync(profileReadme, 'utf-8');
writeFileSync(rootReadme, content, 'utf-8');

console.log('✓ Successfully synced profile/README.md -> README.md');
