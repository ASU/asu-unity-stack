import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import fg from 'fast-glob';
import config from '../../style-dictionary.config.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SCSS = readFileSync(join(ROOT, 'src/global/generated/_tokens.scss'), 'utf8');
const CSS = readFileSync(join(ROOT, 'src/global/tokens.css'), 'utf8');

// Consumers (unity-bootstrap-theme) @import the generated SCSS, so it must compile.
describe('committed generated outputs', () => {
  it('_tokens.scss compiles with sass', () => {
    expect(() => sass.compileString(SCSS)).not.toThrow();
  });

  // A non-ASCII byte makes Sass prepend @charset to every consumer stylesheet.
  it('_tokens.scss is ASCII-only', () => {
    expect(SCSS).not.toMatch(/[^\x00-\x7F]/);
  });

  it('no token comes from a non-token file (JSON Schema $defs)', () => {
    expect(SCSS).not.toMatch(/\$uds-\$|\[object Object\]/);
    expect(CSS).not.toMatch(/--uds-\$|\[object Object\]/);
  });
});

// tokens/figma/ holds the Figma export used by tokens:check-figma; it is not a token source.
describe('style-dictionary source', () => {
  it('reads only the token files, not the schema or the Figma snapshot', () => {
    const files = fg.sync(config.source, { cwd: ROOT });
    expect(files.length).toBeGreaterThan(0);
    expect(files.filter((f) => f.includes('figma/') || f.includes('schema'))).toEqual([]);
  });
});
