// Bitcoin Prediction Price Tomorrow — u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe
//
// Writes one short Bitcoin price forecast to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (the grader mounts /output and sets MAKEFUN_OUTPUT_DIR; locally it
// defaults to /output, or pass a dir explicitly). The sandbox has no
// network, so the forecast is embedded: it was set on 2026-12-03 ~23:00 CST
// from live prices (BTC ~$52,800, -11.3% in 24h, intraday low $50,732 on
// Kraken; the prior week's daily closes sat near $59.5k-$60.5k).
//
// Target: the close of Sunday 6 Dec 2026, the day after entries close
// (entries close Sat 5 Dec 14:20 UTC / 22:20 CST).
// Call: after the -11% flush cleared leverage and buyers reclaimed $52,800,
// a dead-cat bounce toward the $55,000 shelf is the base case; $55,400 is
// the point forecast. Invalidation: a break of $50,700 opens $48,000.
// The entry must be 1-280 UTF-8 chars; this one is 259.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin closes Sunday 6 Dec at $55,400. The -11% flush to $50,732 cleared leverage, then buyers reclaimed $52,800; a dead-cat bounce toward the $55,000 shelf is the base case. Wrong if $50,700 breaks — then $48,000 follows — so $55,400 allows ±$1,500 of chop.";

if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(`forecast is ${FORECAST.length} chars, must be 1-280`);
}
if (!FORECAST.trim()) throw new Error("forecast is only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORECAST, "utf8");
console.log(`wrote ${outPath} (${FORECAST.length} chars)`);
