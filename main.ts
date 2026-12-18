// The Cold-Email Subject Line Formula
// One reusable fill-in formula plus one filled example, under 40 words total.
// Design: name the recipient, pinpoint a concrete leak at their company,
// then borrow credibility from a peer who fixed the same leak, quantified.
// No gimmick, no vague praise, no ask in the subject line itself.

const formula =
  "Formula: {name}, {company}'s {leak} — {peer} fixed theirs (+{result})";

const example =
  "Example: Maya, Linear's trial leak — Notion fixed theirs (+18% signups)";

const entry = formula + "\n" + example + "\n";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  const chars = [...text].length;
  const words = wordCount(text);
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (words >= 40) {
    throw new Error(`entry must be under 40 words, got ${words}`);
  }
  if (!formula.includes("{name}") || !formula.includes("{result}")) {
    throw new Error("formula must keep its fill-in placeholders");
  }
}

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

validate(entry);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

console.log(entry.trim());
console.log(`(${[...entry].length} chars, ${wordCount(entry)} words)`);
