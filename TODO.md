# To do

Last updated 23 December 2026. Status: the tool works. No number has been checked by hand yet, and nobody outside has used it.

## Udit

- [ ] **Check the numbers.** Fill the yellow columns in `First card number check.xlsx`. The first 50 rows cover the five cards students will see most.
- [ ] **Open the review links** and make sure each summary is fair. The agents often saw only part of a thread.
- [ ] **Try CardCheck, CreditPlanner and PickMyCard yourself.** The README says what they don't do. Confirm it.
- [ ] **Watch 5 to 10 students use it** without helping them. Write down where they get stuck and whether they agree with the card it picks.
- [ ] **Change at least one rule because of what they say,** and note why.
- [ ] **Make a GoatCounter account** (free) and send Claude the code, so visits are counted before anyone gets the link.
- [ ] **Write one guess before launch,** such as "half the people stop at the deposit question". Then see if you were right. The full plan is in `METRICS.md`.
- [ ] **Decide if counting half the cashback is fair.** It's `countBack` in `src/rules.js`.
- [ ] **Decide if two years of fees is the right comparison.** It's `feeYears` in `src/rules.js`.

## Claude

Needs Udit's PC with the Claude in Chrome extension:

- [ ] Open each bank page directly and compare it with the checklist. So far pages were read through a tool that summarises them.
- [ ] Settle what's still unclear:
  - Kotak811 super.money: minimum age, smallest deposit and limit on Kotak's own page
  - Stable Money Suryoday: smallest deposit on Suryoday's own page
  - Axis MY Zone Easy: whether there's a RuPay version, and whether the ₹500 fee is real
  - Kotak811 Dream Different: whether ₹424 is charged once or every year
  - OneCard: whether closing early costs ₹500 or ₹3,000, and which bank new people get
- [ ] Read these TechnoFino threads, if the site lets us in:
  - [Kotak811 super.money](https://technofino.in/community/threads/kotak811-super-money-3-in-1-account.45267/)
  - [Suryoday card reported to credit bureaus](https://technofino.in/community/threads/stable-money-suryoday-rupay-secured-credit-card-virtual-platinum-select-benefits-not-delivered-as-advertised-reported-to-bureaus.40758/)
  - [HDFC PIXEL complaints](https://technofino.in/community/threads/why-i-strongly-recommend-avoiding-the-hdfc-pixel-credit-card.42263/)

After Udit's checks:

- [ ] Set the `checked` date on each number he confirmed, fix the ones he didn't, and rebuild.
- [ ] Turn on counting with Udit's GoatCounter code (`COUNTER` in `src/page.html`). The page already says so when it's on.
- [ ] Before sharing the link: remove the `noindex` line from `src/page.html` so search engines can list the page.
- [ ] Read every bank page again every few months. Card terms change often.

## Rules to keep

- The bank's own page beats any other site. If a bank's pages disagree, use its latest dated document, then the most widely cited figure, and say so.
- Before leaving a card out, read the issuer's own page. slice was first left out on the word of other sites.
- Reviews: first-hand, useful to a student, in our own words, no names. No Reddit, because it blocks us.
- Don't make up numbers, users or reviews.
- Run both tests before every change goes out.
