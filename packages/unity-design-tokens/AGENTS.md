# AGENTS.md — @asu/unity-design-tokens

Rules for AI coding agents working in this package. Background, the full token
contract, naming and pending Brand decisions are in [`README.md`](README.md);
repo-wide guidance is in the root [`AGENTS.md`](../../AGENTS.md).

## What this package is

- The UDS design tokens: W3C DTCG JSON in `tokens/*.json`, built with Style
  Dictionary (`style-dictionary.config.js`) into `css/tokens.css` (`--uds-*`)
  and `scss/_tokens.scss` (`$uds-*`).
- No runtime dependencies. Consumers: `@asu/unity-core` (Lit components, uses
  `tokens.css`) and `unity-bootstrap-theme` (uses `tokens.scss`).

## Rules

- Edit only `tokens/*.json` (and the config/scripts when the pipeline itself
  changes). `css/` and `scss/` are generated: never edit them by hand.
- After changing any token, run `yarn build:tokens` and commit the JSON and the
  regenerated `css/tokens.css` and `scss/_tokens.scss` together.
- Every token needs `$value`, `$type`, `$description` and, own or inherited,
  `com.asu.uds.status` and `com.asu.uds.tier`. `yarn tokens:validate` enforces
  this ([Token contract](README.md#token-contract)).
- Names follow the value, not a step index: `spacing.32` is 32px. Check
  [Naming conventions](README.md#naming-conventions) before adding or renaming a token; renaming breaks
  consumers.
- Do not change a value Brand has not confirmed. Pending decisions are listed in
  [Pending Brand](README.md#pending-brand).
- `tokens/figma/figma-variables.json` is a snapshot of the Brand Figma file, not
  a token source. Run `yarn tokens:check-figma` to see differences with Figma;
  the expected ones are listed in the README.
- Generated files must stay ASCII-only (a non-ASCII byte makes Sass add
  `@charset` to every consumer stylesheet).

## Commands

```bash
yarn build:tokens        # validate, then regenerate css/ and scss/
yarn tokens:validate     # token contract only
yarn tokens:check-figma  # diff against the Figma snapshot (--strict to fail)
yarn test                # vitest: contract, pipeline, generated outputs
```
