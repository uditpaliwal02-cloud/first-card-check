// What cardholders say, in our own words. Never copy a post or name a user.
// Keep a post only if it is first-hand and could change a student's decision: approval, UPI, the deposit,
// charges, limits, credit score, support. No reward tips, referrals, launch news or questions.
// kind: 'good' | 'bad' | 'mixed'. about: set when the post is about a related card, not this one. year: null if not shown.
// To add one: read the whole thread first, including how it ended. If the end isn't visible, say so.
const TF = 'https://technofino.in/community/threads/', DD = 'https://www.desidime.com/discussions/';
const REVIEWS = {
  super: [
    { topic: 'Credit score', kind: 'mixed', year: null, url: TF + 'are-you-using-flipkart-supermoney-credit-card.35432/', text: 'Two months after getting the card, one person still couldn’t see it on their CIBIL report. We couldn’t see whether it turned up later.' },
    { topic: 'Credit report', kind: 'bad', year: null, url: TF + 'id-ot-utkarsh-bank-reported-fd-supercard-as-unsecured-card-and-on-complaint-they-denied-to-correct-that-what-to-do-now.35690/', text: 'One person’s report listed this as a normal card, not one backed by a deposit. They asked for a correction and were refused.' },
    { topic: 'The deposit and hidden charges', kind: 'good', year: null, url: DD + 'supermoney-supercard', text: 'One person found no hidden catches, and said adding to the deposit and taking money out was easy.' },
  ],
  sury: [
    { topic: 'Starting with ₹1,000', kind: 'mixed', year: 2025, url: DD + 'stable-money-rupay-ceedit-ccard-launched-by-suryoday-bank', text: 'One person put in ₹1,000 and got a ₹900 limit. It took over five weeks, just after the card launched.' },
    { topic: 'UPI', kind: 'bad', year: 2025, url: DD + 'stable-money-rupay-ceedit-ccard-launched-by-suryoday-bank', text: 'The same person couldn’t find Suryoday in any UPI app on the day they got the card. That was soon after launch, so check whether your app lists it now.' },
  ],
  kotak: [
    { topic: 'Limit and upgrade', kind: 'mixed', year: 2023, url: TF + 'kotak-fd-credit-card.17347/', text: 'One person’s limit was raised three times in about three years, from a ₹15,000 deposit to roughly ₹1.08 lakh. Kotak still refused to turn it into a card without a deposit.' },
    { topic: 'Getting the deposit back', kind: 'mixed', year: null, url: TF + 'kotak-811-dream-different-card-upgrade.9565/', text: 'In one family, the mother’s card became a normal one and her deposit came back, but a lot of money went through her account each month. The sister got a higher limit in six months, with her deposit still locked.' },
  ],
  go: [
    { topic: 'Card not working', kind: 'bad', year: 2025, url: TF + 'payment-declined-for-pixel-play-credit-card.36953/', about: 'PIXEL Play, run through the same PayZapp app', text: 'Some people couldn’t activate the card or had online payments declined. The thread shows no fix.' },
    { topic: 'UPI', kind: 'mixed', year: null, url: DD + 'hdfc-pixel-rupay-cards-be-careful-while-transacting', about: 'a PIXEL card, version not stated', text: 'One person’s first UPI payments got stuck. Later UPI worked, and the stuck money came back by itself after three days.' },
    { topic: 'Blocked card', kind: 'bad', year: 2024, url: DD + 'need-help-with-pixel-play-credit-card', about: 'PIXEL Play, run through the same PayZapp app', text: 'One person was approved but the card was then switched off, new applications were rejected, and an extra entry showed on their CIBIL report.' },
  ],
  wow: [
    { topic: 'Turned down after paying in', kind: 'bad', year: null, url: TF + 'idfc-first-wow-rejected.16906/', text: 'One person’s brother applied for this as his first card. The deposit was opened, then the bank said no under its internal policy. We couldn’t see how it ended.' },
    { topic: 'Getting the deposit back', kind: 'good', year: 2023, url: TF + 'idfc-wow-credit-card.21031/', text: 'One person got their deposit back within 7 working days of closing the card.' },
    { topic: 'Deposit missing from the app', kind: 'mixed', year: 2024, url: TF + 'idfc-wow-card-fd-disappeared.33006/', text: 'After closing the card, one person’s ₹41,000 deposit stopped showing, and support blamed a glitch. Others said it usually comes back within a week. The thread doesn’t say how it ended.' },
    { topic: 'Moving to a normal card', kind: 'good', year: null, url: DD + 'idfc-credit-card-idfc-first-wow-credit-card-how-to-get-limit-increased-on-idfc-first-fd-secured-or-how-to-get-new-unsecured-idfc-credit-card', text: 'With a ₹7,000 deposit, one person was given an IDFC card without a deposit after about 10 months.' },
    { topic: 'Moving to a normal card', kind: 'bad', year: null, url: TF + 'anyone-with-idfc-first-wow-cc-got-any-unsecured-idfc-cc.15074/', text: 'A few months in, another person couldn’t apply for a normal IDFC card. Support said you need an offer from the bank first.' },
  ],
  earn: [
    { topic: 'Credit score at 19', kind: 'good', year: null, url: 'https://technofino.in/community/tags/unsecured/', text: 'Someone says their 19-year-old brother had a credit score of 761 about four months after getting this card.' },
  ],
  axis: [
    { topic: 'Turned down after paying in', kind: 'bad', year: null, url: TF + 'axis-bank-now-supports-online-fd-backed-credit-card.34763/page-2', text: 'One person opened a ₹15,000 deposit for this card and was rejected straight away, but the deposit stayed locked. We couldn’t see how it ended.' },
    { topic: 'Limit', kind: 'mixed', year: null, url: TF + 'axis-bank-now-supports-online-fd-backed-credit-card.34763/page-2', text: 'Another person got the card with a ₹15,000 deposit and a ₹12,000 limit.' },
  ],
  icici: [
    { topic: 'Moving to a normal card', kind: 'good', year: null, url: TF + 'icici-fd-card-closure.16444/', text: 'With a ₹75,000 deposit, one person was given a separate ICICI card without a deposit in two to three months. It had a ₹1.2 lakh limit.' },
    { topic: 'Credit report', kind: 'mixed', year: null, url: TF + 'icici-fd-card-closure.16444/', text: 'One person’s CIBIL report showed the most they had ever used, ₹10,000, instead of their ₹67,500 limit. ICICI said that was correct.' },
  ],
  prime: [
    { topic: 'Limit', kind: 'mixed', year: null, url: TF + 'can-i-increase-credit-limit-on-my-bob-fd-backed-credit-card.19890/', text: 'One person’s limit hadn’t gone up in three years, even though their deposit had grown.' },
  ],
};
if (typeof module !== 'undefined') module.exports = { REVIEWS };
