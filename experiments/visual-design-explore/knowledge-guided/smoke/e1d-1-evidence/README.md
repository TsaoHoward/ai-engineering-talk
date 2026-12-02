# P3-E1d-1 smoke evidence

This directory contains the bounded dummy smoke evidence for the blocked execution gate.

- `agent-before.svg` was created by the fresh Codex session. It is the only Agent-created design artifact; there is no `after.svg` because the Agent-native renderer never produced a PNG for observation.
- `renderer-direct-diagnostic.png` and `.json` were produced by a direct outer-namespace renderer diagnostic. They prove renderer capability only and are not Agent image-observation evidence.
- The `turn-*.jsonl` files preserve the fresh-session command events, renderer failures, read-only resume result, and compatibility retry.
- The evidence contains no S04 artifact, Common Input, Knowledge Package, auth file, Codex SQLite, or host session database.

The exact run, isolation findings, checksums, and gate decision are documented in [`../../execution-gate.md`](../../execution-gate.md).
