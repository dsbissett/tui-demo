/**
 * Build script: TypeScript → ESM bundle → CJS SEA wrapper → Windows .exe
 *
 * Approach:
 *   1. esbuild bundles the TypeScript source to a single ESM file (dist/bundle.mjs)
 *   2. make-sea-entry.mjs wraps it in a CJS shim that dynamic-imports the ESM
 *      via a data: URL — necessary because Node.js SEA only supports CJS entry points
 *   3. Node.js SEA creates a binary blob (dist/sea-prep.blob) from the CJS shim
 *   4. The node.exe binary is copied and the blob is injected with postject
 *   5. All intermediate build artifacts are removed, leaving only tui-demo.exe
 */
import {spawnSync} from 'child_process';
import {mkdirSync, rmSync, statSync} from 'fs';
import {join, dirname} from 'path';
import {fileURLToPath} from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = join(__dirname, 'dist');
const exe  = join(dist, 'tui-demo.exe');
const blob = join(dist, 'sea-prep.blob');

const INTERMEDIATES = [
  join(dist, 'bundle.mjs'),
  join(dist, 'sea-entry.cjs'),
  blob,
];

const run = (cmd) => {
  console.log(`\n$ ${cmd}`);
  const result = spawnSync(cmd, {shell: true, stdio: 'inherit'});
  if (result.status !== 0) {
    console.error(`\nFailed: ${cmd}`);
    process.exit(result.status ?? 1);
  }
};

const cleanIntermediate = () => {
  for (const f of INTERMEDIATES) {
    try { rmSync(f); } catch {}
  }
};

// Ensure dist exists
mkdirSync(dist, {recursive: true});

// 1. Bundle TypeScript → ESM
run('node esbuild.config.mjs');

// 2. Generate CJS SEA entry wrapper (embeds ESM as base64 data URL)
run('node make-sea-entry.mjs');

// 3. Create SEA blob
run('node --experimental-sea-config sea-config.json');

// 4. Copy the Node.js binary via PowerShell — more reliable on Windows
//    because Defender may EBUSY/EPERM Node.js fs calls on exe files.
const nodePath = process.execPath;
console.log(`\nCopying node binary: ${nodePath} → ${exe}`);
run(`powershell -NoProfile -Command "Copy-Item -Force '${nodePath}' '${exe}'"`);

// 5. Inject the blob into the executable
run(
  `npx postject "${exe}" NODE_SEA_BLOB "${blob}" ` +
  `--sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2 --overwrite`
);

// 6. Remove intermediate artifacts
cleanIntermediate();

const size = (statSync(exe).size / 1_048_576).toFixed(1);
console.log(`\n✓ Build complete → dist/tui-demo.exe  (${size} MB)`);
