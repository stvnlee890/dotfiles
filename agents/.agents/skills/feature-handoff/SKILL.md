---
name: feature-handoff
description: Write a concise feature handoff or use it to reconstruct state in a fresh human-led Pi session.
disable-model-invocation: true
---

# Hand off or resume a feature

Use one explicit action: `write` or `resume`. Run this skill in the intended feature worktree and locate its root with `git rev-parse --show-toplevel`. If there is no checkout, stop and ask the user to open the intended worktree. Use a single `.scratch/handoff.md` relative to that root. No feature argument is needed. Read the [handoff format](references/handoff.md).

- `/skill:feature-handoff write` — Verify and save a concise snapshot, replacing the previous snapshot for this worktree. If `.scratch/task-ref` exists, use it to identify the canonical task. From the worktree root, verify that `git check-ignore -- .scratch/handoff.md` succeeds and `git ls-files -- .scratch/handoff.md` returns no paths. If either check fails, stop and ask the user how to keep the snapshot local. Do not write through symlinks. Report the path and tell the user: “In this worktree, start a fresh session with `/new`, then run `/skill:feature-handoff resume`.” Do not start the session yourself.
- `/skill:feature-handoff resume` — Read `.scratch/handoff.md` first. If it is missing, report that and stop. Do not load the previous conversation or invoke the planning or implementation skill as part of resuming. Compare the current Git worktree root with the one recorded in the handoff. If they differ, report the mismatch and stop.
- Verify the current state in the intended worktree. Use `.scratch/task-ref` to locate the canonical task when the pointer exists; resolve its path from the canonical repository root, not the worktree. If it points to a different task than the handoff records, report the mismatch and stop. If there is no pointer, use the task link in the handoff, if any. Open only the task list, spec (if any), or code sections needed for the check. If `HEAD`, files, or slice status have changed, report what changed and use the verified current state to propose the next bounded step. Compare recorded fingerprints for important dirty files. A matching dirty-path list alone does not prove contents are unchanged. Stop before editing; a handoff is context, not authorization.

Use this skill to start a fresh Pi conversation in the same worktree. Link to any existing canonical task list under `<repo>/.planning/tasks/` and other relevant planning artifacts by absolute path. A handoff does not replace those artifacts or transfer local changes. After resuming, invoke `/skill:engineer-task` separately to review or authorize a named slice.
