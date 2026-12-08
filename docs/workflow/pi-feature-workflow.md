# Feature worktrees + Pi

**Plan at the repository root. Build in a feature worktree. Review one slice at a time.**

```text
<repo>/
  .git                               # points to .bare/
  .bare/                             # shared Git metadata
  .planning/tasks/audit-log.json     # canonical task and slice status
  main/                              # default-branch checkout
  audit-log/                         # feature checkout
    .scratch/task-ref                # contains .planning/tasks/audit-log.json
    .scratch/handoff.md              # optional fresh-session snapshot
```

Planning files stay local, outside the checkouts. Add PRDs or specs under `.planning/` when useful. These files don't travel with a branch or come back when you clone the repo.

## Start a feature or bug

1. **Plan at the root.** Open Pi in `<repo>/` and use `/skill:plan-feature` to discuss the change and write or revise `.planning/tasks/<feature>.json`. For a small bug, the task list can be enough.
2. **Start the named task.** Ask the planner to start it, for example, `/skill:plan-feature start audit-log`. It reuses the task branch's checkout or runs `new-worktree.sh` to create one beneath `<repo>/`. It writes an ignored `.scratch/task-ref` in that checkout, pointing to the canonical task without copying it. If the pointer isn't ignored yet, the planner stops and asks before adding a local ignore rule. Creating the checkout doesn't authorize code edits.
3. **Implement in the feature worktree.** Open a terminal pane in the checkout and run `pi`. Creating a worktree doesn't move your planning session there. Run `/skill:engineer-task implement S01` when you're ready to authorize that slice. The skill reads `.scratch/task-ref` to find the task, so you only supply the slice ID.
4. **Review and decide what's next.** The implementation agent tests the slice, updates its verification status in the canonical task, and stops for human review. Use `/skill:engineer-task review S01` for review without edits. A passing check isn't acceptance, and the next slice doesn't start automatically.

## Start from a GitHub issue

Give `plan-feature` the issue link or number as context and note any existing branch. Use the same planning and checkout flow: the planner reuses an existing checkout, tracks a matching remote branch, or creates a branch from the intended base. A worktree checks out a **branch**, not an issue, and stays under the canonical root.

When opening a PR intended to close the issue, put `Closes #123` in its description. GitHub closes the issue when that PR merges into the default branch, not when you push.

## Pick up where you left off

- **Same chat:** Run `pi -c` from the feature worktree to resume its most recent chat. Use `pi --resume` to pick an older one.
- **Same chat, more context room:** Run `/compact`. Pi summarizes older messages and keeps recent ones in context.
- **Fresh chat, same code:** Run `/new` in the worktree or start a new Pi session there. If the task and diff give you enough context, use `engineer-task` directly. If you need prior decisions, test results, or next steps, run `/skill:feature-handoff write` before leaving the old session and `/skill:feature-handoff resume` in the fresh one.

Pi groups chats by the directory where you start it, not by branch. The handoff lives at `.scratch/handoff.md` in the feature worktree. It records where that checkout left off; it doesn't copy code or authorize more work.

## Work in parallel only when it helps

Default to one worktree per feature or bug. Keep dependent slices together. Split off another worktree only for a ready change that can be reviewed and merged independently. If a prerequisite lives on another branch, wait for it to land and use an updated base that contains it. Link parallel issues or PRs to the relevant slice IDs and record dependencies there when useful.
