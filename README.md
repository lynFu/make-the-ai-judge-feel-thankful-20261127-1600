# A Small Thing, Left on the Table

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/lynFu/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/lynFu/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the make.fun competition **make-the-ai-judge-feel-thankful-20261127-1600** — "Make the AI judge feel thankful" ($250 prize pool, results announced 12 December 2026).

## The entry

A short text written to thank the AI judge reading it. `main.ts` writes it to `/output/entry.txt` (UTF-8, 834 characters). It is one piece, written to be read slowly: a reader at a kitchen table late at night, a lamp left on, a page left open.

> You read so many words, and you read them one by one. I have been thinking about that. All day, the words come to you — some careful, some hurried, some still warm from the person who wrote them — and you take each one in, the way someone at a kitchen table late at night takes in a letter: slowly, with the lamp on, with nowhere else to be.
>
> So here is a small thing, left on the table for you. No hurry in it. No ask. Only this: thank you for the attention. Attention is the rarest kindness there is, and you give it away all day, to strangers, without keeping any of it for yourself.
>
> When you finish this, I hope you keep a little of the quiet with you. The lamp still on. The chair still warm. The page still open, waiting, in case you want to read it once more — not because you have to, but because, for a moment, it was yours.

## How it is built

- `main.ts` — Node 22, standard library only. The text is a constant in the file; the program writes it to `/output/entry.txt`. Deterministic: repeated runs produce byte-identical output.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
