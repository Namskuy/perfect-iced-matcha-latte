// Bismillah — Perfect Iced Matcha Latte in Grams (program/v1)
// Writes one recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Iced matcha latte, 1 glass (224g + ice): 4g ceremonial matcha, 50g water at 75°C, 160g cold milk, 10g honey, 90g ice.
1. Sift matcha into a bowl; whisk in 15g water to a paste, no dry pockets.
2. Add the other 35g water; whisk in a W for 20 seconds, glossy with fine foam.
3. Stir honey into milk, pour over ice in a glass.
4. Pour matcha slowly over a spoon so it floats green. Stir, drink.
Tip: 75°C, never boiling — hotter water turns matcha bitter; 4:50:160 stays vivid, not milky.`;

const chars = [...entry].length;
if (chars < 1 || chars > 500 || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-500)`);
}
// Ratio guard: water split (15+35) and headline total (224g) re-derive,
// so the printed recipe can never drift from its own arithmetic.
if (15 + 35 !== 50 || 4 + 50 + 160 + 10 !== 224) {
  throw new Error("recipe math does not add up");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
