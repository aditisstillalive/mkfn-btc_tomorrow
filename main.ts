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
// Refresh, CoinGecko 30-min OHLC and spot read 2026-12-05 13:10 UTC:
//   The bounce stalled at 45.3k (09:00); 11:00 probed 42.3k; 12:30 broke the 42.6k wick low;
//   13:00 printed 41.3k; spot 41,401, -20% in 24h.
// Reasoning: a third leg has turned 42.6k from floor into ceiling. Each earlier flush bounced only
// ~5% and then failed, and thin weekend liquidity favours chop over a V-shaped recovery, so the
// close settles just under spot as selling slows below that ceiling: 40.8k, band ±5% (38.8k - 42.8k).
// Superseded calls: 53,800 (Dec 3 data, invalidated when 50.7k broke on Dec 4) and 45,600
// (Dec 5 08:23 data, invalidated when 42.6k broke at 12:30 on Dec 5).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC closes Dec 6 (UTC) at $40,800: a third leg from $60k broke the $42.6k low today and hit $41.3k, and in thin weekend liquidity that broken floor caps any bounce as selling slows. Wrong if $42.6k is reclaimed or $39k breaks; band ±5%.";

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
