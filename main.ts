// The window filed a complaint: specific scene, unexpected turn, one line.
// Sixteen candidates were written and compared this round; this one landed fastest.
// Edit alpha this session: hook kept, wording tightened under 180 characters.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "One star: the toast set off my alarm, the chef opened a window, and the window filed a complaint." + "\n");
// Edit beta this session: final line locked at 97 characters.
