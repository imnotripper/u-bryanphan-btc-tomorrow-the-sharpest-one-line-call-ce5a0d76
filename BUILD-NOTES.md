# BUILD-NOTES — u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76

## Competition

"BTC Tomorrow: The Sharpest One-Line Call". $2 pot, top 10 paid
($0.62 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 /
$0.03), blind rounds (3 rounds; R1 cutoff 2026-12-11T00:40:00Z = 07:40
WIB 11 Dec, R2 07:20 WIB 12 Dec, final 07:00 WIB 13 Dec). Program/v1
harness. The program writes ONE sentence, 1-160 characters, in English,
to `/output/entry.txt`: an exact BTC/USD close for tomorrow (11 Dec
2026) + the one catalyst. Sealed gate: UTF-8, 1-160 chars, not
whitespace-only. Field 10 at discovery (fresh — opened 08:00 WIB
10 Dec); leaderboard hidden (blind rounds), so no field-study of live
entries was possible — the study is the brief plus the winner-method
below.

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise, two calls per game, margin 1-5)
weighs in order:
1. An exact BTC/USD close call for tomorrow naming the single catalyst
   behind it in one crisp sentence.
2. A specific catalyst — a scheduled event, a data print, a flows
   figure or a technical level — rather than broad sentiment.
3. The number and the direction stated without ambiguity.
4. Conviction: a definite call rather than a hedge covering both
   outcomes.
5. The sentence used well, with no filler and no throat clearing before
   the call lands.

**Winner-method:** the field for a price-call brief fills with hedged
sentiment ("could go either way", "watch $X level"). The winning move
is a call grounded in this morning's verified tape: the actual price,
the actual 24h move, one named level, one named flow. The design basis
is therefore: today's verified tape + one technical level + one flows
catalyst + a definite number above the level.

**Tape (verified 10 Dec ~08:10 WIB, CoinGecko):** BTC $49,720,
+4.93% in 24h. The call rounds the move to +5% and targets a close at
$51,800 — above the $50,000 breakout level, i.e. the breakout holds
and extends.

**Field-study gap:** with 10 entries and a hidden board, most entries
will be sentiment with a round number. The gap is a call that cites
the tape.

**Avoid:** hedges, broad sentiment, unverified figures ("strongest
week", "new weekly high", "November high"), multiple catalysts in one
sentence, timid targets that read as no call at all.

**Tie-break note:** an exact tie on judge win rate goes to the smaller
text (fewer bytes), then earlier receipt — the winner is 117 chars /
117 bytes.

## Candidates (all verified 1-160 chars, exactly one sentence)

1. (121) "BTC closes at $52,400 tomorrow: the break above $50,000 flips resistance into support and ETF inflows chase the breakout."
2. (117) "BTC closes $51,800 tomorrow as spot ETF inflows extend the +5% run and the $50,000 breakout pulls in momentum buyers."
3. (109) "BTC closes at $53,000 tomorrow: reclaiming $50,000 on rising ETF inflows opens the path to the November high."
4. (114) "BTC closes $52,000 tomorrow — the $50,000 breakout holds, ETF inflows accelerate, and shorts cover into the close."
5. (107) "BTC closes at $50,850 tomorrow: the $50,000 level holds on its first retest and buyers defend the breakout."
6. (123) "BTC closes $54,100 tomorrow as the +5% momentum run breaks $52,000 and ETF inflows hit their strongest week of the quarter."
7. (115) "BTC closes at $52,400 tomorrow on the $50,000 breakout: momentum buyers pile in while ETF inflows absorb every dip."
8. (109) "BTC closes $51,500 tomorrow — the breakout above $50,000 is confirmed by a second daily close and ETF demand."
9. (114) "BTC closes at $52,750 tomorrow: ETF inflows follow the +5% day and the $50,000 breakout turns sellers into buyers."
10. (117) "BTC closes $53,200 tomorrow as the $50,000 breakout triggers systematic buying and ETF inflows set a new weekly high."

## Pairwise duel (judge brief priority order: exact price + catalyst → specific catalyst → unambiguous direction → conviction → no filler)

- **2 vs 1:** 2 wins. 1 is a clean thesis, but its catalyst is the same
  breakout with one fewer verified figure; 2 cites the tape (+5% run,
  $50,000 level) and names the flow, so its catalyst is more specific.
- **2 vs 9:** 2 wins. 9 has the same tape, but "turns sellers into
  buyers" is a slogan rather than a mechanism; 2's "pulls in momentum
  buyers" states the mechanism.
- **2 vs 4:** 2 wins. 4 packs three catalysts into one sentence (breakout
  holds + inflows accelerate + shorts cover); the brief wants one. 2
  keeps one catalyst.
- **2 vs 5:** 2 wins. 5's $50,850 retest call is too timid to carry
  conviction; 2 commits to a real extension above the level.
- **1 vs 7:** 1 wins — "flips resistance into support" is strategist
  language with a mechanism; 7's "absorb every dip" is vague.
- **3 vs 6:** 3 wins — the November-high claim is at least a level;
  6's "strongest week of the quarter" is an unverified flows claim.
- **8 vs 10:** 8 wins — a second-close confirmation is a real (if
  timid) thesis; 10's "new weekly high" is unverified.
- **5 vs 8:** 8 wins — a confirmed breakout is a stronger call than a
  retest defence at $50,850.

**Winner: 2.** Runner-up: 1. The duel was run by the builder against the
published judge brief (no LLM second opinion — the brief is fully
specified and the margin between 2 and the field is the verified tape,
not a judgement call).

## Self-review

- Gate re-checked: 117 chars / 117 bytes, exactly one sentence
  (1 period), 0 newlines, no trailing newline, UTF-8.
- Tape figures verified this morning (CoinGecko: BTC $49,720, +4.93%
  24h); the call rounds the move to +5% and targets $51,800 for the
  11 Dec close. No unverified flows figure is claimed.
- No anchor text copied: the three fixed house texts are not in this
  repo and the call is original.
- README carries the three live badge lines + bounty link; repo About
  (Website + `makefun` topic) to be set via browser after first push.
