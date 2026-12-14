# ASU Unity Design System — GitHub Copilot Instructions

> **Single Source of Truth:** Repository architecture, build/test commands, Storybook MCP endpoints, and coding conventions are canonically maintained in [`/AGENTS.md`](../AGENTS.md). Edit `/AGENTS.md` directly rather than duplicating rules here.

## Mandatory Summary for Copilot Consumers (Chat, Agent & Code Review)

Always read and enforce the canonical rules in [`/AGENTS.md`](../AGENTS.md) and scoped rules in [`.github/instructions/unity-react-core.instructions.md`](instructions/unity-react-core.instructions.md):

1. **Build Order & Dependencies:** `unity-react-core` builds before dependents (`yarn build`). Always `cd packages/<pkg>` before running `yarn add`.
2. **TypeScript Migration (`unity-react-core`):** Prefer TypeScript for new components. When editing an existing `.js`/`.jsx` file in `unity-react-core`, **ask the user for approval** before converting it to TypeScript.
3. **JSDoc Catharsis Syntax:** Use `{function(arg): ReturnType}` or `@callback` in JSDoc type tags—never TypeScript arrow functions `(arg) => void`, which break `jsdoc-to-markdown`.
4. **Design Tokens (`unity-bootstrap-theme`):** Never hardcode hex/RGB colors or spacing. Use Bootstrap 5 utility classes or SCSS variables from `packages/unity-bootstrap-theme/src/scss/_custom-asu-variables.scss` (Exception: `component-header-footer` uses `styled-components`).
5. **First-Render HTML Parity (`unity-react-core`):** Every component must render its complete DOM structure on initial mount for the Storybook HTML addon. Use CSS class toggling (`is-open`) or HTML attributes (`hidden`, `aria-hidden`) for interactive states—never `{isOpen && <div/>}` gated on internal state. Prop-based conditionals (`{label && <span>}`) are allowed.
6. **Google Analytics & Storybook MCP:** Preserve `trackGAEvent` / `GaEventWrapper` (`window.dataLayer`). Discover components via Storybook MCP (`list-all-documentation`, `get-documentation`) and validate with `run-story-tests`.
