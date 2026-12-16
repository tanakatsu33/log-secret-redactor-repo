import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir).find(name => name.endsWith('.in'));
const bytes = readFileSync(`${inputDir}/${name}`);
const original = bytes.toString('utf8');
let text = original;
const hasKeyTrigger = text.includes('_');
const hasEmailTrigger = text.includes('@');

if (hasKeyTrigger) text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (hasEmailTrigger) text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
if (text.length >= 16 && /\d/.test(text)) {
  text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
}

writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`,
  text === original ? bytes : text);
