// The Microwave's Best Excuse — make.fun entry.
// Writes one line — the funniest excuse a microwave gives when it stops
// heating food but keeps spinning — to /output/entry.txt. Deterministic:
// no input, no randomness, no network, no clock. Stdlib only, Node 22.
//
// The line: the microwave blames a labour dispute inside itself. The
// magnetron walked out, the turntable still clocks in, and the appliance
// insists that counts as working. Setup, twist, deadpan punchline in a
// single sentence — it reads as the microwave's own voice, names the one
// specific part that quit, and needs no second sentence to land.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My magnetron is on strike, but the turntable still clocks in, so technically I'm working.";

// Gate self-check: the entry must be 1-280 characters, not only whitespace,
// and a single sentence (the judge's criterion 3: no second sentence doing
// the work for it), so the only full stop is the final character.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (ENTRY.indexOf(".") !== ENTRY.length - 1) {
  throw new Error("entry must be a single sentence");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
