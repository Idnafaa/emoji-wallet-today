// One Emoji for Your Wallet Today — writes exactly one emoji to /output/entry.txt.
// The bounty asks for one single emoji and nothing else: no words, no letters,
// no numbers. The sealed gate accepts UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The emoji: a single drop of blood. With Bitcoin down about 10.5% today the
// wallet is not frozen, mooning or flying away — it is bleeding, and one red
// drop says the whole day faster than any chart could.
const EMOJI = "🩸";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
console.log(`wrote 1 emoji`);
