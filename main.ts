// Outage status-page one-liner for make.fun (program/v1 harness).
// Writes the single calm entry line into entry.txt in the output directory.
// MAKEFUN_OUTPUT_DIR selects that directory; /output is the fallback.
// Node standard library only, deterministic output, no network calls.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS_LINE =
  "We are investigating elevated errors; no data is lost, and we will update again in 15 minutes.";

function publishStatus(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), STATUS_LINE, "utf8");
}

publishStatus();

// Ninety-four characters: calm, specific, and inside the 140-character cap.
