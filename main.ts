// The 3 A.M. Outage Status Page: One Calm Line — make.fun bounty entry (u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
// Harness: program/v1 — writes the entry text to <output>/entry.txt.
// Output dir resolves from the MAKEFUN_OUTPUT_DIR env var, defaulting to /output.
// Deterministic: byte-identical on every run, Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We are investigating elevated errors; no data is lost, and we will update again in 15 minutes.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
