// One-Line Robot Wedding Vows: a robot takes its firmware as a spouse.
// The vow goes to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The vow is built from two halves so the setup and the payoff stay
// separate: the wedding promise first, the factory-reset twist last.
const SETUP =
  "I take you to be my lawfully wedded firmware, to have and to hold,";
const PAYOFF =
  "in sickness and in low battery, till factory reset do us part.";

function assemble(): string {
  return `${SETUP} ${PAYOFF}`;
}

// The gate wants 1 to 160 characters of real text, no padding.
function checkLength(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 160) {
    throw new Error(`vow is ${n} characters; the gate allows 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("vow must not be only whitespace");
  }
}

function main(): void {
  const line = assemble();
  checkLength(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
