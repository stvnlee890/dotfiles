# Draft a technical specification

- Require confirmed requirements. Read the approved requirements (from the PRD, if one exists) and only the selected, human-validated research relevant to the design. Recheck assumptions against the current code and surface stale findings or conflicts.
- Write a code-shaped contract in `<repo>/.planning/specs/<feature>.md`. Stay high-level about implementation mechanics, but be precise about observable behavior, public contracts, invariants, and design constraints. Sketch types, signatures, and call paths where they clarify those boundaries.
- Specify success and failure paths, including authorization, data scoping, validation, concurrency, timeouts, and retry safety where relevant. Give tests concrete fixtures, actions, and expected results tied to acceptance criteria.
- Identify architectural dependencies and hard sequencing constraints. Leave concrete implementation slices and step ordering to the task list after spec approval. Surface open decisions and tradeoffs rather than silently choosing. Record consequential agreed choices in the project decision log when useful.

```markdown
# Technical spec: <feature>
## Objective and approved PRD
## Relevant research and existing architecture
## Proposed responsibilities and affected files
## Types and public contracts
## Execution paths and observable behavior
## Invariants, authorization, and data boundaries
## Errors, concurrency, and recovery
## Test cases and acceptance criteria
## Architectural dependencies and sequencing constraints
## Non-goals and open decisions
```

Present the draft for annotation in Plannotator if available, or in the user's editor. Incorporate feedback and stop for explicit design approval; do not implement.
