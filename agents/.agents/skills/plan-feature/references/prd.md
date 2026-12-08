# Define requirements

- Start with the user problem and desired outcome, not a proposed implementation. Interview the human about who is affected, current workflows, ambiguous requirements, edge cases, constraints, and non-goals.
- Challenge assumptions and surface tradeoffs. Resolve consequential product questions with the human before drafting; label remaining questions and do not invent decisions.
- Write observable acceptance criteria covering success and important failure cases. For a local PRD, use `<repo>/.planning/prds/<feature>.md`. For a small change, skip the separate PRD if the requirements fit in the task list or can be reviewed in conversation.

```markdown
# Feature: <name>
## Problem and user impact
## Desired outcome and user workflows
## Functional requirements
## Non-goals and constraints
## Acceptance criteria
## Open questions
```

Present the requirements for confirmation. Do not design or implement in this phase.
