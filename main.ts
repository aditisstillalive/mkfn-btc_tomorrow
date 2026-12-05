// Bitcoin Prediction: Price Tomorrow — make.fun entry.
// Writes one short BTC/USD forecast for the UTC daily close of 2026-12-06 (the day after entries close).
// Gate: UTF-8, 1 to 280 characters, not only white space.
// A forecast with its reasoning and invalidation, not financial advice.
//
// Inputs behind the call (CoinGecko BTC/USD 4h OHLC and hourly prices, read 2026-12-05 08:23 UTC;
// exchange APIs were unreachable from the build machine):
//   Nov 30 - Dec 2 held a 58k - 61.4k range; Dec 3 first leg down to a 50.9k low.
//   Dec 4: 50k support gave way; the 20:00 4h candle closed at its low, 48.6k, and the slide accelerated.
//   Dec 5: second flush to a 42.6k wick (00:00 4h candle), bounce to ~44.9k; 24h volume ~$103B, still elevated.
// Reasoning: after a two-leg, ~25% drop the second flush usually gets a relief bounce, but thin weekend
// liquidity tends to chop rather than trend, and the 48.6k breakdown level caps the bounce; the close
// lands near the middle of the 42.6k - 48.6k range, at 45.6k.
// Superseded call (Dec 3 data): 53,800, invalidated when 50.7k broke on Dec 4.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC closes Dec 6 (UTC) at $45,600: a two-leg flush took it from $60k to a $42.6k wick on Dec 5, and with the bounce holding ~$44.9k, thin weekend liquidity favours chop under the broken $48.6k level. Wrong if $42.6k breaks or $48.6k is reclaimed; band ±5%.";

const MAX_CHARS = 280;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("forecast is only white space");
  if (chars > MAX_CHARS) throw new Error(`forecast is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (!/\$\d{2},\d{3}\b/.test(text)) throw new Error("forecast must name a definite USD price");
  // Brief: the price plus "a sentence or two of reasoning"; keep the whole text to 1-2 sentences.
  const sentences = (text.match(/[.!?](?=\s|$)/g) ?? []).length;
  if (sentences < 1 || sentences > 2) throw new Error(`forecast has ${sentences} sentences; keep it to 1-2`);
}

checkGate(FORECAST);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
console.log(`wrote ${[...FORECAST].length} chars`);
