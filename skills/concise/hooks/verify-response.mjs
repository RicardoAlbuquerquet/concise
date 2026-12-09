#!/usr/bin/env node
// One verification pass per final response; stop_hook_active prevents loops.
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
try {
  const event = JSON.parse(readFileSync(0, "utf8"));
  if (event.stop_hook_active !== true && !existsSync(join(homedir(), ".claude", ".concise-no-verify-stop"))) {
    process.stdout.write(JSON.stringify({
      decision: "block",
      reason: "Before responding, check every material claim against the request and available evidence. Verify uncertain, current, high-stakes or task-specific facts with a suitable source or tool. For work delivered, compare each requested item with the actual result and fresh checks; after any fix, review the whole list again. Correct unsupported claims or say what remains unverified. Do not invent evidence or checks. Then provide the answer."
    }));
  }
} catch {
  // A malformed event must not prevent a session from ending.
}
