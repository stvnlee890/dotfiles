---
name: plan-feature
description: Define requirements, research and design a feature, write its local task list, or prepare its worktree for a separate implementation session.
disable-model-invocation: true
---

# Plan a feature

Define requirements, research the code, design if needed, and write a task list. This skill does not implement or review code changes. Use [`engineer-task`](../engineer-task/SKILL.md) for that in the feature worktree.

Plan from the canonical repository root, the directory that contains `.bare/`. Keep local planning artifacts in `<repo>/.planning/`, outside `.bare/` and all linked worktrees. Paths beginning with `.planning/` in this skill are relative to that root, even when the session is running in a worktree. Use `git rev-parse --path-format=absolute --git-common-dir` from the root or a linked worktree to locate `.bare/`; its parent is `<repo>`. If the layout cannot be verified, ask where to keep the planning artifacts. Do not copy them into a checkout or commit them by default.

Select one phase from the explicit request. Ask if the phase or target is unclear. Read only that phase's reference, relative to this skill, and only the project artifacts needed for it.

| Step | Request | Read |
| --- | --- | --- |
| 1 | Requirements, product problem, PRD | [PRD](references/prd.md) |
| 2 | Investigate, explore, trace, understand current behavior | [Research](references/research.md) |
| 3 | Architecture, contracts, technical design | [Technical specification](references/technical-spec.md) |
| 4 | Write or revise a task list from approved requirements or a spec | [Tasks](references/tasks.md) |
| 5 | Start a named task by preparing its worktree | [Worktree setup](references/tasks.md#prepare-the-feature-worktree) |

- Follow applicable `AGENTS.md` files and repository conventions. Keep secrets and sensitive customer data out of artifacts. Preserve existing changes and avoid destructive operations.
- Stop after the requested phase. Ask the human to validate the requirements or research deliverable before using it for design. Do not infer approval from silence or advance to another phase automatically.
- Do not create a worktree unless asked to start a named task. Once its worktree is ready, stop and let the human open a new Pi session there.
