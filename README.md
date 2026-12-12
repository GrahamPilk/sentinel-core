# sentinel-core

The source of truth for every Sentinel project, packaged as a Claude Code plugin called `sentinel`.

| Skill | What it holds |
|---|---|
| `sentinel-brand` | naming, lineup, logo, colors, type, UI/UX rules, voice |
| `nyx-persona` | Nyx's personality, permissions, look, animation and voice |
| `sentinel-glossary` | `CONTEXT.md`, the canonical terms |
| `sentinel-stack` | shared tech stack and repo layout |
| `sentinel-data-pool` | how products share data, and what Nyx may read |
| `sentinel-status` | the `STATUS.md` format every repo keeps |
| `sentinel-launch` | social handles, channel voice, launch checklist |

Logo files (SVG, app icons, favicon) live in [`brand/logo/`](brand/logo/README.md).

## Install in every project

**1. In each repo (best: works on desktop, CLI and cloud sessions, with nothing to remember).**
Copy `templates/settings.json` to `.claude/settings.json` in the repo (merge it if one exists) and commit it. Anyone opening the repo in Claude Code is offered the plugin automatically.

**2. On your own machine, once.**
In Claude Code run:

```
/plugin marketplace add GrahamPilk/sentinel-core
/plugin install sentinel@sentinel-core
```

**Updating.** Edit skills here, bump `version` in `.claude-plugin/plugin.json`, and push. Then run `/plugin marketplace update sentinel-core` (or restart) in each project. Product repos never copy these files, so there's only one place to change.

## Rules

- Change brand, Nyx or terms here first. Product repos follow.
- Open decisions stay marked as open until Graham settles them.
