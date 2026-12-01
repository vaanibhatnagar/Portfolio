// Build: node build.mjs        → dist/ (static files, deploy anywhere)
// Dev:   node build.mjs --serve → http://localhost:5173 with rebuild on save
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const serve = process.argv.includes('--serve');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });
cpSync('index.html', 'dist/index.html');

const options = {
  entryPoints: { main: 'src/main.tsx' },
  bundle: true,
  outdir: 'dist',
  format: 'esm',
  jsx: 'automatic',
  minify: !serve,
  sourcemap: serve,
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': serve ? '"development"' : '"production"' },
  logLevel: 'info',
};

if (serve) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'dist', port: 5173 });
  console.log(`dev server: http://localhost:${port}`);
} else {
  await esbuild.build(options);
}
