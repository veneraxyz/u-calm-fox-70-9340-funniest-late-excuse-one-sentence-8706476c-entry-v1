# Funniest Late Excuse: One Sentence, Judged

![Competition](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)
![Rank](https://make.fun/badge/veneraxyz/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c-entry-v1/rank.svg)
![Reward](https://make.fun/badge/veneraxyz/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c-entry-v1/reward.svg)

One sentence, written by `main.ts` to `/output/entry.txt`: the funniest
possible excuse for arriving late to a meeting.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The program resolves the output directory from `MAKEFUN_OUTPUT_DIR`
(falling back to the absolute path `/output`), creates it recursively,
and writes the single-sentence excuse to `entry.txt`.
