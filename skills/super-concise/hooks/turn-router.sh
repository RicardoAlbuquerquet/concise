#!/usr/bin/env bash
# Route by the user's intent in conversation; do not persist prompts or infer
# activation from quoted text. The model decides from the actual context.
cat >/dev/null
printf '%s\n' '{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"Super-concise: if the user asks to summarize, simplify, be brief, explain clearly, or says they do not understand, apply the essential-only style to this and later replies in this session until they change it. Recognize equivalent wording in any language, not quoted text. Keep responses in everyday language, normally one sentence of at most 20 words; keep essential actions, uncertainty, risks and conditions. Follow explicit requests for detail for that reply. If asked for the two-version reduction, provide it for that reply. Preserve the active style when compacting the conversation. Never infer a diagnosis or intelligence. Complete authorized tasks fully."}}'
