import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// BTC Tomorrow: Sharpest Price Call Wins
// One committed call: direction + path, the next-24h catalyst with its
// mechanism, and an exact invalidation level. No hedging, no second call.
//
// Grounding (7 Dec 2026 evening): BTC spot $47,688, Monday high $48,767,
// rebounding from a ~$40,810 Saturday low after a ~23% weekly slide.
// The FOMC meeting begins Tuesday 8 Dec; the decision and dot plot land
// Wednesday 9 Dec 14:00 ET, with a 25bp hike heavily priced. Leveraged
// dip-buyers who chased the rebound must hedge that event risk, so the
// path is a fade into the meeting rather than a breakout chase. The call
// dies only on a close above Monday's $48,767 high — an exact, checkable
// invalidation, not a vague "if momentum returns".
const call =
  "Tomorrow BTC fades to $44,850 as Tuesday's FOMC start forces leveraged dip-buyers to hedge Wednesday's priced 25bp hike and dot plot. Dead on a close above $48,767.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
