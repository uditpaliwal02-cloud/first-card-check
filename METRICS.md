# What we measure

**Goal:** a student leaves knowing which card to get, or knowing not to get one.

**Main number:** useful results = people who open the real card page or answer "Yes, this makes sense" ÷ people who start. Count each person once if the tool allows it. GoatCounter shows events, not people, so treat it as an estimate.

## The funnel

| Step | Event | What a big drop means |
|---|---|---|
| Opens the page | page view | |
| Lights the match | `lit-match` | The opening is confusing. Make "Light it for me" bigger, or cut it |
| Answers the first question | `started` | The first question puts people off |
| Says how much they can lock away | `answered-fd` | "Lock away" is confusing or scary |
| Gets an answer | `finished` | Too many questions |
| Opens the real card | `opened-real-card` | They don't trust or like the pick |

`finished` splits into `told-a-card` and `told-to-wait`. Being told to wait is a good result, not a failure.

## Other signals

| Event | Question it answers |
|---|---|
| `poll-yes`, `poll-no` | Do people agree with the pick? |
| `poll-no-trust`, `-deposit`, `-other-card`, `-confusing` | If not, why not? |
| `changed-answer` | Are people exploring, or did they misread a question? |
| `sorted-cards` | Do people want to compare for themselves? |
| `tried-a-slip` | Does the "mess it up" part get used? |
| `flipped-card`, `opened-review`, `opened-source` | Which parts earn their space? |

## Guardrails

- Answers are never sent. Only the fact that a step happened.
- No commission links, so clicks can't bias the pick.
- `poll-no-confusing` should stay under 10% of poll answers. If it doesn't, fix the words before adding features.

## How to use it

1. Write a guess first, such as "half the people stop at the deposit question".
2. Get 30 or more students to use it. With fewer, talk to them instead of reading percentages.
3. Find the biggest drop, change one thing, and note the date here.
4. Compare the same number before and after.

| Date | What changed | Before | After |
|---|---|---|---|
| | | | |
