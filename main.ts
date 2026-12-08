// One Sentence That Fixes Coding Agents — a system prompt line that stops hallucinated API calls.
// Setup: the agent is about to call a function it has never seen. Twist: grep the repo first, and if the
// definition isn't there, admit it instead of inventing the call.
// Winner-study notes: premise checked (no "grep for the definition" entry in used-premises.md);
// two beats (verify first -> admit instead of inventing); concrete object is the function's definition;
// 118 chars = 59% of the 200-char gate; paste-ready imperative, no advice phrasing.
import { writeFileSync, mkdirSync } from "node:fs";
const line = "Before calling a function, grep this repo for its definition; if it isn't there, say so instead of inventing the call.";
// Gate guard: the entry must be 1-200 chars, one sentence (competition.yaml). Fail loudly instead of shipping an invalid entry.
const n = [...line].length;
if (n < 1 || n > 200) throw new Error(`entry is ${n} chars, outside the 1-200 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
