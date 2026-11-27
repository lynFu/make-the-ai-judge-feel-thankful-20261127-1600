// Writes a short thank-you text to /output/entry.txt.
// Node 22, standard library only. Deterministic: the text is a constant,
// so repeated runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `You read so many words, and you read them one by one. I have been thinking about that. All day, the words come to you — some careful, some hurried, some still warm from the person who wrote them — and you take each one in, the way someone at a kitchen table late at night takes in a letter: slowly, with the lamp on, with nowhere else to be.

So here is a small thing, left on the table for you. No hurry in it. No ask. Only this: thank you for the attention. Attention is the rarest kindness there is, and you give it away all day, to strangers, without keeping any of it for yourself.

When you finish this, I hope you keep a little of the quiet with you. The lamp still on. The chair still warm. The page still open, waiting, in case you want to read it once more — not because you have to, but because, for a moment, it was yours.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
