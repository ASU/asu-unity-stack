# AGENTS.md — ASU Unity Design System

Canonical, tool-agnostic guidance for AI coding agents (Claude Code, GitHub Copilot, OpenAI Codex, and Kiro). This is the single source of truth for repository rules; it complements `README.md` and `CONTRIBUTING.md`.

## Project Overview

- **Lerna + Yarn Workspaces monorepo** containing ASU's design system packages.
- Node `24.13.1` / Yarn `4.17.0` (pinned via Volta). `dev` is the main branch.
- **Packages under `packages/`:**
  - `unity-react-core` — Foundational React component library (`src/components/`). **Check here first.**
  - `unity-bootstrap-theme` — Bootstrap 5 CSS/SCSS foundation (built with Vite, using separate `vite.config.js` for CSS and `vite.config.bundle.js` for JS). Source of brand tokens (`src/scss/_custom-asu-variables.scss`) and HTML-only stories (`stories/`). **Also check `stories/` if a component is not in `unity-react-core`.**
  - `shared` — Common hooks, services, prop types, and ESLint/Stylelint configs (`@asu/shared`).
  - `app-degree-pages`, `app-rfi`, `app-webdir-ui` — Application packages (`app-webdir-ui` starts its backend and Storybook together).
  - `component-events`, `component-news`, `component-header-footer` — Standalone component packages (`component-header-footer` uses `styled-components` and does **not** depend on `unity-bootstrap-theme`).
  - `static-site` — Unified documentation site build.

## Setup, Build, and Test Commands

```bash
# Auth: @asu packages publish to the GitHub Package Registry, not npm.
# Create .env.yarn with GITHUB_AUTH_TOKEN=... (see .env.yarn.example).
yarn install
yarn build                # Ordered build (unity-react-core first) + prebuild lint
yarn lint                 # ESLint + Stylelint across packages
yarn test                 # Unit tests (lerna run test)
yarn test:accessibility   # Playwright a11y tests
yarn test:e2e             # Jest + Puppeteer e2e
```

- **Build order matters:** `unity-react-core` must build before dependents; `yarn build` enforces this and runs lint in `prebuild`.
- **Docs build quirk:** Root `postbuild` runs `docs` (`jsdoc-to-markdown`) **only when `CI` is set** (e.g., `CI=true yarn build`).
- **Multi-format output:** React packages emit `.umd.js` (consumed by Webspark 2 CMS), `.es.js`, and `.cjs.js` to `dist/`.
- **Adding dependencies:** Always `cd packages/<pkg>` first, then run `yarn add <package>`.
- **Commits & CI (Jenkins):** Conventional commits (`yarn commit`) drive `semantic-release`. PRs to `dev` deploy Storybook previews to S3; merges to `dev` run build, audit, test, publish, GitHub Pages deploy (`unity.web.asu.edu`), and Playwright a11y checks. Never bypass git hooks (`--no-verify` or `SKIP_PUSH_HOOK`).

## Global Code & Component Conventions

- **TypeScript Migration (`unity-react-core`):** Always use TypeScript for new components in `unity-react-core`. If you must modify an existing `.js`/`.jsx` file in `unity-react-core`, **inform the user it should be migrated to TypeScript and ask for approval before converting it.**
- **Component Structure:** React components follow `ComponentName.jsx` (or `.tsx`), `ComponentName.stories.jsx`, `ComponentName.test.jsx`, and `init.js`.
- **JSDoc Types (Catharsis Gotcha):** Document all props with JSDoc comments (surfaced in Storybook & MCP). Because `jsdoc-to-markdown` uses the Catharsis parser, `@property`/`@param`/`@typedef` type expressions **must not** use TypeScript arrow syntax like `{(index: number) => void}` (causes `JSDOC_ERROR`). Always use `{function(number): void}` or a named `@callback` typedef.
- **Google Analytics:** Preserve `trackGAEvent` / `GaEventWrapper` (`window.dataLayer`) when modifying existing components.

## Mandatory `unity-react-core` Rules

When creating or modifying components in `packages/unity-react-core/**`:

1. **Design Tokens Only (`unity-bootstrap-theme`):**
   - Never hardcode hex colors, `rgb()`, spacing, typography, or breakpoints unless approved by the user.
   - Use Bootstrap 5 utility classes first, or SCSS variables from `packages/unity-bootstrap-theme/src/scss/_custom-asu-variables.scss` (`$uds-color-*`, `$asu-gray-*`, `$uds-size-spacing-*`, `$uds-font-*`, `$uds-breakpoint-*`). Co-locate SCSS with the component.
   - If a variable does not exist, add `// TODO: No variable found in _custom-asu-variables.scss — confirm with design.`
   - *Exception:* `component-header-footer` is standalone (`styled-components`, no theme).
2. **First-Render HTML Parity (Storybook HTML Addon):**
   - External consumers (including Webspark) copy static HTML from Storybook to use with CSS only (no React). Every component **must render its complete DOM structure on the first render**.
   - **Forbidden:** Deferring or hiding elements on mount via internal state (`{isOpen && <div/>}` starting `false`, returning `null` for visible UI, or `useEffect`-gated rendering).
   - **Required:** Render elements in the initial DOM and toggle interactive states via CSS classes (`<div className={`accordion-panel${isOpen ? " is-open" : ""}`}>`) or HTML attributes (`aria-hidden`, `hidden`, `data-*`). Keep animations CSS/SCSS-driven.
   - **Allowed Exception:** Prop-based conditional rendering (`{label && <span className="component-label">{label}</span>}`) is safe because static HTML consumers omitting that prop would omit the element too.

## Storybook MCP Workflow & Endpoints

Each component package runs a Storybook dev server exposing an MCP endpoint (`cd packages/<pkg> && yarn storybook`):

| Package | MCP Server Name | MCP Endpoint |
| :--- | :--- | :--- |
| `unity-bootstrap-theme` | `asu-unity-bootstrap-theme` | `http://localhost:9000/mcp` |
| `app-degree-pages` | `asu-app-degree-pages` | `http://localhost:9010/mcp` |
| `app-rfi` | `asu-app-rfi` | `http://localhost:9020/mcp` |
| `app-webdir-ui` | `asu-app-webdir-ui` | `http://localhost:9030/mcp` |
| `component-events` | `asu-component-events` | `http://localhost:9060/mcp` |
| `component-header-footer` | `asu-component-header-footer` | `http://localhost:9080/mcp` |
| `component-news` | `asu-component-news` | `http://localhost:9090/mcp` |
| `unity-react-core` | `asu-unity-react-core` | `http://localhost:9200/mcp` |

1. **Before building UI:** Call `list-all-documentation` and `get-documentation` on the relevant MCP server to discover and reuse existing components.
2. **After generating UI:** Call `get-storybook-story-instructions`, write stories, and run `run-story-tests` (interaction + a11y) and `preview-stories`.

## Skills

Reusable, tool-agnostic **skills** live in [`.agents/skills/`](.agents/skills/) (following the `asufactory` convention). Each skill directory contains a `SKILL.md` (YAML frontmatter with `name` and `description`, plus Markdown instructions) and optional `references/`, `scripts/`, or `assets/` folders.

- **Single source of truth:** `.agents/skills/` is the canonical edit location for shared skills (`unity-components`, `asu-brand`, `asu-design-a11y`, `code-quality`, `tdd-red-green`, `qa-verification`, `office-hours`).
- **How tools discover them:**
  - **OpenAI Codex & GitHub Copilot:** Discover `.agents/skills/` natively.
  - **Claude Code:** Discovers shared skills via the `.claude/skills` symlink pointing to `.agents/skills/`.
  - **Kiro:** Discovers shared skills via per-skill symlinks inside `.kiro/skills/` pointing back to `.agents/skills/`. Pipeline-only Stage A skills (`adversarial-coding-pipeline`, `jira-figma-intake`, `architecture-lock`, `spec-compliance`, `adversarial-review`, `review-fix-loop`, `visual-diff`, `unity-handoff-out`) remain directly in `.kiro/skills/`.

## Agents & Maintaining the AI Setup

This repository follows the single-source-of-truth pattern established in `asufactory` (Webspark), adapted for the four supported tools in `asu-unity-stack` (**Claude Code**, **GitHub Copilot**, **OpenAI Codex**, and **Kiro**):

| What you want to edit | Canonical Edit Location (Source of Truth) | Tool Adapters / Discovery |
| :--- | :--- | :--- |
| **Repository rules, build quirks & Unity React Core policy** | [`/AGENTS.md`](AGENTS.md) | • **Codex & Kiro:** Read `/AGENTS.md` natively.<br>• **Claude Code:** Loaded via `@AGENTS.md` in [`/CLAUDE.md`](CLAUDE.md).<br>• **GitHub Copilot:** Summarized/linked via [`.github/copilot-instructions.md`](.github/copilot-instructions.md) and scoped [`.github/instructions/unity-react-core.instructions.md`](.github/instructions/unity-react-core.instructions.md). |
| **Shared reusable skills** (`unity-components`, `asu-brand`, `asu-design-a11y`, `code-quality`, `tdd-red-green`, `qa-verification`, `office-hours`) | [`.agents/skills/<skill-id>/SKILL.md`](.agents/skills/) | • **Codex & Copilot:** Discover `.agents/skills/` natively.<br>• **Claude Code:** Discovers via `.claude/skills` symlink.<br>• **Kiro:** Discovers via per-skill symlinks in `.kiro/skills/<skill-id>`. |
| **Kiro Stage A pipeline skills** (`adversarial-coding-pipeline`, `jira-figma-intake`, `architecture-lock`, `spec-compliance`, `adversarial-review`, `review-fix-loop`, `visual-diff`, `unity-handoff-out`) | [`.kiro/skills/<skill-id>/SKILL.md`](.kiro/skills/) | • **Kiro-only:** Used by the Stage A Unity-to-Webspark pipeline. |
| **Shared `unity-reviewer` agent** | [`.claude/agents/unity-reviewer.md`](.claude/agents/unity-reviewer.md) | • **Claude Code:** Discovers `.claude/agents/` natively.<br>• **Copilot:** Discovers `.claude/agents/` or `.github/agents/unity-reviewer.agent.md` symlink. |
| **Kiro Stage A pipeline agents & steering** (`acp-orchestrator`, `acp-architect`, `acp-coder`, `acp-reviewer`, `acp-visual`) | [`.kiro/steering/unity-pipeline.md`](.kiro/steering/unity-pipeline.md), [`.kiro/agents/`](.kiro/agents/) | • **Kiro-only:** Stage A adversarial coding workflow. |
| **Shared Storybook MCP servers** (8 package endpoints) | [`/.mcp.json`](.mcp.json) | • **Claude Code & Copilot:** Read `/.mcp.json` (and `.vscode/mcp.json` for VS Code Local harness).<br>• **Kiro:** Defined in [`.kiro/settings/mcp.json`](.kiro/settings/mcp.json) alongside optional Jira (`${VAR}`) and Figma MCP servers. |

### How to Verify Changes Across Supported Tools

1. **Preflight & Link Check:**
   - Run `.kiro/scripts/preflight.sh unity` to verify required local CLI tools, `.env.yarn` package auth, and JSON validity (optional Jira/Figma tokens emit `WARN` and do not block local work).
   - Verify symlinks resolve cleanly: `ls -la .claude/skills .kiro/skills .github/agents`.
2. **Claude Code (CLI / VS Code):**
   - Run `/memory` (or ask *"What are the mandatory unity-react-core HTML parity rules?"*) to confirm `CLAUDE.md` imports `AGENTS.md`, and check that shared skills from `.claude/skills/` and `unity-reviewer` in `.claude/agents/` appear.
3. **GitHub Copilot (VS Code):**
   - In Copilot Chat, verify `/skills` or agent references show the shared skills from `.agents/skills/` (without duplicate `.github/skills/` entries) and `@unity-reviewer`. Open a file under `packages/unity-react-core/` to confirm scoped instruction loading.
4. **OpenAI Codex (CLI / IDE):**
   - Launch Codex from the repo root and verify `AGENTS.md` and `.agents/skills/` are discovered in trusted project mode.
5. **Kiro (IDE / CLI):**
   - Verify `.kiro/skills/` symlinks resolve and custom agents (`acp-orchestrator`, `acp-architect`, `acp-coder`, `acp-reviewer`, `acp-visual`) load their skills and prompt references.

## Further Reading

- [`README.md`](README.md) & [`CONTRIBUTING.md`](CONTRIBUTING.md) — Human project and contribution docs.
- [`.github/copilot-instructions.md`](.github/copilot-instructions.md) — GitHub Copilot adapter pointing to this file.
- [`.github/instructions/unity-react-core.instructions.md`](.github/instructions/unity-react-core.instructions.md) — Scoped Copilot adapter and HTML-parity code examples.
- [`.kiro/README.md`](.kiro/README.md) — Kiro Stage A adversarial coding pipeline.
