---
name: sentinel-stack
description: The shared tech stack and repo layout for every Sentinel repo. Use when starting a repo, adding a dependency, choosing a library or framework, or structuring folders, scripts and CI.
---

Every Sentinel repo uses the same stack and layout, so moving between them costs nothing for Graham or for agents. Diverge only with an ADR that says why.

## Stack

| Layer | Choice |
|---|---|
| Language | TypeScript, `strict: true`, everywhere |
| Packages | pnpm workspaces, Node 22 LTS |
| Desktop | Tauri 2 (Sentinel Code) |
| iOS | Expo (React Native + TypeScript); builds go through EAS because Graham develops on Windows |
| Web | Next.js (App Router), self-hosted on a VPS behind Cloudflare |
| API | Fastify |
| Database | Drizzle ORM. SQLite or Postgres per product |
| Waitlist and lightweight hosted data | Supabase |
| Character animation | Rive |
| Voice | ElevenLabs |
| CI | GitHub Actions: typecheck, lint, test on every PR |
| Shared look | the tokens package from `sentinel-core` (see `sentinel-brand`) |

## Repo layout

```
apps/          one folder per runnable thing (desktop, server, mobile, web)
packages/      shared code: ui, tokens, pool-client, config
docs/adr/      decisions, numbered 0001-short-title.md
STATUS.md      current state (see sentinel-status)
.claude/settings.json   enables the sentinel plugin
```

## Rules

- Scripts run on Windows and Linux: use Node scripts or cross-platform packages instead of bash-only commands.
- Colors, spacing and type come from tokens. A test fails the build on raw hex in UI code. Sentinel Code already does this.
- Secrets live in the OS keychain or env files that are gitignored, and never appear in logs or agent context.
- Writes to the Data Pool go through the shared pool client (see `sentinel-data-pool`).
- Record any hard-to-reverse choice as an ADR in `docs/adr/`.
