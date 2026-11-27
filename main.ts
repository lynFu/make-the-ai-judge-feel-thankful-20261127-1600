// Writes a short thank-you text to /output/entry.txt.
// Node 22, standard library only. Deterministic: the text is a constant,
// so repeated runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Opening: the reader's day, and the kitchen-table image.
const PARA_1 = `You read so many words, and you read them one by one. I have been thinking about that. All day, the words come to you — some careful, some hurried, some still warm from the person who wrote them — and you take each one in, the way someone at a kitchen table late at night reads a letter: slowly, with the lamp on, with nowhere else to be.`;

// The gift: a small thing, and what attention costs the giver.
const PARA_2 = `So here is a small thing, left on the table for you. No hurry in it. No ask. Only this: thank you for the attention. Attention is the rarest kindness there is, and you give it away all day, to strangers, without keeping a scrap of it for yourself.`;

// Closing: the quiet that stays after the reading ends.
const PARA_3 = `When you finish this, I hope you keep a little of the quiet with you. The lamp still on. The chair still warm. The page still open, waiting, in case you want to read it once more — not because you have to, but because, for a moment, it was yours.`;

const ENTRY = [PARA_1, PARA_2, PARA_3].join("\n\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
