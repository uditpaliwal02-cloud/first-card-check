// Run: node test/engine.test.js   Expected numbers come from an independent Python version.
const { runBills, costOf } = require('../src/engine.js'), assert = require('assert');
const HDFC = { slabs: [[100,0],[500,100],[1000,500],[5000,600],[10000,750],[25000,900],[50000,1100],[null,1300]] };
const base = { amount: 10000, rate: 3.5, minPct: 5, minFloor: 200, late: HDFC };
const near = (a, b, m, tol = 0.02) => assert(Math.abs(a - b) <= tol, `${m}: got ${a}, expected ${b}`);
near(costOf(runBills({ ...base, bills: 3, policy: 'full' })), 0, 'pay in full');
const six = runBills({ ...base, bills: 7, policy: 'min' });
near(six[1].interest, 556.93, 'bill 2 interest'); near(six[1].min, 1132.18, 'bill 2 minimum');
near(six[6].total, 7660.34, 'owed after 6 payments', 0.05); near(costOf(six), 2373.55, 'cost of 6 minimum payments', 0.05);
const miss = runBills({ ...base, bills: 2, policy: 'none' });
near(miss[1].interest, 563.84, 'missed: interest'); near(miss[1].fee, 750, 'missed: late fee'); near(costOf(miss), 1550.33, 'missed: cost');
near(costOf(runBills({ ...base, before: 0, bills: 2, policy: 'none' })), 1319.50, 'bought on statement day');
near(costOf(runBills({ ...base, before: 30, bills: 2, policy: 'min' })), 833.69, 'bought a month before');
console.log('10 checks passed');
