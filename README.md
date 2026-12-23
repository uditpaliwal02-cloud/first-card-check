# Maachis

*Your first credit card is a match. Handy. Also burns.*

A five-question tool for students in India with no salary. It picks a credit card backed by a fixed deposit, or tells you to wait, and shows what one slip would cost on that card.

**What it does that the four card pickers we compared didn't (December 2026):** it asks how much you can lock away, shows the cost of paying only the minimum on the card it picks, and sometimes says "don't get one yet".

| File | What's in it |
|---|---|
| `src/cards.js` | Every fact, with its bank link and status |
| `src/reviews.js` | Short summaries of cardholders' forum posts, with links |
| `src/rules.js` | How a card is picked. These are the product decisions |
| `src/engine.js` | Interest, late fee and GST calculator |
| `src/art.js` | Our own card drawings, in the style of old Indian matchbox labels |
| `src/fx.js` | Fire, sparks and sound. The page works without them |
| `src/page.html` | The page |
| `build.py` | Joins them into `index.html` |
| `First card number check.xlsx` | Checklist for checking every number by hand |
| `tools/update_checklist.py` | Updates the checklist after `cards.js` changes |
| `METRICS.md` | What we measure and what we'd do about it |
| `TODO.md` | What's left, and who does it |

Test: `node test/engine.test.js && node test/rules.test.js`. Build: `python3 build.py`.

**How it picks:** two years of fees, minus half the cashback you could earn at your spending, plus penalties for things like no UPI. The lowest total wins. All of it is in `src/rules.js`.

**When a bank's pages disagree:** its latest dated document wins, then the most widely cited figure. The page says so beside the number.

**When a number isn't on the bank's pages:** the page shows it as "From another site" and the card gets a 100-point penalty, so better-documented cards come first.

**Age:** a card that may refuse people under 21 is never the first pick for 18 to 20-year-olds. It's shown as the alternative, with a note to confirm.

**Cards without a deposit:** slice is shown as something to try, never as the pick, because it doesn't publish how it decides.

**Checks that run with the tests:** every card must have the nine key facts, the numbers used in the maths must match the numbers shown, "on the bank's page" must link to a bank's website, and every card left out must link to the reason.

**Recheck, 23 December 2026:** the numbers for every card were checked against their sources again. It changed: WOW's UPI card (₹199 + GST a year, not once), IDFC's higher rate after a missed payment, Kotak's cancellation fee, slice (first left out on the word of other sites), Roarbank (age 21) and SBI Unnati (₹25,000). OneCard was added.

**After checking a number by hand:** set `checked` on that fact in `cards.js`, then rebuild. The footer counts them.

**Adding a review:** read the whole thread, including how it ended. Summarise it in your own words, link it, give the year, and don't name anyone. Keep it only if it's first-hand and could change a student's decision (approval, UPI, the deposit, charges, limits, credit score, support). Reviews never affect the pick.

**Measuring it:** events, funnel and targets are in `METRICS.md`. Counting runs through GoatCounter on the live site only. It counts steps, never answers.

Not connected with any bank. Information, not financial advice. Code written with AI assistance.
