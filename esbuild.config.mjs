import {build} from 'esbuild';

/** Stub any package with an empty default export */
const stubPlugin = (packages) => ({
  name: 'stub',
  setup(build) {
    const filter = new RegExp(`^(${packages.join('|')})$`);
    build.onResolve({filter}, args => ({path: args.path, namespace: 'stub'}));
    build.onLoad({filter: /.*/, namespace: 'stub'}, () => ({
      contents: 'export default {}; export const initialize = () => {};',
      loader: 'js',
    }));
  },
});

await build({
  entryPoints: ['src/index.tsx'],
  bundle: true,
  platform: 'node',
  target: 'node18',
  format: 'esm',
  outfile: 'dist/bundle.mjs',
  jsx: 'automatic',
  jsxImportSource: 'react',
  banner: {
    // CJS deps inside ESM bundle need a real `require` for Node built-ins.
    // Use process.execPath as the base so it works even when loaded from a data: URL.
    js: `import { createRequire as __createRequire } from 'module'; const require = __createRequire(import.meta.url.startsWith('data:') ? new URL('file:///' + process.execPath.replace(/\\\\/g,'/')) : import.meta.url);`,
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  plugins: [stubPlugin(['react-devtools-core'])],
  logLevel: 'info',
});
