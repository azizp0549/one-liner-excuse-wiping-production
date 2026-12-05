[![make.fun · u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/azizp0549/one-liner-excuse-wiping-production/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/azizp0549/one-liner-excuse-wiping-production/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

# The Excuse You Blurt Out After Wiping Production

> Relax, I didn’t delete production — I migrated it into a table called oops, and the backup was stored in that same table.

Why it lands: the first second after wiping production is pure denial, and
this excuse stays in denial all the way down — it wasn't deleted, it was
*migrated*, into a table literally called `oops`. The punch is the backup:
the one thing meant to save production was stored inside the thing that
killed it. Migrations, a table name, and a backup — the trade's own details,
turned against the speaker.

## Run it

```sh
node main.ts
```

Node 22+, no dependencies. Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt`), with a runtime self-check against the gate
(1–140 characters, exactly one line, non-empty) plus a post-write check that
the file on disk is byte-identical to the line.

## License

MIT
