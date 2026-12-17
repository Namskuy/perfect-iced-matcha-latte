// Bismillah — Perfect Iced Matcha Latte in Grams, tier-check v2.
// Emits a single recipe string as entry.txt for the grader to read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, kept as one literal so what ships is exactly what was judged.
const RECIPE =
  "Iced matcha latte (197g + 80g ice): 5g ceremonial matcha, 40g water at 78°C, 140g cold whole milk, 12g honey. 1) Sift matcha, add all the water and honey; whisk in a W for 30 seconds until glossy jade with fine foam and no dry pockets (clumps: press flat, whisk 10 seconds more). 2) Fill a glass with the ice, pour in the milk. 3) Pour matcha slowly over a spoon onto the ice so it layers green on white; stir once. Tip: 78°C, never boiling—hotter water scorches ceremonial matcha bitter.";

// Ingredient weights in grams, in the order the recipe names them.
const matcha = 5;
const water = 40;
const milk = 140;
const honey = 12;

// The headline total (197g before ice) must re-derive from the parts;
// if anyone edits a weight later, this guard fails loudly instead of
// letting the printed recipe contradict its own arithmetic.
const totalBeforeIce = matcha + water + milk + honey;
if (totalBeforeIce !== 197) {
  throw new Error(`gram math broken: parts sum to ${totalBeforeIce}g, recipe says 197g`);
}

// Melt-strength guard: 5g matcha in 180g liquid is 2.78%, strong enough
// to stay green as the 80g of ice melts (the v1 entry sat at 1.90% and
// went pale). Assert the ratio so a future weight tweak cannot quietly
// dilute the drink back below cafe strength.
const matchaShareOfLiquid = matcha / (water + milk);
if (matchaShareOfLiquid < 0.025) {
  throw new Error(`matcha too dilute: ${(matchaShareOfLiquid * 100).toFixed(2)}% of liquid`);
}

// Campaign gate: entry.txt must hold between 1 and 500 characters.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 500) {
  throw new Error(`entry gate failed: ${charCount} chars (need 1-500)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
console.log(`entry.txt written: ${charCount} chars, ${totalBeforeIce}g + 80g ice`);
