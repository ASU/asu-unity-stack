---
inclusion: manual
---

# Unity Stage — Adversarial Pipeline Steering

> **Scope:** This steering governs **Stage A** of the two-stage Unity → Webspark adversarial pipeline (`acp-orchestrator` → `acp-architect` → `acp-coder` → `acp-reviewer` → `acp-visual`). For everyday coding outside the full pipeline, follow root [`/AGENTS.md`](../../AGENTS.md) directly without creating `.pipeline/` artifacts.

## Flow (`acp-orchestrator`)

1. **INTAKE (Phase 0)** — Use the `jira-figma-intake` skill. A **component name is always required**; a Jira key, Figma URL, and/or screenshots in `.intake/` are optional. Produce `.pipeline/intake-brief.md` and confirm with the user.
2. **PLAN [HITL approval gate] (Phase 1)** — `acp-architect` uses `office-hours` (asks clarifying questions) + `architecture-lock` and MUST consult the shared ASU skills (`unity-components`, `asu-design-a11y`, `asu-brand`) and root `/AGENTS.md`. Writes `.pipeline/design-doc.md`. **Wait for explicit human approval.**
3. **IMPLEMENT (Phase 2)** — `acp-coder` uses `tdd-red-green` and follows `/AGENTS.md` + `unity-components` (TS-first in `unity-react-core`, tokens from `_custom-asu-variables.scss`, first-render HTML parity, Catharsis-safe JSDoc, GA preservation). Writes `.pipeline/impl-report.md`.
4. **REVIEW (Phase 3)** — `acp-reviewer` runs the 4-section review (`Spec Compliance`, `Adversarial Findings`, `QA Verification`, `Code Quality`) into `.pipeline/review-report.md`; then `acp-visual` checks visual fidelity against `.intake/` / Figma into `.pipeline/visual-report.md`. Loop `acp-coder` ↔ `acp-reviewer`/`acp-visual` (using `review-fix-loop`) up to 3 cycles.
5. **GATE + HANDOFF (Phase 4)** — Enforce `yarn build` (and `CI=true yarn build` / `yarn docs` for JSDoc validation), `run-story-tests` (interaction + a11y), HTML-parity, and `VISUAL_PASS`. Use `unity-handoff-out` to write `../handoff/<anchor>/{handoff.json,markup.html}` and validate with `.kiro/scripts/validate-handoff.sh`.
6. **RETAIN & DELIVER (Phase 5)** — Ephemeral `.pipeline/` reports are git-ignored. Archive them locally with `.kiro/scripts/archive-reports.sh --slug <slug> [--jira <KEY>] --stage unity` (require explicit user confirmation before posting external Jira REST comments/attachments), then present the final delivery summary.

## Environment

Start the component's Storybook on demand (`cd packages/<pkg> && yarn storybook`) before `run-story-tests` or visual capture. Shared Storybook MCP servers are defined in root `/.mcp.json` and `.kiro/settings/mcp.json` alongside optional Atlassian (read-only) and Figma Dev Mode (`127.0.0.1:3845`) servers.

## Stop Conditions (Hard Rules)

- Follow all repository rules and approval gates in [`/AGENTS.md`](../../AGENTS.md).
- **Stop at a local branch + Conventional Commits.** Never open a PR or push to `dev`/`master` autonomously.
- `acp-reviewer` and `acp-visual` are strictly read-only reviewers — they never modify source code; `acp-coder` applies fixes.
