# P3-E3 Failure Diagnosis

Date: 2026-12-02
Baseline for this diagnosis: `bdb160371af5eda3319a3e7a16296ee42cd8b493`
Run: `p3-e3-b`
Status: technical failure; invalid B run; preserved and not rerun

This record is append-only evidence for the already archived E3 failure. The original A archive remains at `runs/p3-e2-a/`. The invalid B archive and its preserved failure evidence remain at `runs/p3-e3-b/`; neither run is rewritten or reclassified as a valid experiment.

## 1. Answers to the binding questions

### E2 and E3 launch parameters

The archived controller events establish the following observable facts:

| Run | Prepared workspace | Recorded session/context | Recorded task | CWD / exact spawn argument |
|---|---|---|---|---|
| E2 A | `/tmp/p3-e2-a.XH2IUo` | fresh `multi_agent_v1` session `01a23473-9f99-7ed1-80d4-4ec38149010f`; `fork_context=false`; no initial image attachments | initial prompt was the frozen shared `initial-prompt.md` | not retained in the archive; the event records a workspace field, but not an OS `cwd` or a complete tool-call payload |
| E3 B | `/tmp/p3-e3-b.jm3Ij0` | fresh `multi_agent_v1` session `01a23484-81b9-7c22-a228-8e3bc60a6947`; `fork_context=false`; no initial image attachments | `initialTask: frozen initial-prompt.md only` | not retained in the archive; the session event contains no workspace or cwd binding |

Therefore it is **confirmed** that E3 prepared a temporary workspace and launched a fresh session with `fork_context=false`, but it is **not available** to claim that the temporary workspace or a specific cwd was passed as a launch parameter. The E2 archive's `workspace` field is controller evidence, not proof that the tool accepted or enforced that field.

### `multi_agent_v1` tool definition

The actual available `multi_agent_v1__spawn_agent` definition accepts `agent_type`, `fork_context`, `items` or `message`, and optional `model`, `reasoning_effort`, and `service_tier`. It has no `workspace` and no `cwd` parameter. This is **confirmed** from the tool schema exposed in the controller environment.

### Was E3's temporary workspace passed to the Sub-agent?

No. This is **confirmed** by the combination of the schema and the E3 event record: `/tmp/p3-e3-b.jm3Ij0` appears in controller preflight, but not in the recorded session creation payload, and the tool has no field through which it could have been passed natively. The agent instead reported and wrote Turn 1 files under the existing A archive path.

### Why could the Sub-agent write under the A archive path?

**Confirmed:** the E3 session wrote the four reported files under:

`/home/howard/workspace/ai-engineering-talk/experiments/visual-design-explore/knowledge-guided/runs/p3-e2-a/output/`

The B workspace was therefore not an effective filesystem target. The run was stopped before PNG attachment, feedback, or Turn 2, and the files were preserved as failure evidence.

**Hypothesis:** because `multi_agent_v1` did not bind the prepared path, the session resolved its writable/default execution context through another path already available to the platform or task environment; that resolution selected the A archive path. The evidence does not distinguish among a default cwd, hidden platform context, path resolution from prior setup, or another execution-layer mapping. No one of these mechanisms is claimed as proven.

**Unverified:** the exact internal cwd, hidden context, filesystem mapping, and file-read/tool trace of the E3 session. The agent's completion message cannot establish any of them.

### Can correct use of the existing tool avoid this class of failure?

Not by native workspace/cwd configuration: the existing spawn schema cannot express either. A path explicitly written in the task can be a practical workaround, but it is not a binding or isolation guarantee. A one-time dummy-only probe demonstrated that an explicitly named absolute path could receive `pwd`, a unique sentinel, and a dummy output when the agent was instructed to use that path; this is **confirmed as a probe result**, not proof of a general workspace-binding feature or a sufficient formal A/B boundary.

The minimal reliable correction for this study is therefore to stop using `multi_agent_v1` for the design run and use two manually launched, top-level sessions whose workspace/cwd is selected and checked by the controller before the frozen prompt is sent. The manual pilot remains exploratory and inherits the existing limitations recorded in the protocol and execution gate.

## 2. Evidence boundaries

- E2 A is retained as the original valid archive; it is not rerun or modified.
- E3 B is retained as an invalid technical-failure archive; it is not converted into a result.
- No B Turn 2, valid B artifact, A/B comparison, score, or E4 activity is claimed.
- Exact model alias, reasoning setting, service setting, hidden context, raw usage, and complete wall-clock/tool evidence remain Unavailable or Unverified where the platform did not expose them.
- The diagnosis does not infer hidden reasoning or require the agent to write a retrospective method report.
