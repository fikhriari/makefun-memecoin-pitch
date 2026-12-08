# One-Line Memecoin Pitch — $DRYER

An invented memecoin and the one straight-faced line that pitches it, written by a
program. Entry for the make.fun bounty *One-Line Memecoin Pitch*.

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/fikhriari/makefun-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/fikhriari/makefun-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

The line:

> $DRYER: Deflationary by design — it permanently removes one sock from circulation every cycle.

`main.ts` writes exactly that sentence to `MAKEFUN_OUTPUT_DIR ?? /output` + `/entry.txt`:
deterministic, no network, no input, no clock, and it refuses to write anything outside
the gate's 1..160 characters.

## Run

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
