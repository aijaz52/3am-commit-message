const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const message = `fix(auth): stop granting admin as an apology`;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${message}\n`, 'utf8');
