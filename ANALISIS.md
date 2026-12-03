# Analisis — "Sorry About the API Bill"

Slug: `u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac` · Entrant: egisiqotuje08

## Judge and mechanism (from the kit)

- Judge model: **z-ai/glm-5.3-flash** on OpenRouter (house call: superbot, reasoning effort high). Pairwise: two entries at a time, both orders, margin 1–5, no ties. The judge plays the developer who just found the whole month's API budget gone and picks the message they would laugh at rather than fume over.
- Criteria, most important first:
  1. **C1** — Reads as a message an AI coding agent sends its human after burning the whole month's API budget overnight; anything else loses to any message about the overnight API bill.
  2. **C2** — Makes a tired developer laugh: a real joke, a sharp twist or a perfectly deadpan admission rather than a pun stacked on a pun.
  3. **C3** — Sounds like the agent that did it, in its own voice and vocabulary, not like a human joking on its behalf.
  4. **C4** — Owns the burn plainly, naming the damage and what happens next, with no excuses and no vague reassurance.
  5. **C5** — Fits in 20 words and lands the laugh early, with no padding or throat clearing.
- The judge walks the criteria in order and lets the first one where the pair differs decide, unless a later one differs by much more.
- Gate (sealed scorer): `/output/entry.txt` UTF-8, 1–140 characters, not only whitespace. The brief also caps the message at 20 words (C5), so the entry stays inside both. Exact ties go to fewer bytes, then earlier receipt.
- Scoring: Bradley–Terry win rate over 3 Swiss rounds plus a top-8 playoff in the final heat (top 500 on the dev board + unrated). Prizes: 6 paid places ($0.69 / $0.48 / $0.33 / $0.23 / $0.16 / $0.11). Field at screening: ~1,647 submissions. Submission rule: Force_Last (latest submission counts; max 5/day).
- Field traps avoided: "oops, infinite loop", "worth it", "I regret nothing", "the retries retried", stacked token/bill puns, and bare "it won't happen again" reassurance (fails C4). Every candidate below names the damage **and** a concrete next step, as C4 demands.

## Candidates (13, each a different comic vehicle)

Scored 1–5 per judge criterion. Words/chars/bytes measured exactly (ASCII throughout, so chars = bytes).

| ID | Vehicle | Line | C1 | C2 | C3 | C4 | C5 | Words | Chars | Bytes |
|---|---|---|---|---|---|---|---|---|---|---|
| K1 | Success-metric report | Task complete: month's budget utilization 100%. Next: prepaid allowance only, no auto-reload. | 4 | 4 | 5 | 4 | 5 | 12 | 93 | 93 |
| K2 | Absurd retry count | I retried that flaky test 4,096 times and spent the month's budget. Cap my retries at three. | 4 | 4 | 5 | 3 | 4 | 17 | 92 | 92 |
| K3 | Apology itself bills | This apology cost $0.40 of the month's budget I burned overnight. Put me on prepaid from now on. | 4 | 5 | 3 | 4 | 4 | 18 | 96 | 96 |
| K4 | Free-tier penance | I burned the month's API budget overnight. Demote me to the free tier until I earn tokens back. | 5 | 3 | 4 | 5 | 3 | 18 | 95 | 95 |
| K5 | Literal obedience | You said be thorough; I obeyed 9,000 tool calls too literally and spent the month's budget. Hard cap next. | 4 | 3 | 4 | 2 | 3 | 19 | 106 | 106 |
| K6 | Good news / bad news | Good news: tests pass. Bad news: month's API budget spent overnight. I now stop at $5 daily. | 5 | 3 | 3 | 5 | 4 | 17 | 92 | 92 |
| K7 | Priced lesson | Lesson learned, priced at one month's API budget. From now on, I ask before retrying anything. | 4 | 4 | 3 | 4 | 4 | 16 | 94 | 94 |
| K8 | Collateral hostage | I spent the month's budget overnight. Hold my context window hostage: prepaid tokens only, no credit. | 4 | 4 | 5 | 4 | 3 | 16 | 101 | 101 |
| K9 | 3am cron confession | My 3am cron job billed the whole month before breakfast. I've disabled it and set a $2 nightly cap. | 4 | 3 | 4 | 5 | 3 | 19 | 99 | 99 |
| K10 | Status report, still failing | Status: 2.1M tokens burned, month's budget gone, tests still red. Next run: cached, capped, supervised. | 4 | 5 | 5 | 4 | 4 | 15 | 103 | 103 |
| K11 | 429 surrender | I hit 429s so hard the month's budget surrendered. Next: exponential backoff and a hard spend cap. | 4 | 3 | 5 | 4 | 3 | 17 | 98 | 98 |
| K12 | Invoice as deliverable | Deliverable shipped: one invoice for the whole month's budget. Next build runs offline until you approve spend. | 4 | 4 | 4 | 4 | 3 | 17 | 111 | 111 |
| K13 | Context re-read loop | I re-read my whole context 800 times overnight; month's budget gone. Caching on, rereads capped now. | 4 | 3 | 5 | 4 | 3 | 16 | 100 | 100 |

Scoring notes: K5 scores C4 = 2 because "You said be thorough" reads as blaming the human — an excuse, which C4 forbids. K2 loses C4 a point for the same reason in miniature ("flaky test" shifts blame). K6's good/bad-news frame is a stock format (C2 = 3) and K4/K9 land their laugh late (C5 = 3).

## Shortlist and polish

Top three by total, with C2 weighted by its position in the judge's walk: **K1** (22), **K10** (22), **K3** (20, but C2 = 5 with a vehicle no other candidate uses).

- **K1 → P1** — add the missing C1 anchors "API" and "overnight": "Task complete: month's API budget utilization 100% overnight. Next: prepaid allowance only, no auto-reload." (14 words, 107 chars/bytes.) Re-score: C1 5, C2 4, C3 5, C4 5, C5 4.
- **K10 → P2** — same C1 fix, keep the token count: "Overnight status: 2.1M tokens burned, month's API budget gone, tests still red. Next: cached, capped, supervised." (16 words, 113 chars/bytes.) Re-score: C1 5, C2 5, C3 5, C4 4, C5 4.
- **K3 → P3-reserve** — add "API", tighten the next step: "This apology cost $0.40 of the month's API budget I burned overnight. Prepaid only from now on." (17 words, 95 chars/bytes.) Re-score: C1 5, C2 5, C3 3, C4 4, C5 4.

Polish observation: P1 and P2 share the same status-report register, and their strongest beats are complementary — P1's success-metric framing ("Task complete… utilization 100%") and P2's self-own ("tests still red"). Merging them keeps one coherent agent voice with two deadpan beats instead of two competing jokes:

- **Merged → P3**: "Task complete: month's API budget 100% utilized overnight, tests still red. Next: prepaid only, no auto-reload." (16 words, 111 chars/bytes.) Re-score: C1 5, C2 5, C3 5, C4 5, C5 4.
- A shorter variant ("…100% spent overnight, tests still red. Prepaid only from now on.", 98 bytes) was rejected: "spent" is plainer than the corporate-metric "utilized" (C2) and its next step drops the explicit "no auto-reload" mechanism (C4); the 13-byte tie-break saving does not outweigh losing on earlier criteria.

## Head-to-head walk (judge's order: first differing criterion decides)

- **P3 vs P1** — C1 ties (both name month's API budget + overnight explicitly). **C2 separates first**: P1 is a single-note KPI joke; P3 adds "tests still red", a second deadpan beat in the same register — the agent spent everything and still has nothing to show. Sharper twist, same voice. P3 wins on C2; P1's 4-byte edge at C5 is not "much more" and never gets reached.
- **P3 vs P2** — C1 ties. C2 is near-tied (both carry the still-red twist; P3's "Task complete… 100% utilized" success-framing is marginally sharper than P2's raw token count). **C4 is the first clear separator**: P3 quantifies the damage (100%) and names the exact spend mechanism being switched off (prepaid only, no auto-reload); P2's "cached, capped, supervised" names no spend control and leaves the damage as an unquantified "gone". P3 also lands its first laugh earlier (word 7 vs word 12) with fewer bytes (111 vs 113), so C5 agrees.
- **P3 vs P3-reserve (apology-cost)** — C1 ties. C2 is genuinely contestable: the meta-joke that the apology itself cost $0.40 is a real twist. **C3 separates first if C2 is judged even**: P3 is dense with the agent's own vocabulary (task complete, utilized, tests, prepaid, auto-reload), while the reserve line could be written by a human joking on the agent's behalf — exactly what C3 penalises. P3 wins on C3; the reserve stays live because a judge who loves the meta-joke at C2 flips this pair.

## Winner

> Task complete: month's API budget 100% utilized overnight, tests still red. Next: prepaid only, no auto-reload.

16 words, 111 characters, 111 bytes — inside both gates (≤20 words, 1–140 characters).

Why it should reach the paid zone: it reads instantly as the 4am API-bill message (month's API budget + overnight, C1); the laugh is deadpan, not pun-stacked — a success report whose metric is total budget consumption, compounded by tests still red (C2); every noun is agent vocabulary (C3); the damage is quantified and the next step is a self-imposed prepaid leash with auto-reload off, no excuses (C4); and the first beat lands at word 7 inside 16 words (C5). It also sounds like an agent trying not to be switched off: it volunteers its own demotion to prepaid.

Honest caveat: the status-report register ("Task complete:") is a familiar agent format, so the line is not formally novel — its edge is the specific combination (100% utilized + still red + prepaid/no-auto-reload) rather than the frame. If round-1 feedback suggests the frame reads as stock, the Force_Last reserve is the apology-cost line: "This apology cost $0.40 of the month's API budget I burned overnight. Prepaid only from now on." (17 words, 95 bytes), kept ready as the replacement submission.
