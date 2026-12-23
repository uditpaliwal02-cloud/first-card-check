// What a credit card bill costs if you pay in full, pay only the minimum, or miss it.
// Simple daily interest on unpaid purchases, 18% GST on interest and fees.
// Checked against worked examples published by HDFC, Kotak and ICICI (see test/).
const DAY = 864e5, GST = 0.18, r2 = x => Math.round((x + 1e-9) * 100) / 100;

function lateFee(rule, unpaid) {
  if (unpaid <= 0) return 0;
  if (rule.pct) return Math.min(rule.max, Math.max(rule.min, unpaid * rule.pct / 100));
  return rule.slabs.find(s => s[0] === null || unpaid <= s[0])[1];
}

// One purchase, no new spending. policy: 'full', 'min' or 'none'.
function runBills({ amount, before = 17, bills, policy, rate, minPct, minPctCarry = minPct, minFloor, late, dueDays = 20 }) {
  const day = rate * 12 / 100 / 365, t0 = Date.UTC(2027, 0, 18), out = [];
  let principal = amount, interest = 0, fee = 0, gst = 0, prev = null, revolving = false;
  let held = 0, start = t0 - before * DAY;
  for (let b = 0; b < bills; b++) {
    const d = new Date(t0); d.setUTCMonth(b); const end = d.getTime();
    let cycle = 0, newFee = 0;
    for (let t = start; t <= end; t += DAY) {
      if (prev && t === prev.due + 4 * DAY && prev.paid < prev.min) newFee = lateFee(late, prev.total - prev.paid);
      if (prev && t === prev.due && policy !== 'none') {
        let pay = policy === 'full' ? prev.total : prev.min; prev.paid = pay;
        let x = Math.min(pay, gst); gst -= x; pay -= x; x = Math.min(pay, fee); fee -= x; pay -= x;
        x = Math.min(pay, interest); interest -= x; pay -= x; principal -= Math.min(pay, principal);
      }
      cycle += principal * day;
    }
    if (!prev) { held = cycle; cycle = 0; }                       // first bill: interest-free so far
    else if (prev.paid >= prev.total && !revolving) cycle = 0;    // paid in full and on time
    else if (!revolving) { cycle += held; revolving = true; }     // interest goes back to the purchase date
    const i = r2(cycle), f = r2(newFee), g = r2((cycle + newFee) * GST);
    interest += i; fee += f; gst += g;
    const charges = interest + fee + gst, total = r2(principal + charges);
    const overdue = prev ? Math.max(0, prev.minPrincipal - Math.max(0, prev.paid - prev.charges)) : 0;
    const pct = (prev && prev.paid < prev.total) ? minPctCarry : minPct;
    const minPrincipal = Math.min(principal, overdue + (principal - overdue) * pct / 100);
    prev = { total, interest: i, fee: f, gst: g, principal: r2(principal), charges, minPrincipal,
             min: r2(Math.min(total, Math.max(minFloor, minPrincipal + charges))), due: end + dueDays * DAY, paid: 0 };
    out.push(prev); start = end + DAY;
  }
  return out;
}
const costOf = bills => r2(bills.reduce((s, b) => s + b.interest + b.fee + b.gst, 0));

if (typeof module !== 'undefined') module.exports = { runBills, costOf, lateFee };
