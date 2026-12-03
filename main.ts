// Bitcoin Prediction: Price Tomorrow — make.fun entry.
// Writes one short BTC/USD forecast for the UTC daily close of 2026-12-06 (the day after entries close).
// Gate: UTF-8, 1 to 280 characters, not only white space.
// A forecast with its reasoning and invalidation, not financial advice.
//
// Inputs behind the call (Coinbase BTC-USD daily candles, read 2026-12-03 ~14:50 UTC):
//   Nov 24 - Dec 2 closes held a 57.8k - 60.5k range.
//   Dec 3: open 58,857, low 50,730, ~52,600 at read time, volume ~40.6k BTC vs ~10k daily average (4x).
// Reasoning: a 4x-volume flush to 50.7k usually gets a partial relief bounce within days, but the broken
// range floor (~57.8k) now caps it; a half-way retrace toward 55k fades, so the close lands around 53.8k.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC closes Dec 6 (UTC) at $53,800. Dec 3's 4x-volume flush broke the $57.8k-60k range and wicked to $50.7k; flushes like that usually bounce, but the old floor caps it. Call fails if $50.7k breaks or $57.8k is reclaimed; band ±4%.";

const MAX_CHARS = 280;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("forecast is only white space");
  if (chars > MAX_CHARS) throw new Error(`forecast is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (!/\$\d{2},\d{3}\b/.test(text)) throw new Error("forecast must name a definite USD price");
}

checkGate(FORECAST);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
console.log(`wrote ${[...FORECAST].length} chars`);
