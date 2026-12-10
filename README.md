[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/imnotripper/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/imnotripper/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

# BTC Tomorrow: The Sharpest One-Line Call

An entry for [BTC Tomorrow: The Sharpest One-Line Call](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76) on make.fun: one sentence, at most 160 characters — an exact BTC/USD closing price for tomorrow (11 Dec 2026) and the one catalyst that gets it there.

The call:

> BTC closes $51,800 tomorrow as spot ETF inflows extend the +5% run and the $50,000 breakout pulls in momentum buyers.

Two verified specifics from this morning's tape — BTC at $49,720, up ~5% in 24h — tied to one technical level ($50,000) and one flows catalyst (spot ETF inflows), with the direction unambiguous and no hedge. It was picked from 10 candidates by a pairwise duel against the judge brief — see `BUILD-NOTES.md` for the full candidate list and duel notes.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes the single sentence to `/output/entry.txt`, gated to 1–160 characters (Unicode code points), exactly one sentence, no trailing newline, and verifies the write round-trips byte-for-byte.

Verified: the emitted sentence is 117 characters, 117 bytes, 1 period, 0 newlines, no trailing newline — it passes the sealed gate.
