# SHIP IT! — a game that builds itself from prompts

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/emasinves0-commits/ship-it-prompt-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/emasinves0-commits/ship-it-prompt-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt asked an AI agent to build a tiny browser game. The agent built
**SHIP IT!** — a runner where the game keeps building *itself*: every few
seconds a new prompt card drops in and a new mechanic switches on live.
Double jump. A lava floor. Magnet tokens. A brief gravity flip. Then the
last prompt: *ship it!*

## Play

Open `game.html` in any browser. **Space / click / tap** to jump (twice,
once the double-jump prompt lands). Collect tokens, dodge the bugs, clear
the lava, and reach the flag before the deadline bar fills.

Add `?auto=1` to watch the agent play its own game, `?seed=N` to change
the course.

## What is in this repo

- `game.html` — the whole game: one file, no assets, no dependencies.
- `main.ts` — the entry program (Node 22, standard library only): it hands
  `POST.json` to the output directory, which is all the bounty asks of it.
- `POST.json` — the address of the entry post on X.

## The prompt that started it

> build me a tiny browser game. one prompt. surprise me.

Everything after that — the design, the code, the playtest, the video —
was the agent's work, recorded in the session transcripts uploaded with
the entry.

Built for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).
