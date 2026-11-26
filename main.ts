const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const message = `fix: memory leak was 47 copies of me saying 'one last quick fix'; kept the one that had started swearing`;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${message}\n`, 'utf8');
