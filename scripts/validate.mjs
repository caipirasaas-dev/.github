import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const requiredFiles = [
  'profile/README.md',
  'README.md',
  'assets/header-banner.svg',
  'assets/terminal.svg',
  'assets/workflow-pipeline.svg',
  'package.json',
  '.github/workflows/ci.yml',
];

console.log('🔍 Validating repository integrity...');

let errors = 0;

for (const file of requiredFiles) {
  const fullPath = resolve(rootDir, file);
  if (!existsSync(fullPath)) {
    console.error(`❌ Missing file: ${file}`);
    errors++;
  } else {
    console.log(`✓ Found: ${file}`);
  }
}

// Check if SVGs are valid XML/SVG
const svgFiles = [
  'assets/header-banner.svg',
  'assets/terminal.svg',
  'assets/workflow-pipeline.svg',
];

for (const svg of svgFiles) {
  const content = readFileSync(resolve(rootDir, svg), 'utf-8');
  if (!content.includes('<svg') || !content.includes('</svg>')) {
    console.error(`❌ Invalid SVG file: ${svg}`);
    errors++;
  } else {
    console.log(`✓ Valid SVG syntax: ${svg}`);
  }
}

// Verify sync between root and profile
const profileReadme = readFileSync(resolve(rootDir, 'profile/README.md'), 'utf-8');
const rootReadme = readFileSync(resolve(rootDir, 'README.md'), 'utf-8');

if (profileReadme !== rootReadme) {
  console.error('❌ Desync detected between profile/README.md and README.md');
  errors++;
} else {
  console.log('✓ profile/README.md and README.md are perfectly in sync');
}

if (errors > 0) {
  console.error(`\n❌ Validation failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('\n✨ All checks passed successfully!');
}
