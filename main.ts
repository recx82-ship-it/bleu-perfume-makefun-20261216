// Kitchen Perfumery: Inspired-by Bleu de Chanel Perfume Recipe — make.fun entry.
// Writes one short DIY perfume recipe (under the 800-character gate) to
// /output/entry.txt. The blend is built as a simple pyramid from only the
// public notes: lemon and mint sparkle on top, grapefruit and ginger warm
// the heart, and cedarwood, sandalwood and incense anchor the base. The
// oils total 5.0g in 25.0g of perfumer's alcohol, a 30g bottle at about
// 17% strength, and every weight is measurable on a 0.1g kitchen scale.
// Node standard library only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "Bleu-inspired kitchen perfume, 30g (about 17% strength)",
  "Weigh on a 0.1g scale, essential oils: lemon 0.8g, mint 0.3g, grapefruit 0.9g, ginger 0.5g, cedarwood 1.0g, sandalwood 0.9g, incense 0.6g (5.0g total), plus 25.0g perfumer's alcohol.",
  "1. Put cedarwood, sandalwood and incense in an amber spray bottle first, then ginger and grapefruit, then lemon and mint last so the bright top stays fresh.",
  "2. Add the alcohol, cap and shake 30 seconds until clear.",
  "3. Macerate 14 days in a cool dark cupboard, shaking daily for the first week, then rest 2 days. If cloudy, pour through a coffee filter back into the bottle.",
  "Safety: patch-test first - spray once on the inner elbow, wait 24 hours, and do not use if it itches or reddens; keep off broken skin and out of sunlight on sprayed skin.",
].join("\n");

// Guard the sealed gate before writing: the bounty accepts 1 to 800
// characters of UTF-8 text, so fail loudly instead of emitting an entry
// that would be rejected for length.
if (RECIPE.length < 1 || RECIPE.length > 800) {
  throw new Error(`recipe is ${RECIPE.length} chars; limit is 800`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
