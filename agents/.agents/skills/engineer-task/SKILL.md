---
name: engineer-task
description: Implement, verify, or review one authorized slice of the canonical task bound to the current feature worktree.
disable-model-invocation: true
---

# Engineer a task

Use `/skill:engineer-task implement <slice-id>` or `/skill:engineer-task review <slice-id>` in the feature worktree. Ask if the action or slice is unclear. Do not create a worktree, author a task list, or choose the next slice. Use [`plan-feature`](../plan-feature/SKILL.md) for planning or worktree setup.

## Find the task

1. Verify that the session is in a linked worktree with `git rev-parse --show-toplevel` and `git rev-parse --path-format=absolute --git-common-dir`. The common directory must be `<repo>/.bare/`, and the checkout root must be a direct child of `<repo>`. Follow applicable `AGENTS.md` files and work from the checkout root.
2. Read `.scratch/task-ref` at the checkout root. It must contain one line like `.planning/tasks/audit-log.json`. Resolve it relative to `<repo>` and verify it points to a JSON file inside `<repo>/.planning/tasks/`. Reject absolute paths, `..` components, or symlinks that escape that directory. If the pointer is missing, invalid, or stale, stop and ask the human to prepare the checkout with `plan-feature`; don't guess from the branch name.
3. Read the selected slice and its requirements. If the task has a `spec` path, resolve it from `<repo>` and keep it within that root. The pointer supplies context, not approval or authorization.

## Implement or review one slice

For review only, inspect the diff against the task and report findings without editing code or changing slice status.

1. Before editing, confirm explicit approval of the spec (or task requirements and acceptance criteria if no spec is needed) and authorization for the named slice. Ensure its prerequisites are `verified` or `accepted` and actually present in the checkout. Check Git status and existing diffs, preserve unrelated changes, and confirm the baseline if changes overlap. Summarize the checklist and verification. Stop if a prerequisite is missing or the scope, requirements, or architecture need to change; send planning changes back to `plan-feature`.
2. Add or update behavior tests; observe them fail first where practical. Make the smallest change that meets the criteria. Do not change public interfaces, add dependencies, or clean up unrelated code without approval. Keep secrets and sensitive data out of artifacts.
3. Run the required tests and project checks. Report exact commands and actual results, including known baseline failures and checks not run. Inspect the diff for relevant failure modes, meaningful coverage, and unexpected changes. Do not hide or weaken failing tests.
4. Report what landed, what did not, and remaining risks. Reread the canonical task file before updating it; change only the assigned slice's status and preserve concurrent changes. Mark it `verified` only when all required checks pass and `accepted` only after the human explicitly accepts the diff. If the slice definition changed while working, stop and reconcile before updating its status.
5. Leave the diff for human review in Plannotator if available or in their editor. Apply requested in-scope corrections and rerun checks. Do not start another slice, commit, or push without explicit authorization.

Use `/skill:feature-handoff` only if a fresh implementation conversation needs more context than the bound task and current checkout provide.
