// Run: node test/rules.test.js
const { runBills, costOf } = require('../src/engine.js'), { CARDS } = require('../src/cards.js'), { decide, costFor, cashback } = require('../src/rules.js'), assert = require('assert');
const FD = [0,500,1000,2500,5000,7500,10000,15000,20000,30000,50000]; let n = 0; const top = {};
for (const age of ['u18','18','21']) for (const fd of FD) for (const pay of ['qr','online','both']) for (let spend = 500; spend <= 25000; spend += 500) for (const short of ['never','some','often']) {
  const d = decide({ age, fd, pay, spend, short }, CARDS); n++;
  if (age === 'u18' || short === 'often' || !fd) assert(d.verdict === 'wait'); else {
    assert(d.verdict === 'pick'); const p = d.ranked[0]; top[p.card.id] = (top[p.card.id] || 0) + 1;
    assert(!p.confirm, 'a card that may refuse you must not be first'); if (pay === 'qr') assert(p.card.upi !== 'no');
  }
  for (const r of d.ranked) { assert(fd >= r.card.minFd); assert(!r.limit || r.limit <= fd); }
  if (age !== 'u18') assert(d.ranked.length + d.ruledOut.length === CARDS.length);
}
for (const c of CARDS) { assert(c.facts.every(f => f.src.startsWith('https://'))); const k = costFor(c, 18000); if (k) for (const amount of [500, 5000, 18000]) {
  assert(costOf(runBills({ amount, bills: 7, policy: 'min', ...k })) > 0); assert(costOf(runBills({ amount, bills: 2, policy: 'none', ...k })) > 0); assert(costOf(runBills({ amount, bills: 3, policy: 'full', ...k })) === 0); } }
// Data checks: what a status claims must match where its link goes.
const { TRY, HELD } = require('../src/cards.js'), { REVIEWS } = require('../src/reviews.js');
const issuer = u => /^https:\/\/([\w-]+\.)*(bank\.in|bobcard\.co\.in)\//.test(u), NEED = ['Cashback on QR codes', 'Cashback online', 'Smallest deposit', 'Card limit', 'Joining fee', 'Yearly fee', 'Works on UPI', 'Age', 'Interest'];
for (const c of [...CARDS, TRY]) {
  if (c !== TRY) for (const l of NEED) assert(c.facts.filter(f => f.label === l).length === 1, c.id + ' needs one ' + l);
  for (const f of c.facts) { if (['ok', 'general', 'settled', 'missing'].includes(f.st)) assert(issuer(f.src), c.id + ' ' + f.label + ' says bank but links elsewhere'); if (f.st === 'cited') assert(!issuer(f.src)); if (f.st === 'settled') assert(f.note, c.id + ' ' + f.label + ' must explain the disagreement'); }
  const says = l => (c.facts.find(f => f.label === l) || {}).text;
  assert(says('Cashback on QR codes').startsWith(c.back.qr + '%') && says('Cashback online').startsWith(c.back.online + '%'), c.id + ' cashback');
  if (c !== TRY) { assert(says('Smallest deposit') === '₹' + c.minFd.toLocaleString('en-IN'), c.id + ' deposit');
    if (c.limit) assert(says('Card limit').includes(c.limit * 100 + '%'), c.id + ' limit');
    if (c.cost) assert(says('Interest').includes(String(costFor(c, 9000).rate)), c.id + ' interest'); assert(!c.exit === !says('Closing early'), c.id + ' closing'); }
}
const C = id => CARDS.find(c => c.id === id);
assert.deepStrictEqual([cashback(C('super'), 5000, 13500, 'qr'), cashback(C('kotak'), 14500, 45000, 'online'), cashback(C('kotak'), 20000, 45000, 'online'), cashback(C('wish'), 20000, 45000, 'qr'), cashback(C('super'), 5000, 900, 'qr'), cashback(C('wow'), 8000, 20000, 'online')],
  [600, 0, 4800, 4200, 108, 363]);
for (const h of HELD) assert(h[2] && h[2].startsWith('https://'), h[0] + ' needs a source');
for (const id in REVIEWS) assert(CARDS.some(c => c.id === id));
console.log(n + ' answer combinations checked. First picks:', top);
