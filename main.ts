// One Egg, One Seriously Upgraded Breakfast — one plain-text line, <180 chars.
//
// Judge brief (kit RULES.txt, authoritative): an everyday home cook judging
// instant craving first, then simplicity, flavor punch, and whether the
// single addition/trick feels smart and effective rather than gratuitous.
//
// Field check at open (6 titles): four were chili-crisp lacy eggs, one a
// Parmesan frico skirt, one steam-basted. Chili crisp is craveable but
// already saturated, and cheese-lace was taken too, so candidates weighed:
//   - Feta lace: salty/crisp/molten, but the same cheese-skirt idea as the
//     Parmesan entry already in the field.
//   - Pesto egg: one jar seasons everything, herby and garlicky, but reads
//     more lunch than breakfast.
//   - 'Nduja oil: huge punch, but an obscure ingredient for an everyday
//     home cook hurts the simplicity score.
//   - Chipotle salsa shakshuka: one ladle from a jar is the whole upgrade.
//     Frying the salsa first caramelizes and thickens it (the smart trick),
//     then the egg steams under a lid to a jammy yolk in a smoky, tangy
//     sauce. It turns one plain egg into a complete, spoonable breakfast
//     with zero chopping and one pan — craving, simplicity, and punch in
//     a single addition. That is the winner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One ladle of chunky chipotle salsa is the trick: fry until caramelized, crack in one egg, lid on 2 minutes for a jammy yolk in smoky, tangy sauce—zero-chopping, one-pan shakshuka.";

// The grader mounts the repo read-only: write only under the output dir
// it hands us, never to the cwd or a relative path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
