import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Fridge-Raid Scramble — winner of a 16-recipe tournament.
// Protein (standard nutrition values): 2 eggs x 6 g = 12 g; cheddar
// 40 g x 25 g/100 g = 10 g; frozen peas 100 g x 5 g/100 g = 5 g;
// wholemeal bread 1 slice = 4 g. Total ~31 g per serving.
const RECIPE = `The Fridge-Raid Scramble - 10 minutes, one pan, ~31 g protein
Buttery eggs, melty cheddar and sweet peas on hot toast - the fastest proper breakfast your fridge can make.

You need (1 serving):
- 2 large eggs
- 40 g grated cheddar
- 100 g frozen peas
- 1 slice wholemeal bread
- 1 tsp butter or oil, salt, pepper, chilli flakes

1. Melt the butter in a pan over medium heat; tip in the peas and cook 2 minutes until bright green.
2. Beat the eggs with a pinch of salt and pepper, pour into the pan and stir gently.
3. When the eggs are just set but still glossy, fold in the cheddar and take off the heat - the leftover heat melts it into creamy ribbons.
4. Toast the bread while the eggs rest for 30 seconds.
5. Pile the scramble on the toast, scatter chilli flakes, eat straight away.

Protein: 2 eggs 12 g + cheddar 10 g + peas 5 g + bread 4 g = ~31 g per serving. Cheap, filling, and everything here keeps for weeks in a student fridge.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
