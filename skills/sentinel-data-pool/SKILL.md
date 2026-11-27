---
name: sentinel-data-pool
description: How Sentinel products write to and read from the shared Data Pool, and what each product and Nyx may see. Use when storing user data, adding an event, reading another product's data, or building a Nyx feature that spans products.
---

The **Data Pool** is the private store every Sentinel product writes to, under one Sentinel Account. It's what lets Nyx connect "shipped till 3am" with "skipped legs".

Status: principles are settled, the event format is not. Propose the format as an ADR in `sentinel-core` before the second product writes to the pool. Until then, Sentinel Code's own database is pool v0.

## Principles

1. **One account, one pool.** Every product writes under the same Sentinel Account ID.
2. **Events, not copies.** Products append timestamped events ("agent run finished", "set logged", "slept 6h10m"). A product's internal tables stay its own.
3. **Least access.** Each product reads only the event types it declares it needs. Nyx reads across every product the user has enabled, and nothing from products they haven't.
4. **The user owns it.** Users can export everything and delete everything, per product or all at once.
5. **No secrets in the pool.** Tokens, keys and credentials never become events.

## Event shape (draft, to be confirmed by ADR)

| Field | Meaning |
|---|---|
| `id` | unique event ID |
| `account_id` | the Sentinel Account |
| `product` | which product wrote it (`code`, `lift`, …) |
| `type` | dotted name, e.g. `code.agent_run.finished` |
| `at` | when it happened (UTC) |
| `data` | small JSON payload for that type |
| `version` | schema version of that type |
