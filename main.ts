import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Madam Moiselle, recreated at home from its public notes: a citrus-floral
// opening (bergamot, orange, mandarin, orange blossom), a rose-jasmine heart
// with ylang-ylang and mimosa, and a warm base of patchouli, vetiver, tonka,
// opoponax, vanilla and musk. Drops per 30 ml of perfumer's alcohol;
// four weeks of maceration, then filter. Patch-test before wearing.
const entry =
  "DIY Madam Moiselle: 30ml perfumer's alcohol; bergamot 10, orange 8, mandarin 6, orange blossom 5, Turkish rose 6, jasmine 5, ylang-ylang 4, mimosa 3, patchouli 4, vetiver 3, tonka 3, opoponax 2, vanilla 4, musk 3 drops; rest 4 weeks, shake daily, filter; patch-test, no flame.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, { mode: 0o644 });
