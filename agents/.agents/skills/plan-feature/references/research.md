# Investigate existing behavior

- Define the question and boundaries. Trace actual call paths from entry points through data access and errors; inspect relevant tests, interfaces, and authoritative documentation. Cite file paths and symbols or lines, document versions, and verification dates as applicable.
- Challenge assumptions, compare alternatives, and explain constraints, edge cases, and failure modes. Correct misconceptions with evidence. Keep verified findings, inferences, and unresolved questions separate.
- For a deep tangent, branch with Pi's `/tree` or use a fresh session. A conversation branch does not isolate or revert files. Return to the main thread with only the curated findings the human validates.
- Report in conversation or, when requested, write a standalone note in `<repo>/.planning/research/<topic>.md` for findings worth retaining or a Git-ignored `.scratch/explorations/<topic>.md` in the worktree for temporary work. Do not modify implementation, tests, or configuration during research.

```markdown
# Research: <topic>
## Question and scope
## Verified findings, interfaces, and source locations
## Constraints and edge cases
## Agreed decisions, rationale, and rejected alternatives
## Inferences
## Unresolved questions
## Sources and verification date
```
