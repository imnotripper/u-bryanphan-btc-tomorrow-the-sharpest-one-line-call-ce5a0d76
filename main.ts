// BTC Tomorrow: The Sharpest One-Line Call — a make.fun program/v1 entry.
//
// The competition asks for ONE sentence, at most 160 characters, in
// English: an exact BTC/USD closing price for tomorrow (11 Dec 2026)
// and the one macro or on-chain catalyst that gets it there. The judge
// (z-ai/glm-5.3-flash, pairwise) weighs, in order: (1) an exact BTC/USD
// close call for tomorrow naming the single catalyst behind it in one
// crisp sentence, (2) a specific catalyst — a scheduled event, a data
// print, a flows figure or a technical level — rather than broad
// sentiment, (3) the number and the direction stated without ambiguity,
// (4) conviction: a definite call rather than a hedge covering both
// outcomes, (5) the sentence used well, with no filler and no throat
// clearing before the call lands.
//
// The entry, chosen by a 10-candidate pairwise duel against that brief:
// "BTC closes $51,800 tomorrow as spot ETF inflows extend the +5% run
// and the $50,000 breakout pulls in momentum buyers." It won because
// it carries two verified specifics from this morning's tape — BTC at
// $49,720, up ~5% in 24h (CoinGecko, checked 10 Dec ~08:10 WIB) — and
// ties them to one technical level ($50,000) and one flows catalyst
// (spot ETF inflows), with the direction unambiguous (a close above
// $50,000 at $51,800) and no hedge. The beaten candidates: the
// resistance-flips-to-support call at $52,400 (a clean thesis, but its
// catalyst is the same breakout with one fewer verified figure), the
// $52,750 call (same tape, but "turns sellers into buyers" is a slogan
// rather than a mechanism), the $52,000 shorts-covering call (three
// catalysts in one sentence — the brief wants one), the $50,850 retest
// call (too timid to carry conviction), the $51,500 second-close call
// (a confirmation, not a thesis), the $53,000 November-high call (the
// "November high" is unverified), the $54,100 and $53,200 calls (both
// lean on unverified "strongest week" / "weekly high" claims), the
// $52,400 absorb-every-dip call (the dip-absorption claim is vague).
//
// This program's whole job is to emit that one sentence to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-160
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "BTC closes $51,800 tomorrow as spot ETF inflows extend the +5% run and the $50,000 breakout pulls in momentum buyers.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-160 characters of UTF-8 text, not only whitespace, and it
// must be exactly one sentence with no trailing newline, so the judge
// reads the single sentence the brief describes. Character count is
// measured in Unicode code points, matching how the gate reads the file.
// One sentence is enforced by allowing exactly one terminal period.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry fails the 1-160 char gate: ${chars} chars`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single sentence, found a newline");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must be a single sentence, found a carriage return");
  }
  const periods = (entry.match(/\./g) || []).length;
  if (periods !== 1) {
    throw new Error(`entry must be exactly one sentence, found ${periods} periods`);
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(`wrote ${[...ENTRY].length} chars, 1 line, to ${OUT_PATH}`);
