import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
// The --uds-* custom properties unity-core components may use.
const TOKENS_CSS = createRequire(import.meta.url).resolve('@asu/unity-design-tokens/tokens.css');

function files(dir, exts) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p, exts);
    return exts.some((e) => name.endsWith(e)) ? [p] : [];
  });
}

describe('consumers', () => {
  let declared;
  beforeAll(() => {
    const css = readFileSync(TOKENS_CSS, 'utf8');
    declared = new Set(css.match(/--uds-[a-z0-9-]+(?=:)/g));
  });

  it('every consumed --uds-* var is defined', () => {
    const sources = [
      ...files(join(ROOT, 'src'), ['.ts', '.css']),
      ...files(join(ROOT, 'examples'), ['.html']),
      ...files(join(ROOT, '.storybook'), ['.ts']),
    ];
    const missing = [];
    for (const file of sources) {
      const text = readFileSync(file, 'utf8');
      for (const [, name] of text.matchAll(/var\(\s*(--uds-[a-z0-9-]+)/g)) {
        if (!declared.has(name)) missing.push(`${relative(ROOT, file)}: ${name}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('dead prototype files are gone', () => {
    for (const f of ['tailwind.config.ts', 'src/global/tailwind.css', '.storybook/framework-snippets.ts', 'src/core/tokens.ts', 'src/components/button/uds-button.tokens.css']) {
      expect(existsSync(join(ROOT, f))).toBe(false);
    }
  });
});
