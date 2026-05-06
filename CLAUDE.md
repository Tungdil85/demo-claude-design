# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

This is a **Claude Code harness for Angular projects, not an Angular app yet**. The root contains no `package.json`, `angular.json`, or `src/` — those land here once an app is bootstrapped into this directory via the `angular-new-app` skill (see [README.md](README.md) for the bootstrap flow).

Until an app is created, build/test/lint commands do not exist. Do **not** invent or guess them. After bootstrap, default to `npx ng …` (Angular CLI) for all build, generate, and test operations.

## Architecture rules (loaded automatically)

Frontend standards live in [.claude/rules/frontend-guidelines.md](.claude/rules/frontend-guidelines.md) and are imported into context via the `@` import below. They define:

- Strict layer hierarchy: `pages → features → shared → core` (no inverse imports, no cross-feature imports)
- Per-feature 3-file split: `*.gateway.ts` (sole `HttpClient` site) → `*.mapper.ts` (DTO ↔ Model) → `*.service.ts` (orchestration)
- Public façade via `index.ts` — gateways, mappers, and DTOs stay internal
- Path aliases: `@core/*`, `@shared/*`, `@features/*`
- Mobile (Capacitor), UX/UI, and accessibility conventions

These rules are enforced by an `eslint.config.mjs` (created by the bootstrap step). Run `npx eslint src/` to verify boundaries before considering a change complete.

@.claude/rules/frontend-guidelines.md

## Tooling preferences

- **Angular CLI MCP server** (`angular-cli` in [.mcp.json](.mcp.json)) exposes `mcp__angular-cli__*` tools (`list_projects`, `get_best_practices`, `search_documentation`, …). Prefer these over raw `Bash` for project discovery and best-practice lookups. The server requires approval on first launch.
- **Skills** in [.claude/skills/](.claude/skills/) are symlinks to `.agents/skills/` (locked via [skills-lock.json](skills-lock.json)):
  - `angular-new-app` — bootstrap a new Angular app into this template
  - `angular-developer` — code generation and architectural guidance (signals, forms, DI, routing, SSR, tests)

  Invoke them by intent ("create a new app", "generate a component") rather than guessing names.

## Conventions

- All written guidance and most existing docs are in **French** — match that tone in user-facing output and code comments when working in this repo.
- Don't add an `eslint.config.mjs`, `tsconfig.json`, or other Angular config files manually — let the `angular-new-app` skill (or `npx ng new`) generate them so they stay aligned with the current Angular version.
