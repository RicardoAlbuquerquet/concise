---
description: Reduce text to the shortest clear answer that preserves decisions, actions and critical risks
argument-hint: "[text, file path, or empty for the previous reply]"
---

Read `${CLAUDE_PLUGIN_ROOT}/SKILL.md` and
`${CLAUDE_PLUGIN_ROOT}/references/essential.md`. Resolve the target using
"What to reduce" in the skill. Apply essential-only mode to $ARGUMENTS.
Keep the mode active for the rest of the session unless the user changes it.
Leave a file target unchanged and deliver only the reduction.
