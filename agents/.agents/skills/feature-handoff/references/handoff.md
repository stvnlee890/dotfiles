# Handoff format

Write the smallest standalone snapshot that lets the next session orient itself. Check Git status, the diff, relevant commits, and available verification results before making claims. Link to artifacts rather than copying them, and omit conversation history, secrets, and sensitive data. Distinguish verified work from human acceptance. Record open decisions as unresolved, not approved.

```markdown
# Handoff: <feature>
## Objective and relevant artifacts
<absolute paths to the task list, spec, and other relevant artifacts if present; approval state>
## Work status
<slice IDs and what is verified, accepted, pending review, or remaining>
## Git state
<absolute Git worktree root, branch, HEAD commit, and changed files>
<for important dirty files, record content fingerprints and how to reproduce them>
## Verification
<exact commands, actual results, and checks not run>
## Blockers and decisions needing approval
## Exact next bounded step
```

For an important dirty regular file, record its path and `git hash-object --no-filters -- <path>` result; if no fingerprint is available, say that only its path and status were captured. For the next step, name the slice, artifact, or open decision so the receiving session can find it without the original conversation. Do not present the next step as authorization to act.
