process.umask(0o022);
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Pea-Popped Egg Toast
Serves 1; 10 minutes; about 31g protein.
Ingredients: 2 eggs; 150g Greek yogurt; 2 slices bread; 80g frozen peas; 1 tsp oil or butter; pinch of salt; black pepper; chilli flakes or hot sauce (optional).
1. Toast the bread. Put peas in a mug, cover with kettle water for 2 minutes, then drain.
2. Whisk eggs with salt and pepper. Heat oil in a small pan on medium.
3. Scramble eggs for 2-3 minutes until just set; fold in peas for 30 seconds.
4. Spoon eggs over toast, add yogurt dollops, pepper and chilli. Eat hot.
Protein: eggs about 12g, yogurt about 15g, bread and peas about 4g = about 31g.
Cost (US student-store estimate): eggs $0.50 + yogurt $0.75 + bread $0.40 + peas $0.25 + pantry $0.10 = $2.00.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text, { mode: 0o644 });
