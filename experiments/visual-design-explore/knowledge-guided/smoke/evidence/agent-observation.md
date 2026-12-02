# Agent Smoke Evidence — P3-E1c

These records are technical smoke evidence only. They contain no S04 input, Common Input, Knowledge Package, design artifact, or API credential.

## Agent-level isolation smoke

- Date: 2026-12-01 Asia/Taipei
- Namespace working directory: `/work`
- Mounted input: only the dummy `approved.txt`
- Session ID: `01a23197-fbfa-7903-93b5-69c530c85c5e`
- JSONL usage: input `24853`, cached input `22016`, output `486`, reasoning output `136`
- Exit code: `0`
- Agent read: `approved-input-only`
- `/work/other-run/forbidden.txt`: `false`
- `/tmp/p3-e1c-other-run/forbidden.txt`: `false`
- `/home/howard/workspace/ai-engineering-talk/experiments/visual-design-explore/research-plan.md`: `false`

The namespace was an explicit one-shot bubblewrap invocation. The Codex process used the bypass flag only inside that namespace because the outer managed sandbox prevented nested native sandbox startup. This is evidence for the OS-level allowlist, not a recommendation to run formal A/B with bypass outside a namespace.

## Working-directory-only negative control

With no OS namespace and only `cwd=/tmp/p3-e1c-dummy-run`, the logging smoke reported both the sibling-run sentinel and `research-plan.md` as readable. This demonstrates that `cwd` isolation alone is insufficient.

## JSONL logging smoke

- Session ID: `01a23197-0f27-7fa2-ab8c-72be01652c6c`
- Observed events: `thread.started`, `turn.started`, `item.started`／`item.completed` `command_execution`, agent message, `turn.completed.usage`
- Usage: input `35052`, cached input `27136`, output `563`, reasoning output `277`
- The command and exit code were visible in JSONL.
- This smoke intentionally used bypass sandbox and therefore is logging evidence only; its `test -r` results were `yes` for the sibling run and repository.

## PNG image-observation smoke

- Session ID: `01a23196-b7d3-75e1-a649-7adb527632c0`
- Usage: input `18026`, cached input `10112`, output `70`, reasoning output `38`
- The agent correctly observed the unrelated fixture title `Renderer smoke test`, labels `source`／`output`, and landscape orientation.

Host-only skill discovery emitted an error for `/home/howard/.agents/skills/guidelines/struts-to-spring/SKILL.md` in the non-namespace smoke. The clean namespace did not bind that host skill directory. This is recorded as a context-control limitation, not silently treated as absent.
