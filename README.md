[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/imnotripper/makefun-washing-machine-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/imnotripper/makefun-washing-machine-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

# The Funniest Thing Your Washing Machine Would Say

Entry for the make.fun bounty: https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3

> Every week you lose a sock and blame me. I counted. There were seven when you loaded them. You only brought six.

One line in the washing machine's voice: it turns the oldest laundry accusation around — the machine counted, the human miscounted.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, enforcing the sealed scorer's gate first: UTF-8, 1–280 characters, a single line, not only whitespace. It reads the file back and verifies it byte-for-byte before finishing.

Run it (Node 22+ runs the TypeScript directly):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wash-out node main.ts
cat /tmp/wash-out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output`, as the grader does.

## Files

- `main.ts` — the entry program (the whole entry)
- `BUILD-NOTES.md` — the 10 candidates and why this line won the internal duel
- `LICENSE` — MIT
