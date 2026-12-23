# Boost X Entry: boost-x-daily-20261222-2000

[![Bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261222-2000/inesoslac/boost-x-daily-20261222-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261222-2000/inesoslac/boost-x-daily-20261222-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard)

This entry participates in the [make.fun](https://make.fun) bounty `boost-x-daily-20261222-2000`.

## Overview

The entry provides a list of verified quote posts via `POSTS.json` and a helper script `main.ts` to prepare the submission.

## How to Run

To run the preparation script, ensure you have Node.js 22+ installed and execute:

```bash
# Using default directories (. and ./out)
node main.ts

# Or with custom directories
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=dist node main.ts
```

The script will copy `POSTS.json` from the source directory to the output directory and log the operation.
