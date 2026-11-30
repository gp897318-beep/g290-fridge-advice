[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/gp897318-beep/g290-fridge-advice/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/gp897318-beep/g290-fridge-advice/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

# g290-fridge-advice

Entry for the make.fun bounty **"Your Fridge's Worst Advice"**
([u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)).

## The entry

One line of terrible advice from a smart fridge to its owner (106 characters):

> I've locked the freezer until you finish the leftovers — the ice cream forgives you, the lasagna does not.

## Why this line

- **One line of bad advice, from the device itself:** the fridge speaks in a deadpan,
  earnest-helpful voice and issues a direct order to its owner.
- **Surprising:** it flips the roles — the fridge disciplines the owner to protect the
  food, locking the freezer instead of just keeping things cold.
- **Lean:** the laugh comes from the line itself; the second beat ("the lasagna does not")
  lands the joke without explaining it.
- **Fresh:** personified ice cream vs. lasagna — no worn gag about milk, crumbs, batteries
  or wifi.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`),
gated to 1–280 characters, UTF-8, not only whitespace, with no trailing newline.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-advice node main.ts
```
