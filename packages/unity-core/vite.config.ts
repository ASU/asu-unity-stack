import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readdirSync, statSync, copyFileSync, mkdirSync } from 'fs';
import type { Plugin } from 'vite';

// Ship base.css in dist/ so the ./base.css export resolves for consumers.
// The token stylesheets (tokens.css / tokens.scss) come from
// @asu/unity-design-tokens, not from this package.
const STYLE_ASSETS: Record<string, string> = {
  'src/global/base.css': 'base.css',
};

function copyStyleAssets(): Plugin {
  return {
    name: 'uds-copy-style-assets',
    apply: 'build',
    closeBundle() {
      const outDir = resolve(__dirname, 'dist');
      mkdirSync(outDir, { recursive: true });
      for (const [from, to] of Object.entries(STYLE_ASSETS)) {
        copyFileSync(resolve(__dirname, from), resolve(outDir, to));
      }
    },
  };
}

// Auto-discover component entry points: src/components/*/uds-*.ts
function getComponentEntries() {
  const componentsDir = resolve(__dirname, 'src/components');
  const entries: Record<string, string> = {};

  try {
    const dirs = readdirSync(componentsDir);
    for (const dir of dirs) {
      const dirPath = resolve(componentsDir, dir);
      if (!statSync(dirPath).isDirectory()) continue;

      const files = readdirSync(dirPath);
      for (const file of files) {
        if (file.startsWith('uds-') && file.endsWith('.ts') && !file.includes('.stories.') && !file.includes('.test.')) {
          const name = file.replace('.ts', '');
          entries[name] = resolve(dirPath, file);
        }
      }
    }
  } catch {
    // components dir may not exist yet
  }

  return entries;
}

const componentEntries = getComponentEntries();

export default defineConfig({
  plugins: [copyStyleAssets()],
  test: {
    // tests/ holds Playwright e2e specs (run via `yarn test:e2e`);
    // vitest must not pick them up.
    exclude: ['tests/**', 'node_modules/**', 'dist/**'],
    passWithNoTests: true,
  },
  build: {
    lib: {
      entry: {
        'unity-core': resolve(__dirname, 'src/index.ts'),
        ...componentEntries,
      },
      formats: ['es'],
    },
    outDir: 'dist',
    rollupOptions: {
      output: {
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === 'unity-core') {
            return 'unity-core.js';
          }
          return `components/${chunkInfo.name}.js`;
        },
        chunkFileNames: 'shared/[name]-[hash].js',
      },
    },
    emptyOutDir: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
});
