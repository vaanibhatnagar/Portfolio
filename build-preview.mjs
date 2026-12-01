// Builds preview/: a copy of the site you can open by double-clicking preview/index.html.
// No install, no server. (Claude rebuilds this; you don't need to run it.)
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
rmSync('preview', { recursive: true, force: true });
mkdirSync('preview', { recursive: true });
cpSync('public', 'preview', { recursive: true });
await esbuild.build({
  entryPoints: { main: 'src/main.tsx' }, bundle: true, outdir: 'preview', format: 'iife',
  jsx: 'automatic', minify: true, target: ['es2020'], define: { 'process.env.NODE_ENV': '"production"' },
});
const html = readFileSync('index.html', 'utf8').replace('<script type="module" src="./main.js"></script>', '<script defer src="./main.js"></script>');
writeFileSync('preview/index.html', html);
