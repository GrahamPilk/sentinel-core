---
name: sentinel-status
description: Keep a repo's STATUS.md current so the Sentinel HQ project can read every product's state. Use after merging a PR, finishing or starting a phase, hitting a blocker, or when asked for a project's status.
---

Every Sentinel repo has `STATUS.md` at its root. Sentinel HQ reads these straight from GitHub instead of status pages. Update it in the same PR as the change it describes.

## Format

```markdown
---
product: Sentinel Code
phase: 9 of 10, agent grid + project dashboard
state: building        # building | blocked | shipped | paused
next: Approve prefab agent roles
blocked_on: Graham to answer gate 5 (connector secrets)
updated: 2026-11-27
---

## Shipped

- Phase 8: Info DB (#10)

## In progress

- Phase 9: agent grid

## Decisions waiting on Graham

1. Approve the 9 prefab agent roles
```

## Rules

- The frontmatter is what HQ parses. Fill all six fields every time, and use `none` instead of leaving a field blank.
- `updated` is the date of this edit.
- Run the repo's formatter on `STATUS.md` before committing (Prettier wants a blank line under each heading).
- Keep the body under 40 lines: latest first, and drop shipped items older than the last 5.
- `blocked_on` names a person and the specific decision, so it can be answered without context.
