/**
 * Wraps the ESM bundle in a CJS file that dynamic-imports it via a data URL.
 * This lets Node.js SEA (which is CJS-only) run an ESM+TLA bundle.
 */
import {readFileSync, writeFileSync} from 'fs';

const bundle = readFileSync('dist/bundle.mjs', 'utf8');
const b64 = Buffer.from(bundle).toString('base64');

const wrapper = `
// Auto-generated CJS SEA entry — do not edit
(async () => {
  const code = Buffer.from(${JSON.stringify(b64)}, 'base64').toString('utf8');
  const url = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  await import(url);
})().catch(e => { console.error(e); process.exit(1); });
`;

writeFileSync('dist/sea-entry.cjs', wrapper);
console.log('Wrote dist/sea-entry.cjs (' + Math.round(wrapper.length / 1024) + ' KB)');
