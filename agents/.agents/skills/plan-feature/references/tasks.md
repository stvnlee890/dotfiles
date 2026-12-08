# Plan reviewable tasks

Translate approved requirements into concrete, ordered work. If there is an approved technical spec, it defines behavior and design constraints; the task list defines the steps for delivering them. If they disagree, stop and resolve the conflict rather than changing the spec through the task list.

## Build the task list

- Read the approved requirements and spec, if any, and inspect the relevant code in `main/` or the intended checkout. Create or update one local JSON task list per feature or bug at `<repo>/.planning/tasks/<feature>.json` (for example, `<repo>/.planning/tasks/audit-log.json`). This file is outside the worktrees and is the single source of slice status. Preserve stable slice IDs and carry forward status only when its verification is still valid.
- When there is a spec, set `spec` to its path relative to the canonical repository root, without `..` or a symlink that resolves outside that root. For a small change without a spec, omit `spec` and record the approved requirements and constraints in the task list.
- Break the work into small, independently reviewable slices in dependency order in the `slices` array. Each slice has one verifiable outcome and may contain several concrete, ordered `steps`. Use `dependsOn` for IDs of earlier slices, `acceptanceCriteria` for observable results, and `verification` for required checks. When using GitHub issues, link each issue to its spec and slice ID, and record dependencies there so blocked work is visible.
- Start new slices as `pending`. Set `status` to `verified` only when the required checks pass, and to `accepted` only after the human accepts the diff. Keep approval separate from status: a plan-only request does not authorize code edits.
- If approved behavior, design constraints, a slice's scope or acceptance criteria, or required checks change, flag the affected slices and all direct and indirect dependents. Have the human confirm which statuses must return to `pending`, update the plan before execution, and require renewed authorization for the revised plan. Do not treat a stale `verified` or `accepted` status as evidence for the revised work.

```json
{
  "feature": "audit-log",
  "spec": ".planning/specs/audit-log.md",
  "slices": [
    {
      "id": "S01",
      "title": "Persist audit events",
      "dependsOn": [],
      "steps": [
        "Add a migration for audit events with actor, target, old role, new role, and timestamp.",
        "Implement an audit writer that uses the caller's transaction.",
        "Add integration tests for commit and rollback."
      ],
      "acceptanceCriteria": [
        "Committing the transaction persists the event with all required fields.",
        "Rolling back the transaction leaves no event."
      ],
      "verification": ["Run the audit-writer integration tests."],
      "status": "pending"
    },
    {
      "id": "S02",
      "title": "Record role changes",
      "dependsOn": ["S01"],
      "steps": [
        "Obtain the actor ID from the authenticated request context.",
        "Call the audit writer within the role-update transaction after authorization succeeds and the role changes.",
        "Add GraphQL integration tests for success, denial, same-role assignment, and audit-write failure."
      ],
      "acceptanceCriteria": [
        "A successful role change creates exactly one event with the correct values.",
        "A denied request or same-role assignment creates no event.",
        "An audit-write failure preserves the original role."
      ],
      "verification": ["Run the role-change integration tests and check both the stored role and the event count."],
      "status": "pending"
    }
  ]
}
```

## Prepare the feature worktree

1. Read the named canonical task list and confirm that at least one slice is ready. Confirm the branch and directory name if unclear. Default to one worktree per feature or bug; keep dependent slices together. If a prerequisite lives in another branch, wait for it to land and use an updated base that contains it.
2. Reuse the checkout of the intended branch if it exists. Otherwise, run [`new-worktree.sh`](../../worktrees/scripts/new-worktree.sh) with `<local-dir> <branch> [base]` from the canonical repository root or a linked worktree. Follow the [worktrees skill](../../worktrees/SKILL.md) to verify the checkout.
3. At the feature worktree root, create `.scratch/task-ref` containing exactly one line: the canonical task path relative to `<repo>`, for example `.planning/tasks/audit-log.json`. Verify the target exists under `<repo>/.planning/tasks/`. Before writing, verify the pointer is ignored (`git check-ignore -- .scratch/task-ref`) and not tracked (`git ls-files -- .scratch/task-ref` returns no paths), running both checks from the feature checkout. If it is not ignored, ask before adding a local ignore rule; do not edit the project's tracked `.gitignore` for this. Do not write through symlinks. Reuse an identical pointer and stop rather than overwrite a conflicting one. Do not copy the task or generate an `AGENTS.md`.
4. Report the checkout and tell the human to open Pi there and run `/skill:engineer-task implement <slice-id>` when ready to authorize a slice. If only reviewing a diff, use `/skill:engineer-task review <slice-id>`. Do not start the session yourself. Checkout setup is not authorization to edit code.
