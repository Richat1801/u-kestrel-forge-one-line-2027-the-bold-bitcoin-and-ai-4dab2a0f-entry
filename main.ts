// One Line, 2027: The Bold Bitcoin and AI Call
// v2: a bank of ORIGINAL one-liners, each scored deterministically against
// the judge's published criteria (Bitcoin + AI + 2027 on-topic, bold and
// falsifiable, concrete numbers/thresholds, one tight line, fresh angle).
// The highest-scoring line wins; ties break to the shorter line, then to
// the earlier bank entry. Output is byte-identical across runs.
// Writes only the winner to /output/entry.txt (<=180 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const BANK: string[] = [
  // 0 — agents out-transact humans, with a volume share and a price floor.
  "By December 2027, AI agents will move more Bitcoin than humans — over 50% of daily on-chain volume — with BTC above $250,000.",
  // 1 — a named first: an AI-run treasury's single-quarter buy.
  "In 2027, the first AI-run treasury buys 100,000 BTC in a single quarter, and Bitcoin closes the year above $300,000.",
  // 2 — mining pivot: AI chips become miners, hashrate doubles.
  "By mid-2027, AI chips pivoted to mining will double Bitcoin's hashrate, and BTC breaks $350,000 before the year ends.",
  // 3 — machine-to-machine settlement in BTC at trillion scale.
  "By Q3 2027, AI agents will settle $1 trillion of machine-to-machine payments in Bitcoin, and BTC tops $400,000.",
  // 4 — an AI model out-holds the biggest corporate treasury.
  "By mid-2027, one AI model will hold more Bitcoin than MicroStrategy, and BTC crosses $500,000 before December.",
  // 5 — volatility: AI bots trigger a record single-day swing.
  "In March 2027, AI trading bots will trigger Bitcoin's first $100,000 single-day swing — up, then back — inside one week.",
  // 6 — a sovereign first: an AI-governed state fund buys in.
  "In 2027, the first AI-governed sovereign fund buys Bitcoin, and BTC closes the year above $400,000 — double its 2025 high.",
  // 7 — wallets: a majority of Bitcoin wallets owned by agents.
  "By December 2027, more than half of all Bitcoin wallets will belong to AI agents, and BTC will be worth over $250,000.",
];

interface Scored {
  line: string;
  score: number;
  index: number;
}

function score(line: string): number {
  let s = 0;
  const lower = line.toLowerCase();
  // Criterion 1 — on-topic: names Bitcoin, AI and 2027 together.
  if (lower.includes("bitcoin") || lower.includes("btc")) s += 20;
  if (/\bai\b/.test(lower)) s += 20;
  if (lower.includes("2027")) s += 20;
  // Criterion 2 — bold, falsifiable: commits to a checkable outcome.
  if (/more than|over 50%|first |will (double|break|cross|top|trigger|settle|hold|buy)/.test(lower)) s += 15;
  // Criterion 3 — concrete: a number, threshold, ratio or dated point in 2027.
  const numbers = line.match(/\d[\d,]*/g) ?? [];
  s += Math.min(numbers.length * 5, 15); // each figure adds weight
  if (/(january|february|march|april|may|june|july|august|september|october|november|december|q[1-4]|mid-2027)/i.test(line)) s += 5;
  if (/\$\d/.test(line)) s += 5; // a price threshold
  if (/%/.test(line)) s += 5; // a share / ratio
  // Criterion 4 — one tight line: punch over padding (<=180 gate enforced below).
  const len = line.length;
  if (len <= 180) s += 10;
  if (len >= 100 && len <= 150) s += 5; // tight, not padded, not thin
  if (len > 170) s -= 5;
  // Criterion 5 — fresh angle, plausible not noise: a mechanism, not "both will be huge".
  if (/(agents|treasury|mining|hashrate|wallets|sovereign|trading bots|machine-to-machine)/i.test(line)) s += 10;
  if (/enormous|huge|massive growth|to the moon/i.test(line)) s -= 20; // the obvious line
  // Hedge penalty: a line either outcome would satisfy loses.
  if (/(could|might|maybe|possibly|or not)/i.test(line)) s -= 15;
  return s;
}

function pick(): Scored {
  const scored: Scored[] = BANK.map((line, index) => ({ line, score: score(line), index }));
  scored.sort((a, b) => b.score - a.score || a.line.length - b.line.length || a.index - b.index);
  return scored[0];
}

const winner = pick();
if (winner.line.length > 180) throw new Error("winner exceeds 180 chars");
if (!winner.line.trim()) throw new Error("winner is empty");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line + "\n", "utf8");
