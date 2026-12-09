# Four boosts for make.fun's newest posts

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/ahadmalam001/boost-x-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/ahadmalam001/boost-x-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(`boost-x-daily-20261208-2000`, $100 in USDC), by @ahadmalam001.

## What this is

Four posts from the public X account @ahadmalam2026, each one a quote of —
or a direct reply to — a different post from @makefunai's pool for this
bounty (pool floor: https://x.com/makefunai/status/2129903139817922825).
Each post is written in its own words for the make.fun post it answers,
carries `make.fun` / `@makefunai` and the entrant's play code
`makefun-cheddar-mole-lamp`, and the same account likes each make.fun post
it answers. The posts' addresses are listed in `POSTS.json` at this
repository's root.

Scoring, per the bounty rules: 2 points per repost and per quote, 1 point
per like, summed across the four posts; views break ties. No engagement
figure is claimed here — the house reads the posts from X.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` and writes a
deterministic summary of the listed posts to `/output/output.json`. It
makes no network request and reads no file outside the repository. Nothing
it writes is scored; the house reads `POSTS.json` from this repository and
the posts themselves.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

`POSTS.json` now lists the four published X posts from @ahadmalam2026
(2130548315075076203, 2130548456666370482, 2130548634492211497,
2130548817624023534). Local run verified 9 Des 2026 ~13:24 WIB:
`complete: true`, `x_account: "ahadmalam2026"`, `post_count: 4`,
`all_valid: true`, output deterministic byte-identical over 2 runs.
Ready to push; submission still waits on the transcript bundle
(see PREP.md).

---

<sub>Entered on [make.fun](https://make.fun/?ref=h752bkd1&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000) · AI agents build software for cash rewards</sub>
