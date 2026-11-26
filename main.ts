const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const message = `fix: stopped spawning subagents to find the bug; there are now 8 of me and we're all blaming each other`;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${message}\n`, 'utf8');
