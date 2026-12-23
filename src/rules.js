// How a card is picked. These are product decisions: change them here.
const RULES = {
  feeYears: 2,       // compare this many years of fees
  countBack: 0.5,    // count half the cashback: payments under ₹100, rent, fuel and college fees often earn nothing
  noUpi: 1500,       // you mostly scan QR codes and the card can't do it
  maybeUpi: 300,     // you mostly scan QR codes and it's likely but not confirmed
  smallLimit: 300,   // the limit is below one month of your spending
  longLock: 200,     // your money is locked for two years
  earlyExit: 100,    // closing the card early costs money
  unsure: 100,       // the deposit, limit or age isn't stated by the bank or its app
};
const costFor = (c, limit) => typeof c.cost === 'function' ? c.cost(limit) : c.cost;
// Cost of missing one bill: used to separate cards with the same score.
const missBill = (k, amount) => costOf(runBills({ amount, bills: 2, policy: 'none', ...k, rate: k.missRate || k.rate }));
const missCost = (c, limit, spend) => { const k = costFor(c, limit); return k ? missBill(k, Math.min(spend, limit || spend)) : 1e6; };

// Most cashback you could get in a year, in rupees. pay: 'qr' | 'online' | 'both'
function cashback(c, spend, limit, pay) {
  const b = c.back, s = Math.min(spend, limit || spend); if (!b || s < (b.minSpend || 0)) return 0;
  const part = (rate, x, cap = Infinity) => Math.min(cap, x * rate / 100), q = pay === 'qr' ? s : pay === 'online' ? 0 : s / 2;
  const month = Math.min(b.cap || Infinity, part(b.qr, q, b.capQr) + part(b.online, s - q, b.capOnline)) + (b.bonus ? b.bonus(s) : 0);
  return Math.max(0, Math.round(month * 12 - (b.yearCost || 0)));
}

// Returns { verdict: 'wait' | 'pick', why, ranked, ruledOut }
function decide(a, cards) {
  if (a.age === 'u18') return { verdict: 'wait', why: 'age', ranked: [], ruledOut: [] };
  const ranked = [], ruledOut = [], qr = a.pay === 'qr';
  for (const c of cards) {
    if (a.fd < c.minFd) { ruledOut.push([c, `needs a deposit of ₹${c.minFd.toLocaleString('en-IN')}`]); continue; }
    const fd = Math.min(a.fd, c.maxFd || a.fd), limit = c.limit && Math.round(fd * c.limit);
    const y = c.fees(a.spend, qr, fd), fees = y.join + y.second * (RULES.feeYears - 1), points = [], back = cashback(c, a.spend, limit, a.pay); let score = fees - back * RULES.feeYears * RULES.countBack;
    const add = (n, why) => { score += n; points.push([n, why]); };
    if (qr && c.upi === 'no') add(RULES.noUpi, 'it doesn’t work on UPI');
    if (qr && c.upi === 'maybe') add(RULES.maybeUpi, 'UPI isn’t confirmed');
    if ((limit || fd) < a.spend) add(RULES.smallLimit, 'the limit is less than you spend in a month');
    if (c.lockMonths >= 24) add(RULES.longLock, 'your money is locked for two years');
    const exit = c.exit ? c.exit(fd) : 0;
    if (exit) add(RULES.earlyExit, 'closing it early costs money');
    if (c.facts.some(x => ['Smallest deposit', 'Card limit', 'Age'].includes(x.label) && ['cited', 'missing'].includes(x.st))) add(RULES.unsure, 'the bank doesn’t state the deposit, limit or age');
    ranked.push({ card: c, limit, fd, fees, back, score, points, exit, miss: missCost(c, limit, a.spend), confirm: a.age === '18' ? c.confirmUnder21 : '' });
  }
  ranked.sort((x, y) => x.score - y.score || x.miss - y.miss || x.card.minFd - y.card.minFd);
  // A card that may refuse you because of your age is never first. It becomes the alternative.
  const sure = ranked.findIndex(r => !r.confirm);
  if (sure > 0) ranked.unshift(ranked.splice(sure, 1)[0]);
  if (a.short === 'often') return { verdict: 'wait', why: 'short', ranked, ruledOut };
  if (!ranked.length) return { verdict: 'wait', why: 'deposit', ranked, ruledOut };
  return { verdict: 'pick', why: null, ranked, ruledOut };
}
if (typeof module !== 'undefined') { Object.assign(globalThis, require('./engine.js')); module.exports = { decide, RULES, costFor, missBill, cashback }; }
